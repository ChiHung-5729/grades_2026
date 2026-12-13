import crypto from "crypto";
import { cookies } from "next/headers";

export const SESSION_COOKIE_NAME = "course_grade_session";
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // 7 天

export interface StudentSession {
  studentUuid: string;
  studentId: string;
  name: string;
  email: string;
  exp: number;
}

function getEncryptionKey(): Buffer {
  const secret =
    process.env.SESSION_SECRET ||
    (process.env.SUPABASE_SECRET_KEY
      ? `course-grade-session-v1:${process.env.SUPABASE_SECRET_KEY}`
      : "");

  if (!secret) {
    throw new Error(
      "缺少 Session 加密金鑰，請確認已設定 SESSION_SECRET 或 SUPABASE_SECRET_KEY。"
    );
  }

  return crypto.createHash("sha256").update(secret).digest();
}

export function encryptSession(payload: StudentSession): string {
  const key = getEncryptionKey();
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv("aes-256-gcm", key, iv);
  const plaintext = Buffer.from(JSON.stringify(payload), "utf8");
  const encrypted = Buffer.concat([cipher.update(plaintext), cipher.final()]);
  const authTag = cipher.getAuthTag();

  return [
    iv.toString("base64url"),
    authTag.toString("base64url"),
    encrypted.toString("base64url"),
  ].join(".");
}

export function decryptSession(token: string): StudentSession | null {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return null;

    const [ivB64, authTagB64, encryptedB64] = parts;
    const key = getEncryptionKey();
    const iv = Buffer.from(ivB64, "base64url");
    const authTag = Buffer.from(authTagB64, "base64url");
    const encrypted = Buffer.from(encryptedB64, "base64url");

    const decipher = crypto.createDecipheriv("aes-256-gcm", key, iv);
    decipher.setAuthTag(authTag);

    const decrypted = Buffer.concat([
      decipher.update(encrypted),
      decipher.final(),
    ]);
    const parsed = JSON.parse(decrypted.toString("utf8")) as StudentSession;

    if (
      !parsed ||
      typeof parsed.studentUuid !== "string" ||
      typeof parsed.studentId !== "string" ||
      typeof parsed.exp !== "number"
    ) {
      return null;
    }

    if (Date.now() > parsed.exp) {
      return null;
    }

    return parsed;
  } catch {
    return null;
  }
}

export async function setSessionCookie(
  student: Omit<StudentSession, "exp">
): Promise<void> {
  const payload: StudentSession = {
    ...student,
    exp: Date.now() + SESSION_MAX_AGE_SECONDS * 1000,
  };

  const token = encryptSession(payload);
  const cookieStore = await cookies();

  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_MAX_AGE_SECONDS,
  });
}

export async function getSession(): Promise<StudentSession | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return null;
  return decryptSession(token);
}

export async function clearSessionCookie(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
}
