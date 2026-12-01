import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://kmckvxcaxaygpudcrrhd.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImttY2t2eGNheGF5Z3B1ZGNycmhkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI2MTQ5MjQsImV4cCI6MjA4ODE5MDkyNH0.E6auF3pmjXtWKrcpm5YIBCmrO5I9yODomr8fI6FxsFw';

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

async function checkCodes() {
  const { data, error } = await supabase
    .from('verification_codes')
    .select('*')
    .limit(10);
    
  if (error) {
    console.error("Error fetching:", error);
  } else {
    console.log("Raw codes:");
    console.log(JSON.stringify(data, null, 2));
  }
}

checkCodes();
