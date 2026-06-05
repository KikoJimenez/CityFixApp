const SUPABASE_URL = 'https://krnbakxttanriirodsec.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtybmJha3h0dGFucmlpcm9kc2VjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA0MjEzNzEsImV4cCI6MjA5NTk5NzM3MX0.P5jsa74DEHSKErCh27Du1ErEvz1r9_a9pbvkVKYdY4c';

async function getReports() {
  try {
    const response = await fetch(
      `${SUPABASE_URL}/rest/v1/reports?select=*`,
      {
        headers: {
          'apikey': SUPABASE_ANON_KEY,
          'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
          'Content-Type': 'application/json'
        }
      }
    );

    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status} - ${response.statusText}`);
    }

    const data = await response.json();
    return data;

  } catch (error) {
    console.error('Error al conectar con Supabase:', error.message);
    throw error;
  }
}

module.exports = { getReports };