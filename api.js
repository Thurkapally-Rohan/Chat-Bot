const API = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api';
export async function sendChat(message, language='auto', mode='balanced', files=[]) {
  const body = new FormData();
  body.append('message', message); body.append('language', language); body.append('mode', mode);
  files.forEach(file => body.append('files', file));
  const response = await fetch(`${API}/chat/`, {method:'POST', body});
  const data = await response.json().catch(()=>({}));
  if (!response.ok) throw new Error(data.error || 'Backend request failed.');
  return data;
}
export async function checkHealth() {
  try { return (await fetch(`${API}/health/`)).ok; } catch { return false; }
}