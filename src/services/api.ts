export const API_BASE = import.meta.env.VITE_API_URL || '';

export async function apiGet<T>(endpoint: string): Promise<T> {
    const res = await fetch(`${API_BASE}${endpoint}`);
    if (!res.ok) {
        const errorText = await res.text();
        throw new Error(`API GET failed: ${res.status} ${errorText}`);
    }
    return res.json();
}

export async function apiPost<T>(endpoint: string, body: unknown): Promise<T> {
    const res = await fetch(`${API_BASE}${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
    });
    if (!res.ok) {
        const errorBody = await res.json().catch(() => ({}));
        const message = (errorBody as any).detail || `API POST failed: ${res.status}`;
        throw new Error(message);
    }
    return res.json();
}
