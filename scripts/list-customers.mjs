import { createClient } from '@supabase/supabase-js';
import { readFileSync, existsSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

function loadEnvLocal() {
  const envPath = resolve(__dirname, '..', '.env.local');
  if (!existsSync(envPath)) return;
  for (const line of readFileSync(envPath, 'utf8').split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const value = trimmed.slice(eq + 1).trim();
    if (!process.env[key]) process.env[key] = value;
  }
}

loadEnvLocal();

const supabase = createClient(
  process.env.VITE_SUPABASE_URL,
  process.env.VITE_SUPABASE_ANON_KEY
);

const { count: total } = await supabase
  .from('verification_codes')
  .select('*', { count: 'exact', head: true });

console.log('Total codes in DB:', total);

const names = new Map();
let page = 0;
const pageSize = 1000;

while (true) {
  const { data, error } = await supabase
    .from('verification_codes')
    .select('customer_name')
    .range(page * pageSize, (page + 1) * pageSize - 1);

  if (error) {
    console.error(error.message);
    process.exit(1);
  }
  if (!data?.length) break;

  for (const row of data) {
    const name = row.customer_name ?? '(null)';
    names.set(name, (names.get(name) ?? 0) + 1);
  }
  page++;
  if (data.length < pageSize) break;
}

console.log('\nAll customer names:');
for (const [name, n] of [...names.entries()].sort((a, b) => b[1] - a[1])) {
  const { count } = await supabase
    .from('verification_codes')
    .select('*', { count: 'exact', head: true })
    .eq('customer_name', name === '(null)' ? null : name);
  console.log(`  ${JSON.stringify(name)}: ${count}`);
}
