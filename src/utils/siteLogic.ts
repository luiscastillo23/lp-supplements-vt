import { SearchableEntry } from '../types';

export function getNextIndex(currentIndex: number, total: number): number {
  if (total <= 0) return 0;
  return (currentIndex + 1) % total;
}

export function getPrevIndex(currentIndex: number, total: number): number {
  if (total <= 0) return 0;
  return (currentIndex - 1 + total) % total;
}

export function validateEmail(email: string): { valid: boolean; error?: string } {
  const trimmed = email.trim();
  if (!trimmed) {
    return { valid: false, error: 'Please enter your email address.' };
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(trimmed)) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }
  return { valid: true };
}

export function validateContactForm(input: {
  name: string;
  email: string;
  message: string;
}): { valid: boolean; errors: Partial<Record<'name' | 'email' | 'message', string>> } {
  const errors: Partial<Record<'name' | 'email' | 'message', string>> = {};

  if (input.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }

  const emailCheck = validateEmail(input.email);
  if (!emailCheck.valid && emailCheck.error) {
    errors.email = emailCheck.error;
  }

  if (input.message.trim().length < 10) {
    errors.message = 'Please share a brief note (at least 10 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function filterSearchEntries(
  entries: SearchableEntry[],
  query: string
): SearchableEntry[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return entries;
  return entries.filter(
    (entry) =>
      entry.title.toLowerCase().includes(normalized) ||
      entry.description.toLowerCase().includes(normalized) ||
      entry.category.toLowerCase().includes(normalized)
  );
}
