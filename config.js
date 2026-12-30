/* =====================================================================
   SETTINGS: this is the only file you must edit.
   ===================================================================== */
const CONFIG = {
  // Supabase > Project Settings > API Keys. Use the PUBLISHABLE key only.
  // Never paste the secret or service_role key here.
  // Leave both empty to run without Supabase (scores stay on the TV).
  SUPABASE_URL: '',
  SUPABASE_KEY: '',

  // PIN for the coordinator menu. Must match the PIN in supabase.sql.
  // It keeps kids out of the menu. It is not a strong password.
  COORDINATOR_PIN: '2027',

  // First language on a new TV: 'en' or 'ms'
  DEFAULT_LANGUAGE: 'en'
};
