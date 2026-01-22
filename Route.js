	
const BASE_URL = "localhost:3000/api"

export async function apiFetch(endpoint, options = {}) {
    const token = localStorage.getItem("token");

    const res = await fetch(BASE_URL + endpoint, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
            ...options.headers,
        }
    })

    return res.json();
}

/*

import { apiFetch } from "@/services/api";

const data = await apiFetch("/users");

for post
await apiFetch("/users", {
  method: "POST",
  body: JSON.stringify(formData),
});
*/