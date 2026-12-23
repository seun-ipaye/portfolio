// A line drawing of a desk, built from boxes in isometric projection.
const C = Math.cos(Math.PI / 6);
const iso = (x, y, z) => `${((x - y) * C).toFixed(1)},${((x + y) / 2 - z).toFixed(1)}`;

function Box({ at: [x, y, z], size: [w, d, h], top = "#fff", left = "url(#v)", right = "url(#d)" }) {
  const face = (pts, fill) => (
    <polygon points={pts.map((p) => iso(...p)).join(" ")} fill={fill} />
  );
  const X = x + w;
  const Y = y + d;
  const Z = z + h;
  return (
    <g>
      {face([[x, Y, z], [X, Y, z], [X, Y, Z], [x, Y, Z]], left)}
      {face([[X, y, z], [X, Y, z], [X, Y, Z], [X, y, Z]], right)}
      {face([[x, y, Z], [X, y, Z], [X, Y, Z], [x, Y, Z]], top)}
    </g>
  );
}

function Globe({ at: [x, y, z] }) {
  const [cx, base] = iso(x, y, z).split(",").map(Number);
  const cy = base - 17;
  return (
    <g fill="none">
      <ellipse cx={cx} cy={base} rx="8" ry="4" fill="url(#v)" />
      <path d={`M${cx} ${base - 1}V${cy + 11}`} strokeWidth="1.8" />
      <circle cx={cx} cy={cy} r="11" fill="#fff" />
      <ellipse cx={cx} cy={cy} rx="11" ry="4" />
      <ellipse cx={cx} cy={cy} rx="5" ry="11" />
      <path d={`M${cx + 6} ${cy - 12}A13.5 13.5 0 0 1 ${cx} ${cy + 13.5}`} strokeWidth="1.2" />
    </g>
  );
}

// shrinks what is inside it around one point on the desk
function Scale({ at, by, children }) {
  const [px, py] = iso(...at).split(",").map(Number);
  return <g transform={`translate(${px} ${py}) scale(${by}) translate(${-px} ${-py})`}>{children}</g>;
}

// The box of gear. Painted from the back: inner walls, the left compartment,
// the half-height divider, the right compartment, then the front walls.
function OpenBox() {
  const quad = (pts, fill, width) => (
    <polygon points={pts.map((q) => iso(...q)).join(" ")} fill={fill} strokeWidth={width} />
  );
  // a point on the desk as screen coordinates, to draw round things around it
  const at = (x, y, z) => `translate(${iso(x, y, z).replace(",", " ")})`;
  return (
    <g>
      {quad([[4, 2, 45], [4, 38, 45], [4, 38, 63], [4, 2, 63]], "url(#v)")}
      {quad([[4, 2, 45], [25, 2, 45], [25, 2, 63], [4, 2, 63]], "url(#d)")}
      {quad([[4, 2, 45], [25, 2, 45], [25, 38, 45], [4, 38, 45]], "#fff")}

      {/* tablet, standing against the back */}
      {quad([[8, 8, 46], [8, 22, 46], [8, 22, 72], [8, 8, 72]], "#fff")}
      {quad([[8, 9.5, 48], [8, 20.5, 48], [8, 20.5, 70], [8, 9.5, 70]], "#000")}
      {/* microphone */}
      <g transform={`${at(9, 31, 61)} rotate(-24)`}>
        <rect x="-2" y="-2" width="4" height="12" fill="#000" />
        <rect x="-4.5" y="-13" width="9" height="13" rx="4.5" fill="url(#d)" />
        <path d="M-4.5 -5H4.5" />
      </g>

      {quad([[14.5, 2, 52], [14.5, 38, 52], [14.5, 38, 63], [14.5, 2, 63]], "url(#d)")}
      <polyline fill="none" strokeWidth="1.8" points={`${iso(14.5, 2, 63)} ${iso(14.5, 38, 63)}`} />

      {/* a small carton and the headset thrown on top */}
      <Box at={[16, 5, 50]} size={[7, 9, 15]} left="url(#d)" right="url(#v)" />
      <g transform={`${at(20, 25, 59)} rotate(14) scale(0.85)`} fill="none">
        <path d="M-8 1C-9 -15 9 -15 8 1" strokeWidth="3.4" />
        <path d="M-8 1C-9 -15 9 -15 8 1" stroke="#fff" strokeWidth="1.2" />
        <ellipse cx="-8" cy="2" rx="3.4" ry="5" fill="#000" />
        <ellipse cx="8" cy="2" rx="3.4" ry="5" fill="#fff" />
        <ellipse cx="8" cy="2" rx="1.4" ry="2.6" fill="url(#v)" />
      </g>
      {/* loose cable */}
      <g transform={at(20, 33, 59)} fill="none" strokeWidth="1">
        <path d="M-7 3C-4 -8 4 6 1 -3S9 -6 6 2S-2 8 -5 0S3 -6 9 4" />
      </g>

      {quad([[4, 38, 45], [25, 38, 45], [25, 38, 63], [4, 38, 63]], "url(#v)")}
      {quad([[25, 2, 45], [25, 38, 45], [25, 38, 63], [25, 2, 63]], "url(#d)")}
      {/* rim */}
      {quad([[4, 2, 63], [25, 2, 63], [25, 38, 63], [4, 38, 63]], "none", 1.1)}
    </g>
  );
}

