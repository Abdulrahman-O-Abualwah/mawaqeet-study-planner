// All calls to external services live in this file.

const AUTH_API = "https://dummyjson.com";
const PRAYER_API = "https://api.aladhan.com/v1";

// ---------- Authentication (DummyJSON auth service) ----------

export async function loginRequest(username, password) {
  const response = await fetch(`${AUTH_API}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password, expiresInMins: 60 }),
  });
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || "Login failed");
  }
  return data; // { accessToken, refreshToken, id, username, email, firstName, ... }
}

export async function registerRequest(user) {
  const response = await fetch(`${AUTH_API}/users/add`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user),
  });
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || "Registration failed");
  }
  return data; // the new user with an id
}

// ---------- Prayer times (Aladhan API) ----------

export const PRAYER_NAMES = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"];

// method 4 = Umm Al-Qura University, Makkah (used in Saudi Arabia)
export async function fetchPrayerTimes(city, country = "Saudi Arabia") {
  const url = `${PRAYER_API}/timingsByCity?city=${encodeURIComponent(
    city
  )}&country=${encodeURIComponent(country)}&method=4`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Could not load prayer times (${response.status})`);
  }
  const json = await response.json();
  return {
    timings: json.data.timings,
    gregorian: json.data.date.readable,
    hijri: `${json.data.date.hijri.day} ${json.data.date.hijri.month.en} ${json.data.date.hijri.year}`,
  };
}
