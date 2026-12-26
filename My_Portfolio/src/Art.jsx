// One small drawing per project, in the same ink outline as the desk cartoon.
const ring = Array.from({ length: 12 }, (_, i) => {
  const a = (i / 12) * Math.PI * 2;
  return [160 + 66 * Math.cos(a), 100 + 66 * Math.sin(a)];
});
const ART = {
  "Distributed Systems Reference Implementation": (
    <>
      <circle cx="160" cy="100" r="66" fill="none" />
      {ring.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i % 4 === 0 ? 15 : 6} fill={i % 4 === 0 ? "#f48d5e" : "#fff"} />)}
      <path d="M160 100 226 100M160 100 127 43M160 100 127 157" />
      <rect x="140" y="82" width="40" height="36" rx="5" fill="#17626a" />
    </>
  ),
  "Neural Insights": (
    <>
      <path d="M62 44h120a12 12 0 0 1 12 12v46a12 12 0 0 1-12 12H104l-22 20v-20H62a12 12 0 0 1-12-12V56a12 12 0 0 1 12-12z" fill="#fff" />
      <path d="M72 68h96M72 88h62" />
      <path d="M172 96h84a12 12 0 0 1 12 12v36a12 12 0 0 1-12 12h-6v18l-20-18h-58a12 12 0 0 1-12-12v-36a12 12 0 0 1 12-12z" fill="#f48d5e" />
      <circle cx="194" cy="126" r="5" fill="#21111a" /><circle cx="214" cy="126" r="5" fill="#21111a" /><circle cx="234" cy="126" r="5" fill="#21111a" />
    </>
  ),
  "Pet Park": (
    <>
      <path d="M80 82h160v82H80z" fill="#fff" />
      <path d="M68 82 84 40h152l16 42z" fill="#f48d5e" />
      <path d="M114 82 122 40M160 82V40M206 82 198 40" />
      <ellipse cx="160" cy="138" rx="17" ry="13" fill="#21111a" />
      <circle cx="138" cy="121" r="6" fill="#21111a" /><circle cx="152" cy="111" r="6" fill="#21111a" /><circle cx="168" cy="111" r="6" fill="#21111a" /><circle cx="182" cy="121" r="6" fill="#21111a" />
    </>
  ),
  "My Home": (
    <>
      <path d="M96 94h128v74H96z" fill="#fff" />
      <path d="M78 98 160 36l82 62z" fill="#17626a" />
      <path d="M144 168v-44h32v44z" fill="#f48d5e" />
      <path d="M108 112h22v22h-22zM190 112h22v22h-22z" fill="#9fc5c1" />
    </>
  ),
};

export default function Art({ name }) {
  return (
    <svg viewBox="0 0 320 200" aria-hidden="true" stroke="#21111a" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" fill="none">
      {ART[name]}
    </svg>
  );
}
