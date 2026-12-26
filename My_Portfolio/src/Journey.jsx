// An original scene: a railway track that becomes a cricket pitch under stadium lights.
const stars = [[40, 40], [92, 86], [310, 34], [330, 120], [58, 150], [268, 70], [22, 100], [120, 28], [345, 78], [240, 24]];
const sleepers = [370, 383, 399, 419, 443, 470];
const half = (y) => 13 + (y - 272) * 0.37;

export default function Journey() {
  return (
    <svg className="journey" viewBox="0 0 360 480" role="img" aria-label="A railway track that turns into a cricket pitch leading to the stumps under stadium lights, with a large number 7 in the sky">
      <rect width="360" height="480" fill="#0b2226" />
      {stars.map(([x, y]) => <circle key={x} cx={x} cy={y} r="1.8" fill="#fff" />)}
      <path d="M46 96 180 262 8 262zM314 96 180 262 352 262z" fill="#f2d150" opacity="0.13" />
      <text x="180" y="196" textAnchor="middle" fill="#ff9a6b" className="no7">7</text>
      <path d="M0 272V236q180-34 360 0v36z" fill="#17626a" />
      {Array.from({ length: 34 }, (_, i) => <circle key={i} cx={8 + i * 10.5} cy={246 - 13 * Math.sin((i / 33) * Math.PI) + (i % 2) * 9} r="3" fill={i % 3 ? "#9fc5c1" : "#ff9a6b"} />)}
      {[46, 314].map((x) => (
        <g key={x} stroke="#9fc5c1" strokeWidth="4" fill="#f2d150">
          <path d={`M${x} 244V100`} />
          <rect x={x - 21} y="76" width="42" height="28" rx="3" stroke="#0b2226" strokeWidth="2" />
          <path d={`M${x - 7} 76v28M${x + 7} 76v28M${x - 21} 90h42`} stroke="#0b2226" strokeWidth="2" />
        </g>
      ))}
      <path d="M0 270h360v210H0z" fill="#1d4d45" />
      <path d={`M${180 - half(272)} 272h${2 * half(272)}L${180 + half(362)} 362H${180 - half(362)}z`} fill="#e9c88f" />
      <path d={`M${180 - half(290) - 5} 290h${2 * half(290) + 10}M${180 - half(348) - 10} 348h${2 * half(348) + 20}`} stroke="#fff" strokeWidth="3" />
      {sleepers.map((y, i) => <path key={y} d={`M${180 - half(y) - 13 - i * 2} ${y}h${2 * half(y) + 26 + i * 4}`} stroke="#8a5a3c" strokeWidth={5 + i * 1.5} strokeLinecap="round" />)}
      <path d={`M${180 - half(362)} 362 ${180 - half(480)} 480M${180 + half(362)} 362 ${180 + half(480)} 480`} stroke="#dbe6e6" strokeWidth="6" />
      <path d="M172 274v-34M180 274v-34M188 274v-34" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M170 238h20" stroke="#ff9a6b" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}
