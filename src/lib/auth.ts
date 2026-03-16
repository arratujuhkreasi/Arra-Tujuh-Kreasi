// Client-side auth utilities

export async function getSession() {
  try {
    const response = await fetch("/api/auth/session");
    if (response.ok) {
      const session = await response.json();
      return session;
    }
    return null;
  } catch {
    return null;
  }
}

export async function getCurrentUser() {
  const session = await getSession();
  return session?.user || null;
}
