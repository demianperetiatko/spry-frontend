export default function validateEmail(email: string): boolean {
  const emailRegexp = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;

  return emailRegexp.test(email);
}
