import { sign, verify } from "hono/jwt";

const JWT_SECRET = Deno.env.get("JWT_SECRET") || "super-secret-key-change-me";

export const generateToken = async (userId: string) => {
  const payload = {
    userId,
    exp: Math.floor(Date.now() / 1000) + 60 * 60 * 24 * 7, // 7 days
  };
  return await sign(payload, JWT_SECRET);
};

export const verifyToken = async (token: string) => {
  try {
    return await verify(token, JWT_SECRET);
  } catch (_err) {
    return null;
  }
};
