import { createClient } from '@supabase/supabase-js';
import { writeFileSync, readFileSync, existsSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const CUSTOMER_NAME = process.argv[2] || 'Body Cream Batch 1 (july 10)';
const OUTPUT_FILE = process.argv[3] || 'Body_Cream_Batch_1_July_10.csv';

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

const SUPABASE_URL = process.env.VITE_SUPABASE_URL;
const SUPABASE_KEY = process.env.VITE_SUPABASE_ANON_KEY;

if (!SUPABASE_URL || !SUPABASE_KEY) {
  console.error('Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY in .env.local');
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);
const PAGE_SIZE = 1000;

async function main() {
  const { count, error: countError } = await supabase
    .from('verification_codes')
    .select('*', { count: 'exact', head: true })
    .eq('customer_name', CUSTOMER_NAME);

  if (countError) {
    console.error('Count error:', countError.message);
    process.exit(1);
  }

  console.log(`Found ${count?.toLocaleString() ?? 0} codes for "${CUSTOMER_NAME}"`);

  if (!count) {
    process.exit(0);
  }

  const codes = [];
  let page = 0;

  while (codes.length < count) {
    const from = page * PAGE_SIZE;
    const to = from + PAGE_SIZE - 1;

    const { data, error } = await supabase
      .from('verification_codes')
      .select('code')
      .eq('customer_name', CUSTOMER_NAME)
      .order('code')
      .range(from, to);

    if (error) {
      console.error('Fetch error:', error.message);
      process.exit(1);
    }

    if (!data?.length) break;

    codes.push(...data.map((row) => row.code));
    console.log(`Fetched ${codes.length.toLocaleString()} / ${count.toLocaleString()}...`);
    page++;
  }

  const csv = ['code', ...codes].join('\n');
  const outputPath = resolve(__dirname, '..', OUTPUT_FILE);
  writeFileSync(outputPath, csv, 'utf8');

  console.log(`Saved ${codes.length.toLocaleString()} codes to ${outputPath}`);
}

main();
