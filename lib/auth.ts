import { SignJWT, jwtVerify } from "jose";

const secret = new TextEncoder().encode(process.env.JWT_SECRET);

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: "viewer" | "editor" | "admin";
}

export async function createToken(user: AuthUser) {
  return new SignJWT({
    name: user.name,
    email: user.email,
    role: user.role,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(user.id)
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(secret);
}

export async function verifyToken(token: string): Promise<AuthUser | null> {
  try {
    const { payload } = await jwtVerify(token, secret);

    return {
      id: payload.sub!,
      name: payload.name as string,
      email: payload.email as string,
      role: payload.role as AuthUser["role"],
    };
  } catch {
    return null;
  }
}