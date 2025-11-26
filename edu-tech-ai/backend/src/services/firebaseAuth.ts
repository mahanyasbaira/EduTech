import admin from "firebase-admin";
import dotenv from "dotenv";

dotenv.config();

const firebaseCred = process.env.FIREBASE_CERT_JSON;

if (!firebaseCred) {
  throw new Error("FIREBASE_CERT_JSON is required for Firebase Auth");
}

if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert(JSON.parse(firebaseCred))
  });
}

export const verifyFirebaseToken = async (token: string) => {
  const decoded = await admin.auth().verifyIdToken(token);
  return {
    userId: decoded.uid,
    email: decoded.email,
    phone: decoded.phone_number
  };
};
