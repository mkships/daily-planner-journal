// Hand-drawn-style line icons carried over from the design prototype.

export const WEATHER_ICONS = [
  // sunny
  <svg key="w0" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><circle cx="12" cy="12" r="4.2" /><line x1="12" y1="1.8" x2="12" y2="4.4" /><line x1="12" y1="19.6" x2="12" y2="22.2" /><line x1="1.8" y1="12" x2="4.4" y2="12" /><line x1="19.6" y1="12" x2="22.2" y2="12" /><line x1="4.8" y1="4.8" x2="6.6" y2="6.6" /><line x1="17.4" y1="17.4" x2="19.2" y2="19.2" /><line x1="17.4" y1="6.6" x2="19.2" y2="4.8" /><line x1="4.8" y1="19.2" x2="6.6" y2="17.4" /></svg>,
  // partly cloudy
  <svg key="w1" width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="8.5" cy="8" r="2.8" /><line x1="8.5" y1="2.6" x2="8.5" y2="4" /><line x1="3.4" y1="8" x2="4.7" y2="8" /><line x1="4.6" y1="4.1" x2="5.5" y2="5" /><path d="M8 19 h8.4 a3 3 0 0 0 .3 -6 a4 4 0 0 0 -7.5 -1.1 a3.1 3.1 0 0 0 -1.2 7.1 Z" /></svg>,
  // cloudy
  <svg key="w2" width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"><path d="M6 18.5 h10.5 a3.4 3.4 0 0 0 .4 -6.8 a4.6 4.6 0 0 0 -8.8 -1.2 a3.6 3.6 0 0 0 -2.1 8 Z" /></svg>,
  // rainy
  <svg key="w3" width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6.5 14.5 h9.5 a3.1 3.1 0 0 0 .3 -6.2 a4.2 4.2 0 0 0 -8 -1.1 a3.3 3.3 0 0 0 -1.8 7.3 Z" /><line x1="8.5" y1="17.5" x2="7.3" y2="20" /><line x1="12" y1="17.5" x2="10.8" y2="20" /><line x1="15.5" y1="17.5" x2="14.3" y2="20" /></svg>,
  // snowy
  <svg key="w4" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><line x1="12" y1="4" x2="12" y2="20" /><line x1="5.1" y1="8" x2="18.9" y2="16" /><line x1="18.9" y1="8" x2="5.1" y2="16" /><path d="M12 4 l-2 2 M12 4 l2 2 M12 20 l-2 -2 M12 20 l2 -2" /></svg>,
];

export const MOOD_ICONS = [
  // grimace
  <svg key="m0" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><circle cx="12" cy="12" r="10" /><circle cx="8.7" cy="9.7" r="1.1" fill="currentColor" stroke="none" /><circle cx="15.3" cy="9.7" r="1.1" fill="currentColor" stroke="none" /><path d="M7 17.5 Q12 11.5 17 17.5" /></svg>,
  // frown
  <svg key="m1" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><circle cx="12" cy="12" r="10" /><circle cx="8.7" cy="9.7" r="1.1" fill="currentColor" stroke="none" /><circle cx="15.3" cy="9.7" r="1.1" fill="currentColor" stroke="none" /><path d="M8 16.5 Q12 12.8 16 16.5" /></svg>,
  // neutral
  <svg key="m2" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><circle cx="12" cy="12" r="10" /><circle cx="8.7" cy="9.7" r="1.1" fill="currentColor" stroke="none" /><circle cx="15.3" cy="9.7" r="1.1" fill="currentColor" stroke="none" /><line x1="8" y1="15.3" x2="16" y2="15.3" /></svg>,
  // smile
  <svg key="m3" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><circle cx="12" cy="12" r="10" /><circle cx="8.7" cy="9.7" r="1.1" fill="currentColor" stroke="none" /><circle cx="15.3" cy="9.7" r="1.1" fill="currentColor" stroke="none" /><path d="M8 14 Q12 17.5 16 14" /></svg>,
  // grin
  <svg key="m4" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><circle cx="12" cy="12" r="10" /><circle cx="8.7" cy="9.7" r="1.1" fill="currentColor" stroke="none" /><circle cx="15.3" cy="9.7" r="1.1" fill="currentColor" stroke="none" /><path d="M7.7 13.4 Q12 18.6 16.3 13.4" /></svg>,
  // delighted
  <svg key="m5" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><circle cx="12" cy="12" r="10" /><path d="M6.8 8.8 Q8.7 7.4 10.4 8.8" /><path d="M13.6 8.8 Q15.3 7.4 17.2 8.8" /><path d="M7.3 12.8 Q12 19.5 16.7 12.8" /></svg>,
];

export const MEAL_ICONS = {
  breakfast: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4.5 9 H16 v4.5 a4 4 0 0 1 -4 4 H8.5 a4 4 0 0 1 -4 -4 Z" /><path d="M16 10.2 h2.4 a2.2 2.2 0 0 1 0 4.4 H16" /><path d="M7.2 3.5 c-1 1 -1 2 0 3 M10.4 3.5 c-1 1 -1 2 0 3 M13.6 3.5 c-1 1 -1 2 0 3" /></svg>,
  lunch: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 9.5 a8 5 0 0 1 16 0" /><line x1="3.5" y1="9.5" x2="20.5" y2="9.5" /><path d="M4.5 12.8 q3.5 2 7.5 0 q3.5 -2 7 0" /><path d="M4.5 15.5 H19.5 a2 3 0 0 1 -2.4 3 H6.9 a2 3 0 0 1 -2.4 -3 Z" /></svg>,
  dinner: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6.5 3 V8 a2 2 0 0 0 4 0 V3" /><line x1="8.5" y1="8" x2="8.5" y2="21" /><path d="M15.8 3 c-1.8 1.5 -1.8 6.5 0 8 V21" /></svg>,
  snacks: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 8.5 c-2 -2.2 -7 -1.4 -7 3.3 c0 4.3 3.5 7.7 7 7.7 c3.5 0 7 -3.4 7 -7.7 c0 -4.7 -5 -5.5 -7 -3.3 Z" /><path d="M12 8.5 V5.5" /><path d="M12 6 c1.2 -1.6 2.8 -1.8 3.8 -1.4 c-.2 1.4 -1.6 2.3 -3.1 2.2" /></svg>,
};

export function CheckMark() {
  return (
    <svg width="15" height="15" viewBox="0 0 18 18" fill="none">
      <path d="M3.3 9.4 L7.3 13.4 L14.6 4.4" stroke="var(--accent)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Glass({ filled }: { filled: boolean }) {
  return (
    <svg width="22" height="30" viewBox="0 0 24 34">
      <path d="M4.5 3 L19.5 3 L17 31 L7 31 Z" fill="#6f97a0" opacity={filled ? 0.62 : 0} />
      <path d="M4.5 3 L19.5 3 L17 31 L7 31 Z" fill="none" stroke="var(--ink)" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}
