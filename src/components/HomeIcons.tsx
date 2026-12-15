/* Two-tone line icons drawn for QAIRA: ink strokes, orange accent. */
type P = { className?: string };
const S = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const G = "var(--color-orange)";

export const IconFlask = ({ className }: P) => (
  <svg viewBox="0 0 48 48" className={className} aria-hidden><g {...S}><path d="M19 6h10M21 6v12L10 38a3 3 0 0 0 2.6 4.5h22.8A3 3 0 0 0 38 38L27 18V6" /></g><path d="M14.5 31h19l3.2 6.3a2 2 0 0 1-1.8 2.9H13.1a2 2 0 0 1-1.8-2.9z" fill={G} opacity=".9" /><circle cx="24" cy="25" r="1.6" fill={G} /></svg>
);
export const IconStory = ({ className }: P) => (
  <svg viewBox="0 0 48 48" className={className} aria-hidden><g {...S}><path d="M24 12c-4-3-10-4-17-3v28c7-1 13 0 17 3 4-3 10-4 17-3V9c-7-1-13 0-17 3z" /><path d="M24 12v28" /></g><path d="M29 18h7M29 23h7M29 28h5" stroke={G} strokeWidth="1.8" strokeLinecap="round" /><path d="M12 18h7M12 23h7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" opacity=".5" /></svg>
);
export const IconMemory = ({ className }: P) => (
  <svg viewBox="0 0 48 48" className={className} aria-hidden><g {...S}><rect x="7" y="9" width="34" height="30" rx="4" /><path d="M13 18h10M13 24h22M13 30h14" /></g><rect x="26" y="15" width="9" height="6" rx="2" fill={G} /><rect x="30" y="27" width="5" height="6" rx="2" fill={G} /></svg>
);
export const IconIdentity = ({ className }: P) => (
  <svg viewBox="0 0 48 48" className={className} aria-hidden><g {...S}><path d="M24 5l15 6v11c0 10-6.5 17-15 21C15.5 39 9 32 9 22V11z" /></g><circle cx="24" cy="21" r="5.5" fill={G} /><path d="M16.5 33c1.8-3.5 4.4-5 7.5-5s5.7 1.5 7.5 5" stroke={G} strokeWidth="1.8" strokeLinecap="round" fill="none" /></svg>
);
export const IconDash = ({ className }: P) => (
  <svg viewBox="0 0 48 48" className={className} aria-hidden><g {...S}><rect x="6" y="8" width="36" height="26" rx="3" /><path d="M18 40h12M24 34v6" /></g><path d="M12 27l7-7 5 4 9-9" stroke={G} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" /><circle cx="33" cy="15" r="2" fill={G} /></svg>
);
export const IconGrades = ({ className }: P) => (
  <svg viewBox="0 0 48 48" className={className} aria-hidden><g {...S}><path d="M4 18l20-9 20 9-20 9z" /><path d="M12 22v9c3 3 7 4.5 12 4.5s9-1.5 12-4.5v-9" /></g><path d="M40 20v12" stroke={G} strokeWidth="2" strokeLinecap="round" /><circle cx="40" cy="34" r="2.4" fill={G} /></svg>
);
export const IconGlobe = ({ className }: P) => (
  <svg viewBox="0 0 48 48" className={className} aria-hidden><g {...S}><circle cx="24" cy="24" r="17" /><path d="M7 24h34M24 7c5 5 7 11 7 17s-2 12-7 17c-5-5-7-11-7-17s2-12 7-17z" /></g><circle cx="24" cy="24" r="3" fill={G} /></svg>
);
export const IconPlay = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="1.6" /><path d="M10 8.5l5.5 3.5-5.5 3.5z" fill="currentColor" /></svg>
);
