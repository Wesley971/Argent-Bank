// api.js

const API_URL = "http://localhost:3001/api/v1";

// Démo en ligne (GitHub Pages) : pas de back-end, on simule l'API avec les
// deux comptes créés par le script populate-db du serveur.
const IS_ONLINE_DEMO = window.location.hostname.endsWith("github.io");

const DEMO_USERS = [
  { id: "1", email: "tony@stark.com", password: "password123", firstName: "Tony", lastName: "Stark", userName: "Iron" },
  { id: "2", email: "steve@rogers.com", password: "password456", firstName: "Steve", lastName: "Rogers", userName: "Captain" },
];

function demoUserFromToken(token) {
  const saved = JSON.parse(localStorage.getItem("demoUserNames") || "{}");
  const user = DEMO_USERS.find((u) => u.id === token?.replace("demo-token-", ""));
  if (!user) return null;
  const { password, ...profile } = user;
  return { ...profile, userName: saved[user.id] || user.userName };
}

const demoApi = {
  logUser(email, password) {
    const user = DEMO_USERS.find((u) => u.email === email && u.password === password);
    return user
      ? { status: 200, message: "User successfully logged in", body: { token: `demo-token-${user.id}` } }
      : { status: 400, message: "Error: User not found!" };
  },
  getUserProfile(token) {
    const profile = demoUserFromToken(token);
    return profile
      ? { status: 200, message: "Successfully got user profile data", body: profile }
      : { status: 401, message: "Unauthorized" };
  },
  changeUsername(newUserName, token) {
    const profile = demoUserFromToken(token);
    if (!profile) return { status: 401, message: "Unauthorized" };
    const saved = JSON.parse(localStorage.getItem("demoUserNames") || "{}");
    localStorage.setItem("demoUserNames", JSON.stringify({ ...saved, [profile.id]: newUserName }));
    return { status: 200, message: "Successfully updated user profile data", body: { ...profile, userName: newUserName } };
  },
};

// Fonction pour se connecter
export async function logUser(email, password) {
  if (IS_ONLINE_DEMO) return demoApi.logUser(email, password);
  const response = await fetch(`${API_URL}/user/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });
  return response.json();
}

// Fonction pour récupérer le profil utilisateur
export async function getUserProfile(token) {
  if (IS_ONLINE_DEMO) return demoApi.getUserProfile(token);
  const response = await fetch(`${API_URL}/user/profile`, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${token}`,
    },
  });
  return response.json();
}

// Fonction pour modifier le nom d'utilisateur
export async function changeUsername(newUserName, token) {
  if (IS_ONLINE_DEMO) return demoApi.changeUsername(newUserName, token);
  const response = await fetch(`${API_URL}/user/profile`, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ userName: newUserName }),
  });
  return response.json();
}
