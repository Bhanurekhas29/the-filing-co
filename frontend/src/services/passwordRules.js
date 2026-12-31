// Used wherever a password is SET (mirrors backend/includes/password.php).
export const passwordRules = [
  ['At least 8 characters', (p) => p.length >= 8],
  ['One capital letter', (p) => /[A-Z]/.test(p)],
  ['One number', (p) => /[0-9]/.test(p)],
  ['One special character', (p) => /[^A-Za-z0-9]/.test(p)],
]

export function passwordProblem(password) {
  if (password.length < 8) return 'Password needs at least 8 characters'
  if (!/[A-Z]/.test(password)) return 'Password needs at least one capital letter'
  if (!/[0-9]/.test(password)) return 'Password needs at least one number'
  if (!/[^A-Za-z0-9]/.test(password)) return 'Password needs at least one special character'
  return null
}
