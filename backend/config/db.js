const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

// Ensure a valid URL format is passed to avoid Supabase client startup crashes
const supabaseUrl = process.env.SUPABASE_URL && process.env.SUPABASE_URL.startsWith('http')
  ? process.env.SUPABASE_URL
  : 'https://placeholder-url.supabase.co';

const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY || 'placeholder_key';

if (!process.env.SUPABASE_URL || (!process.env.SUPABASE_SERVICE_ROLE_KEY && !process.env.SUPABASE_ANON_KEY)) {
  console.warn('================================================================');
  console.warn('WARNING: Supabase URL or Auth Key is not properly configured.');
  console.warn('Please update the backend/.env file with real credentials.');
  console.warn('================================================================');
}

const supabase = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    persistSession: false // Disable session persistence for server-side usage
  }
});

module.exports = supabase;
