// Lightweight client-side auth storage using localStorage for demo purposes

const STORAGE_KEYS = {
  user: 'auth_user',
  artist: 'auth_artist',
  admin: 'auth_admin'
};

function getKey(role) {
  if (!STORAGE_KEYS[role]) throw new Error(`Unknown role: ${role}`);
  return STORAGE_KEYS[role];
}

export function saveCredentials(role, data) {
  try {
    const key = getKey(role);
    const payload = {
      name: data.name || '',
      email: data.email,
      password: data.password,
      portfolioUrl: data.portfolioUrl || '',
      specialty: data.specialty || '',
      createdAt: data.createdAt || new Date().toISOString(),
      role
    };
    localStorage.setItem(key, JSON.stringify(payload));
    return true;
  } catch (e) {
    console.error('Failed to save credentials:', e);
    return false;
  }
}

export function getCredentials(role) {
  try {
    const key = getKey(role);
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    console.error('Failed to read credentials:', e);
    return null;
  }
}

export function validateCredentials(role, email, password) {
  const creds = getCredentials(role);
  if (!creds) {
    return { valid: false, reason: 'no_account' };
  }
  if (creds.email !== email || creds.password !== password) {
    return { valid: false, reason: 'mismatch' };
  }
  return { valid: true };
}

export function clearCredentials(role) {
  try {
    const key = getKey(role);
    localStorage.removeItem(key);
  } catch (e) {
    console.error('Failed to clear credentials:', e);
  }
}