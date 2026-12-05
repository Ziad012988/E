export interface PasswordStrength {
  /** 0 → empty / very weak … 4 → strong */
  score: number;
  /** Text shown on the right of the bar */
  label: "Weak" | "Fair" | "Good" | "Strong";
  /** How much of the bar is filled (0–100) */
  percent: number;
  /** Tailwind class for the filled part of the bar */
  barColor: string;
}

/**
 * Gives 1 point for each rule the password satisfies:
 *  1) at least 8 characters
 *  2) upper AND lower case letters
 *  3) a number
 *  4) a symbol
 */
export function getPasswordStrength(password: string): PasswordStrength {
  let score = 0;

  if (password.length >= 8) score += 1;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score += 1;
  if (/\d/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;

  // Empty field → empty bar (the design shows "Weak" with an empty bar)
  const percent = password.length === 0 ? 0 : Math.max(score, 1) * 25;

  if (score >= 4) {
    return { score, label: "Strong", percent, barColor: "bg-green-600" };
  }
  if (score === 3) {
    return { score, label: "Good", percent, barColor: "bg-lime-500" };
  }
  if (score === 2) {
    return { score, label: "Fair", percent, barColor: "bg-orange-400" };
  }
  return { score, label: "Weak", percent, barColor: "bg-red-500" };
}