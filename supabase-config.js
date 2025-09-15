// Supabase configuration
// Load environment variables (in a real app, use a proper env loader)
const SUPABASE_URL = process?.env?.SUPABASE_URL || window.ENV?.SUPABASE_URL || 'https://zccbdsshckadfvoexztn.supabase.co';
const SUPABASE_ANON_KEY = process?.env?.SUPABASE_ANON_KEY || window.ENV?.SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpjY2Jkc3NoY2thZGZ2b2V4enRuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc4NjAyMDIsImV4cCI6MjA3MzQzNjIwMn0.XErzcX_nvfiLlsa5RaZda6601SZlU6z8jX7J9nM-zoM';

window.supabaseConfig = {
  url: SUPABASE_URL,
  key: SUPABASE_ANON_KEY,
  initSupabase: function() {
    if (!window.supabase) {
      window.supabase = supabase.createClient(this.url, this.key);
      console.log('Supabase initialized');
    }
    return window.supabase;
  },
  getReports: async function() {
    try {
      const supabase = this.initSupabase();
      const { data, error } = await supabase
        .from('reports')
        .select('*')
        .order('created_at', { ascending: false });
      
      return { reports: data, error };
    } catch (err) {
      console.error('Error fetching reports:', err);
      return { reports: [], error: err };
    }
  },
  saveReport: async function(reportData) {
    try {
      const supabase = this.initSupabase();
      const { data, error } = await supabase
        .from('reports')
        .insert([reportData])
        .select();
      
      return { report: data?.[0], error };
    } catch (err) {
      console.error('Error saving report:', err);
      return { report: null, error: err };
    }
  }
};