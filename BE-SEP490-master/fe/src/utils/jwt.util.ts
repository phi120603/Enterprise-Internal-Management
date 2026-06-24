export type JwtPayload = {
  userId: string;
  fullName: string;
  userName: string;
  email: string;
  sub: string;
  iat: number;
  exp: number;
};

export function decodeJwt<T = unknown>(token: string): T | null {
  try {
    const payload = token.split(".")[1];
    // Pad base64 to a multiple of 4 characters
    const padded = payload.replace(/-/g, "+").replace(/_/g, "/");
    const binary = atob(padded);
    // Decode UTF-8 bytes correctly so multi-byte characters (e.g. Vietnamese) render properly
    const utf8 = decodeURIComponent(
      Array.from(binary)
        .map((c) => "%" + c.charCodeAt(0).toString(16).padStart(2, "0"))
        .join(""),
    );
    return JSON.parse(utf8);
  } catch {
    return null;
  }
}

export function isTokenExpired(token: string): boolean {
  const payload = decodeJwt<JwtPayload>(token);

  if (!payload) return true;

  const now = Math.floor(Date.now() / 1000);
  return payload.exp < now;
}
