// Sends a form submission to your backend.
//
// Set VITE_LEAD_ENDPOINT in a `.env` file to any URL that accepts a JSON POST
// (Formspree, Supabase Edge Function, your own API, etc.). Example:
//   VITE_LEAD_ENDPOINT=https://formspree.io/f/xxxxxxx
//
// If it is NOT set:
//   - in development we only log the data to the console (so you can test the UI)
//   - in production we throw an error, so the user sees "could not submit" instead
//     of a fake success message. Silent data loss is worse than an honest error.

const ENDPOINT = import.meta.env.VITE_LEAD_ENDPOINT;

export async function submitLead(formType, data) {
  const payload = { formType, ...data, submittedAt: new Date().toISOString() };

  if (!ENDPOINT) {
    if (import.meta.env.DEV) {
      console.info('[Hire Bay] VITE_LEAD_ENDPOINT is not set. Lead was NOT sent:', payload);
      return { ok: true, simulated: true };
    }
    throw new Error('Lead endpoint is not configured');
  }

  const response = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }
  return { ok: true };
}