// corner points of a rounded rectangle, as [u, v] pairs
const rounded = (u, v, w, h, r) =>
  [
    [u + w - r, v + r, -90],
    [u + w - r, v + h - r, 0],
    [u + r, v + h - r, 90],
    [u + r, v + r, 180],
  ].flatMap(([cu, cv, from]) =>
    [0, 30, 60, 90].map((step) => {
      const t = ((from + step) * Math.PI) / 180;
      return [cu + r * Math.cos(t), cv + r * Math.sin(t)];
    }),
  );

function MacBook({ x, y, z }) {
  const flat = (rect, h, fill, width) => (
    <polygon points={rect.map(([u, v]) => iso(u, v, h)).join(" ")} fill={fill} strokeWidth={width} />
  );
  const upright = (rect, d, fill, width) => (
    <polygon points={rect.map(([u, h]) => iso(u, d, h)).join(" ")} fill={fill} strokeWidth={width} />
  );
  return (
    <g>
      {/* lid: a thin edge behind the face, then the screen with its notch */}
      {upright(rounded(x, z + 1, 34, 22, 2), y - 0.9, "#000", 0.5)}
      {upright(rounded(x, z + 1, 34, 22, 2), y, "#fff", 0.5)}
      {upright(rounded(x + 1.2, z + 2.6, 31.6, 19.2, 1), y, "#000", 0.3)}
      {upright(rounded(x + 14, z + 20.2, 6, 1.8, 0.6), y, "#fff", 0)}
      {/* base, keyboard and trackpad */}
      {flat(rounded(x, y, 34, 23, 2.5), z, "#000", 0.5)}
      {flat(rounded(x, y, 34, 23, 2.5), z + 1.2, "#fff", 0.5)}
      {flat(rounded(x + 3, y + 2.5, 28, 10, 1), z + 1.2, "#000", 0.3)}
      {[5, 7.5, 10].map((row) => (
        <polyline
          key={row}
          fill="none"
          stroke="#fff"
          strokeWidth="0.35"
          points={`${iso(x + 3.5, y + row, z + 1.2)} ${iso(x + 30.5, y + row, z + 1.2)}`}
        />
      ))}
      {flat(rounded(x + 11, y + 14, 12, 7, 1), z + 1.2, "none", 0.4)}
    </g>
  );
}

export default function DiaryDrawing() {
  return (
    <svg className="dy-drawing" viewBox="-87 -70 216 188" role="img" aria-label="A drawing of a desk with a computer">
      <defs>
        <pattern id="v" width="3" height="3" patternUnits="userSpaceOnUse">
          <rect width="3" height="3" fill="#fff" />
          <line x1="1" y1="0" x2="1" y2="3" stroke="#000" strokeWidth="0.6" />
        </pattern>
        <pattern id="d" width="3" height="3" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="3" height="3" fill="#fff" />
          <line x1="1" y1="0" x2="1" y2="3" stroke="#000" strokeWidth="0.9" />
        </pattern>
      </defs>
      <g stroke="#000" strokeWidth="0.7" strokeLinejoin="round">
        <Box at={[-12, -12, -5]} size={[144, 96, 5]} />
        {[24, 48].map((y) => (
          <polyline key={y} fill="none" strokeWidth="0.35" points={`${iso(-12, y, 0)} ${iso(132, y, 0)}`} />
        ))}
        <Box at={[2, 2, 0]} size={[5, 5, 40]} />
        <Box at={[113, 2, 0]} size={[5, 5, 40]} />
        <Box at={[2, 63, 0]} size={[5, 5, 40]} />
        <Box at={[113, 63, 0]} size={[5, 5, 40]} />
        <Box at={[0, 0, 40]} size={[120, 70, 5]} />
        {/* open box in the back left corner, partly behind the monitor */}
        <OpenBox />
        <Box at={[55, 12, 45]} size={[14, 9, 2]} />
        <Box at={[59, 14, 47]} size={[6, 3, 9]} />
        <Box at={[39, 17, 54]} size={[48, 4, 34]} left="url(#d)" right="#000" />
        <Box at={[86, 8, 45]} size={[26, 20, 5]} />
        <Box at={[89, 10, 50]} size={[22, 18, 4]} />
        <Box at={[87, 9, 54]} size={[24, 19, 5]} />
        <Scale at={[14, 56, 45]} by={0.85}>
          <Globe at={[14, 56, 45]} />
        </Scale>
        <Scale at={[56, 53, 45]} by={0.88}>
          <MacBook x={39} y={42} z={45} />
        </Scale>
        <Box at={[90, 42, 45]} size={[20, 24, 1]} left="#fff" right="#fff" />
      </g>
    </svg>
  );
}
