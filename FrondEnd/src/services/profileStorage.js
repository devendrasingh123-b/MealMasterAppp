const KEY = "mealmaster_profile_v1";

export function saveProfile(profile) {
  localStorage.setItem(KEY, JSON.stringify(profile));
}

export function getProfile() {
  const raw = localStorage.getItem(KEY);
  return raw ? JSON.parse(raw) : null;
}

export function clearProfile() {
  localStorage.removeItem(KEY);
}
