export interface FieldErrors {
  [key: string]: string;
}

const EMAIL_RE =
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEmail(email: string): string | null {
  const v = email.trim();
  if (!v) return "Email is required.";
  if (!EMAIL_RE.test(v)) return "Enter a valid email address.";
  return null;
}

export function validatePassword(
  password: string
): string | null {
  if (!password) return "Password is required.";
  if (password.length < 6) {
    return "Password must be at least 6 characters.";
  }
  return null;
}

export function validateName(name: string): string | null {
  const v = name.trim();
  if (!v) return "Name is required.";
  if (v.length < 2) {
    return "Name must be at least 2 characters.";
  }
  return null;
}

export function validateLeadForm(input: {
  name: string;
  email: string;
}): FieldErrors {
  const errors: FieldErrors = {};
  const nameErr = validateName(input.name);
  const emailErr = validateEmail(input.email);
  if (nameErr) errors.name = nameErr;
  if (emailErr) errors.email = emailErr;
  return errors;
}
