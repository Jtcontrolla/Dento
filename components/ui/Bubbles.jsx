// Decorative glass bubbles that drift slowly — a nod to the water in the DENTO films.
const BUBBLES = [
  { size: 90, left: "72%", top: "18%", delay: "0s", dur: "9s" },
  { size: 46, left: "86%", top: "58%", delay: "1.2s", dur: "7s" },
  { size: 28, left: "62%", top: "70%", delay: "0.4s", dur: "6s" },
  { size: 18, left: "92%", top: "30%", delay: "2s", dur: "8s" },
  { size: 60, left: "54%", top: "8%", delay: "3s", dur: "10s" },
];

export default function Bubbles({ className = "" }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 max-md:opacity-50 ${className}`}>
      {BUBBLES.map((b, i) => (
        <span
          key={i}
          className="bubble absolute rounded-full"
          style={{ width: b.size, height: b.size, left: b.left, top: b.top, animationDelay: b.delay, animationDuration: b.dur }}
        />
      ))}
    </div>
  );
}
