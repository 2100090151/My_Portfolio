// Small line icons, drawn for this site.
const D = {
  "Operations Platform": <><rect x="5" y="8" width="38" height="28" rx="3" /><path d="M5 17h38M12 30v-6M20 30v-9M28 30v-4M36 30v-8M18 42h12" /></>,
  "AI Assistant": <><path d="M8 8h32a3 3 0 0 1 3 3v20a3 3 0 0 1-3 3H22l-9 8v-8H8a3 3 0 0 1-3-3V11a3 3 0 0 1 3-3z" /><path d="M24 13l2.4 5.6L32 21l-5.6 2.4L24 29l-2.4-5.6L16 21l5.6-2.4z" /></>,
  "Slack Assistant": <><path d="M6 8h24v16H17l-6 6v-6H6z" /><path d="M20 30h9l7 7v-7h6V15h-6M12 16h12" /></>,
  "Automatic Health Checks": <><path d="M24 42S6 31 6 18a9.5 9.5 0 0 1 18-4 9.5 9.5 0 0 1 18 4c0 13-18 24-18 24z" /><path d="M10 24h8l3-6 5 11 3-5h9" /></>,
  Vlogging: <><rect x="4" y="13" width="28" height="23" rx="3" /><path d="M32 21l12-6v19l-12-6" /><circle cx="18" cy="24.5" r="5" /></>,
  "Cricket and Sports": <><path d="M31 5l7 5-17 26-8-5z" /><path d="M15 34l-6 9" /><circle cx="38" cy="35" r="6" /></>,
  Dance: <><circle cx="27" cy="8" r="4" /><path d="M25 14l-3 13 9 6 2 11M22 27l-5 8-9 2M25 16l12 1 5-7M24 16l-9 5-3-8" /></>,
  Music: <><path d="M17 36V11l22-5v25" /><circle cx="11.5" cy="36" r="5.5" /><circle cx="33.5" cy="31" r="5.5" /></>,
  "Video Games": <><path d="M14 14h20c7 0 11 7 11 16 0 8-7 9-10 3l-2-3H15l-2 3c-3 6-10 5-10-3 0-9 4-16 11-16z" /><path d="M15 18v8M11 22h8" /><path d="M31 20h.1M36 24h.1" /></>,
};
export default function Icon({ name }) {
  return <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{D[name]}</svg>;
}
