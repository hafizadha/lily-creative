import { cert, getApps, initializeApp, type App } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { getFirestore, type Firestore } from "firebase-admin/firestore";

let cachedApp: App | null | undefined;

function parseServiceAccount(): Record<string, string> | null {
  const raw = process.env.FIREBASE_SERVICE_ACCOUNT_KEY;
  if (!raw) return null;

  try {
    const json = raw.trim().startsWith("{")
      ? raw
      : Buffer.from(raw, "base64").toString("utf8");
    const parsed = JSON.parse(json) as Record<string, string>;
    if (parsed.private_key) {
      parsed.private_key = parsed.private_key.replace(/\\n/g, "\n");
    }
    return parsed;
  } catch (error) {
    console.error("Unable to read FIREBASE_SERVICE_ACCOUNT_KEY", error);
    return null;
  }
}

export function getAdminApp(): App | null {
  if (cachedApp !== undefined) return cachedApp;

  const existing = getApps();
  if (existing.length > 0) {
    cachedApp = existing[0];
    return cachedApp;
  }

  const credentials = parseServiceAccount();
  if (!credentials) {
    cachedApp = null;
    return null;
  }

  try {
    cachedApp = initializeApp({ credential: cert(credentials) });
  } catch (error) {
    console.error("Unable to initialise Firebase Admin", error);
    cachedApp = null;
  }

  return cachedApp;
}

export function getAdminDb(): Firestore | null {
  const app = getAdminApp();
  return app ? getFirestore(app) : null;
}

export function isAdminConfigured(): boolean {
  return Boolean(process.env.FIREBASE_SERVICE_ACCOUNT_KEY && process.env.ADMIN_UID);
}

export async function verifyAdmin(
  request: Request,
): Promise<{ uid: string } | null> {
  const header = request.headers.get("authorization");
  if (!header?.startsWith("Bearer ")) return null;

  const app = getAdminApp();
  const expectedUid = process.env.ADMIN_UID;
  if (!app || !expectedUid) return null;

  try {
    const token = header.slice("Bearer ".length);
    const decoded = await getAuth(app).verifyIdToken(token);
    if (decoded.uid !== expectedUid) return null;
    return { uid: decoded.uid };
  } catch {
    return null;
  }
}
