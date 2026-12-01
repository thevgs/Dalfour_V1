const fs = require('fs');

const data = fs.readFileSync('db_cluster-24-09-2025@16-07-29.backup', 'utf8');
const lines = data.split('\n');

let currentTable = null;
let currentColumns = [];
let output = [];

for (const line of lines) {
    if (line.match(/^COPY public\.([a-zA-Z_]+) \((.*?)\) FROM stdin;/)) {
        const copyMatch = line.match(/^COPY public\.([a-zA-Z_]+) \((.*?)\) FROM stdin;/);
        currentTable = copyMatch[1];
        currentColumns = copyMatch[2].split(',').map(c => c.trim());
        continue;
    }

    if (line === '\\.') {
        currentTable = null;
        continue;
    }

    if (currentTable && (currentTable === 'beauty_products' || currentTable === 'profiles' || currentTable === 'verification_codes')) {
        const values = line.split('\t');
        if (values.length !== currentColumns.length) continue;
        
        const formattedValues = values.map((v, index) => {
            if (v === '\\N') return 'NULL';
            
            // Handle arrays (specifically for image_url)
            if (v.startsWith('{') && v.endsWith('}')) {
                 return `'${v}'`;
            }
            // Handle boolean
            if (v === 't') return 'true';
            if (v === 'f') return 'false';
            
            return `'${v.replace(/'/g, "''")}'`;
        });
        
        output.push(`INSERT INTO public.${currentTable} (${currentColumns.join(', ')}) VALUES (${formattedValues.join(', ')});`);
    } else if (
           line.startsWith('CREATE TABLE public.beauty_products') ||
           line.startsWith('CREATE TABLE public.profiles') ||
           line.startsWith('CREATE TABLE public.verification_codes') ||
           (line.startsWith('    id uuid') && output.length > 0 && !output[output.length - 1].includes(';')) ||
           (line.startsWith('    name text') && output.length > 0 && !output[output.length - 1].includes(';')) ||
           (line.startsWith('    description text') && output.length > 0 && !output[output.length - 1].includes(';')) ||
           (line.startsWith('    usage_instructions text') && output.length > 0 && !output[output.length - 1].includes(';')) ||
           (line.startsWith('    image_url text[]') && output.length > 0 && !output[output.length - 1].includes(';')) ||
           (line.startsWith('    created_at timestamp') && output.length > 0 && !output[output.length - 1].includes(';')) ||
           (line.startsWith('    updated_at timestamp') && output.length > 0 && !output[output.length - 1].includes(';')) ||
           (line.startsWith(');') && output.length > 0 && !output[output.length - 1].includes(';')) ||
           (line.startsWith('    first_name text') && output.length > 0 && !output[output.length - 1].includes(';')) ||
           (line.startsWith('    last_name text') && output.length > 0 && !output[output.length - 1].includes(';')) ||
           (line.startsWith('    is_admin boolean') && output.length > 0 && !output[output.length - 1].includes(';')) ||
           (line.startsWith('    code text') && output.length > 0 && !output[output.length - 1].includes(';')) ||
           (line.startsWith('    customer_name text') && output.length > 0 && !output[output.length - 1].includes(';')) ||
           (line.startsWith('    product_id uuid') && output.length > 0 && !output[output.length - 1].includes(';')) ||
           (line.startsWith('    max_validations integer') && output.length > 0 && !output[output.length - 1].includes(';')) ||
           (line.startsWith('    validation_count integer') && output.length > 0 && !output[output.length - 1].includes(';')) ||
           (line.startsWith('    status text') && output.length > 0 && !output[output.length - 1].includes(';'))
       ) {
           output.push(line);
       }
}

fs.writeFileSync('extracted_data_inserts.sql', output.join('\n'));
