import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from './firebase';

// Verbatim constraints synchronized with firebase-blueprint.json & firestore.rules
export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const MAX_EMAIL_LENGTH = 254;
export const MIN_EMAIL_LENGTH = 5;

export async function subscribeToDispatch(rawEmail: string): Promise<string> {
  const email = rawEmail.trim().toLowerCase();
  if (
    email.length < MIN_EMAIL_LENGTH ||
    email.length > MAX_EMAIL_LENGTH ||
    !EMAIL_PATTERN.test(email)
  ) {
    throw new Error('VALIDATION_EMAIL');
  }

  const path = 'newsletter_subscribers';
  try {
    const docRef = await addDoc(collection(db, path), {
      email,
      source: 'footer_dispatch',
      createdAt: serverTimestamp(),
    });
    return docRef.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}
