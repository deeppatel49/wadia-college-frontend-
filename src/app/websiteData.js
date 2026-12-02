const API_ORIGIN = (process.env.API_INTERNAL_URL || 'http://localhost:5000').replace(/\/$/, '');

export async function getWebsiteData() {
  try {
    const response = await fetch(`${API_ORIGIN}/api/public/website`, {
      cache: 'no-store',
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) {
      throw new Error(`College content API returned HTTP ${response.status}.`);
    }
    return await response.json();
  } catch (error) {
    console.error('[Website] Unable to load public content for server rendering:', error);
    return null;
  }
}
