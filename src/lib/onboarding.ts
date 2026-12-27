/** First-run welcome is shown once per device. */
const DONE_KEY = 'meditation_onboarded';

export const needsOnboarding = (): boolean => {
  try { return localStorage.getItem(DONE_KEY) !== '1'; } catch { return false; }
};

export const markOnboarded = () => {
  try { localStorage.setItem(DONE_KEY, '1'); } catch { /* ignore */ }
};
