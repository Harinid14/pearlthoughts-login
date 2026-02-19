import React, { useEffect, useRef } from "react";

const styles = `
@keyframes drift {
  0%   { transform: translateY(0) rotate(0deg) scale(0.8); opacity: 0; }
  8%   { opacity: 0.8; }
  92%  { opacity: 0.3; }
  100% { transform: translateY(-110vh) rotate(900deg) scale(1.2); opacity: 0; }
}
@keyframes pulse-ring {
  0%, 100% { transform: scale(1); opacity: 0.06; }
  50%       { transform: scale(1.08); opacity: 0.12; }
}
.bg-root {
  position: fixed; inset: 0; z-index: 0; pointer-events: none; overflow: hidden;
}
.bg-gradient {
  position: absolute; inset: 0;
  background:
    radial-gradient(ellipse 90% 70% at 15% 10%, rgba(201,168,76,0.09) 0%, transparent 55%),
    radial-gradient(ellipse 80% 60% at 85% 90%, rgba(201,168,76,0.07) 0%, transparent 55%),
    linear-gradient(160deg, #080810 0%, #0e0e18 40%, #080808 100%);
}
.ring {
  position: absolute;
  border-radius: 50%;
  border: 1.5px solid rgba(201,168,76,0.12);
  animation: pulse-ring 6s ease-in-out infinite;
}
.corner-shape {
  position: absolute;
  width: 260px; height: 260px;
  border: 1.5px solid rgba(201,168,76,0.1);
  transform: rotate(45deg);
}
.particle {
  position: absolute;
  bottom: -12px;
  clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%);
  background: #c9a84c;
  animation: drift linear infinite;
}
`;

const PARTICLES = [
  { left: "8%",  dur: 14, delay: 0,   size: 6  },
  { left: "19%", dur: 19, delay: 2.5, size: 4  },
  { left: "31%", dur: 12, delay: 5,   size: 7  },
  { left: "44%", dur: 21, delay: 1,   size: 4  },
  { left: "57%", dur: 16, delay: 7,   size: 6  },
  { left: "66%", dur: 18, delay: 3.5, size: 5  },
  { left: "75%", dur: 13, delay: 9,   size: 8  },
  { left: "84%", dur: 22, delay: 4,   size: 4  },
  { left: "23%", dur: 17, delay: 6,   size: 5  },
  { left: "91%", dur: 15, delay: 8,   size: 6  },
  { left: "50%", dur: 20, delay: 0.5, size: 5  },
  { left: "38%", dur: 11, delay: 10,  size: 7  },
];

export default function Background() {
  return (
    <>
      <style>{styles}</style>
      <div className="bg-root">
        <div className="bg-gradient" />

        {/* Decorative rings */}
        <div className="ring" style={{ width: 600, height: 600, top: -200, left: -200, animationDelay: "0s" }} />
        <div className="ring" style={{ width: 400, height: 400, bottom: -150, right: -100, animationDelay: "3s" }} />
        <div className="ring" style={{ width: 200, height: 200, top: "30%", right: "10%", animationDelay: "1.5s", animationDuration: "8s" }} />

        {/* Corner shapes */}
        <div className="corner-shape" style={{ top: -80, left: -80 }} />
        <div className="corner-shape" style={{ bottom: -80, right: -80 }} />

        {/* Floating particles */}
        {PARTICLES.map((p, i) => (
          <div
            key={i}
            className="particle"
            style={{
              left: p.left,
              width: p.size,
              height: p.size,
              animationDuration: `${p.dur}s`,
              animationDelay: `${p.delay}s`,
              opacity: 0.6,
            }}
          />
        ))}

        {/* Subtle gold sheen overlay */}
        <div style={{
          position: "absolute", inset: 0,
          background: "repeating-linear-gradient(45deg, transparent, transparent 60px, rgba(201,168,76,0.012) 60px, rgba(201,168,76,0.012) 61px)"
        }} />
      </div>
    </>
  );
}
