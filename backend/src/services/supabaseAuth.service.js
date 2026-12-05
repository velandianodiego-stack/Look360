// Autenticación oficial de Supabase (GoTrue) usando solo la clave anon (pública).
// Así las contraseñas las gestiona Supabase y no tocamos auth.users a mano.
const base = () => `${process.env.SUPABASE_URL}/auth/v1`;
const headers = (extra = {}) => ({
  'Content-Type': 'application/json',
  apikey: process.env.SUPABASE_ANON_KEY,
  ...extra,
});

async function call(path, options) {
  const res = await fetch(`${base()}${path}`, options);
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.msg || data.error_description || data.message || 'Error de autenticación');
    err.status = res.status;
    throw err;
  }
  return data;
}

exports.signUp = (email, password, data) =>
  call('/signup', { method: 'POST', headers: headers(), body: JSON.stringify({ email, password, data }) });

exports.signIn = (email, password) =>
  call('/token?grant_type=password', { method: 'POST', headers: headers(), body: JSON.stringify({ email, password }) });

exports.recover = (email, redirectTo) =>
  call(`/recover?redirect_to=${encodeURIComponent(redirectTo)}`, {
    method: 'POST', headers: headers(), body: JSON.stringify({ email }),
  });

exports.updatePassword = (accessToken, password) =>
  call('/user', {
    method: 'PUT',
    headers: headers({ Authorization: `Bearer ${accessToken}` }),
    body: JSON.stringify({ password }),
  });
