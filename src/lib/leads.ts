import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from './firebase';

// Verbatim constraints synchronized with firebase-blueprint.json & firestore.rules
export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const MAX_EMAIL_LENGTH = 254;
export const MIN_EMAIL_LENGTH = 5;
export const MAX_CONTACT_NAME_LENGTH = 120;
export const MAX_ORGANIZATION_LENGTH = 160;
export const MAX_NOTES_LENGTH = 2000;

export const ESTIMATED_UNIT_TIERS = [
  '15–25 pieces (Boutique Trial)',
  '25–100 pieces',
  '100–500 pieces',
  '500+ pieces (Enterprise Program)',
] as const;

export type EstimatedUnitTier = (typeof ESTIMATED_UNIT_TIERS)[number];

export interface WholesaleInquiryInput {
  partnerType: 'corporate' | 'boutique';
  contactName: string;
  organization: string;
  email: string;
  estimatedUnits: EstimatedUnitTier;
  notes: string;
}

const REF_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

function generateReferenceCode(): string {
  const bytes = new Uint8Array(6);
  if (typeof window !== 'undefined' && window.crypto?.getRandomValues) {
    window.crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < bytes.length; i++) {
      bytes[i] = Math.floor(Math.random() * 256);
    }
  }
  let suffix = '';
  for (let i = 0; i < bytes.length; i++) {
    suffix += REF_ALPHABET[bytes[i] % REF_ALPHABET.length];
  }
  return `BC-TRADE-${suffix}`;
}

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

export async function submitWholesaleInquiry(
  input: WholesaleInquiryInput
): Promise<{ id: string; referenceCode: string }> {
  const contactName = input.contactName.trim().slice(0, MAX_CONTACT_NAME_LENGTH);
  const organization = input.organization.trim().slice(0, MAX_ORGANIZATION_LENGTH);
  const email = input.email.trim().toLowerCase();
  const notes = input.notes.trim().slice(0, MAX_NOTES_LENGTH);

  if (!contactName) throw new Error('VALIDATION_NAME');
  if (!organization) throw new Error('VALIDATION_ORGANIZATION');
  if (
    email.length < MIN_EMAIL_LENGTH ||
    email.length > MAX_EMAIL_LENGTH ||
    !EMAIL_PATTERN.test(email)
  ) {
    throw new Error('VALIDATION_EMAIL');
  }
  if (!ESTIMATED_UNIT_TIERS.includes(input.estimatedUnits)) {
    throw new Error('VALIDATION_UNITS');
  }

  const referenceCode = generateReferenceCode();
  const path = 'wholesale_inquiries';

  try {
    const docRef = await addDoc(collection(db, path), {
      referenceCode,
      partnerType: input.partnerType,
      contactName,
      organization,
      email,
      estimatedUnits: input.estimatedUnits,
      notes,
      status: 'new',
      createdAt: serverTimestamp(),
    });
    return { id: docRef.id, referenceCode };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}
