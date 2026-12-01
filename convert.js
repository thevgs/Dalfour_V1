const fs = require('fs');
const data = fs.readFileSync('extracted_data.sql', 'utf8');
const lines = data.split('\n');

let currentTable = null;
let currentColumns = [];
let output = [];

for (const line of lines) {
    if (line.startsWith('CREATE TABLE')) {
        output.push(line);
        currentTable = null;
        continue;
    }
    
    // Pass table definitions through
    if (line.includes('(') && !line.startsWith('COPY') && !currentTable) {
        output.push(line);
        continue;
    }
    if (line.startsWith(')') && !currentTable) {
        output.push(line);
        continue;
    }
    if ((line.trim().length === 0 || line.startsWith('--')) && !currentTable) {
        output.push(line);
        continue;
    }

    const copyMatch = line.match(/^COPY public\.([a-zA_Z_]+) \((.*?)\) FROM stdin;/);
    if (copyMatch) {
        currentTable = copyMatch[1];
        currentColumns = copyMatch[2].split(',').map(c => c.trim());
        continue;
    }

    if (line === '\\.') {
        currentTable = null;
        continue;
    }

    if (currentTable) {
        const values = line.split('\t');
        if (values.length !== currentColumns.length) continue;
        
        const formattedValues = values.map(v => {
            if (v === '\\N') return 'NULL';
            const escaped = v.replace(/'/g, "''");
            return `'${escaped}'`;
        });
        
        output.push(`INSERT INTO public.${currentTable} (${currentColumns.join(', ')}) VALUES (${formattedValues.join(', ')});`);
    } else {
        if (!line.includes('(') && !line.startsWith(')') && !line.startsWith('--') && line.trim().length > 0) {
            output.push(line);
        }
    }
}
fs.writeFileSync('extracted_data_inserts.sql', output.join('\n'));
