const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000';


export async function getTest() {
  try {
    const res = await fetch(`${API_BASE_URL}/api/test`, { 
      cache: 'no-store',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      }
    });
    if (!res.ok) throw new Error(`API Error: ${res.status}`);
    return res.json();
  } catch (error) {
    console.error('API call failed:', error);
    throw error;
  }
}
