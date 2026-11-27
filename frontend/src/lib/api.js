import { useEffect, useState } from "react";

const BASE = import.meta.env.VITE_API_URL || "http://localhost:3000";

export async function request(path, { method = "GET", body, token } = {}) {
  const res = await fetch(`${BASE}/api${path}`, {
    method,
    headers: {
      ...(body ? { "Content-Type": "application/json" } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || data.message || `Request failed (${res.status})`);
  return data;
}


export function useList(load, fallback) {
  const [state, setState] = useState({ items: fallback, demo: true, loading: true });

  useEffect(() => {
    let live = true;
    load()
      .then((list) => {
        if (!live) return;
        const ok = Array.isArray(list) && list.length > 0;
        setState({ items: ok ? list : fallback, demo: !ok, loading: false });
      })
      .catch(() => {
        if (live) setState({ items: fallback, demo: true, loading: false });
      });
    return () => {
      live = false;
    };
  }, []);

  return state;
}