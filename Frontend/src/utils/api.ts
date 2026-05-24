const BASE_URL = 'http://localhost:3005/api';

export const uploadFile = async (
  file: File
): Promise<{ ok: true; url: string } | { ok: false; error: string }> => {
  const token = localStorage.getItem('cni_token');
  if (!token) {
    return { ok: false, error: 'Session expirée. Veuillez vous reconnecter.' };
  }

  const formData = new FormData();
  formData.append('file', file);

  try {
    const response = await fetch(`${BASE_URL}/upload`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: formData,
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      return { ok: false, error: data.error || `Erreur serveur (${response.status})` };
    }
    if (!data.url) {
      return { ok: false, error: 'Réponse serveur invalide' };
    }
    return { ok: true, url: data.url };
  } catch {
    return { ok: false, error: 'Serveur inaccessible. Vérifiez que "npm run server" est lancé.' };
  }
};

export const apiFetch = async (endpoint: string, options: RequestInit = {}) => {
  const token = localStorage.getItem('cni_token');
  
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const response = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (response.status === 401) {
    // Auto logout on unauthorized
    localStorage.removeItem('cni_token');
    localStorage.removeItem('cni_user');
    window.location.href = '/'; // Or trigger a state change in App.tsx if possible
  }

  return response;
};

export const api = {
  get: (endpoint: string) => apiFetch(endpoint, { method: 'GET' }),
  post: (endpoint: string, body: any) => apiFetch(endpoint, { method: 'POST', body: JSON.stringify(body) }),
  put: (endpoint: string, body: any) => apiFetch(endpoint, { method: 'PUT', body: JSON.stringify(body) }),
  delete: (endpoint: string) => apiFetch(endpoint, { method: 'DELETE' }),
  upload: async (file: File) => {
    const result = await uploadFile(file);
    if (!result.ok) {
      return new Response(JSON.stringify({ error: result.error }), { status: 400 });
    }
    return new Response(JSON.stringify({ success: true, url: result.url }), { status: 200 });
  },
};
