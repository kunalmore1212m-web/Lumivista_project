import { useState } from "react";

function Animated3DCard({ children, className = "" }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0, shineX: 50, shineY: 50 });

  function handlePointerMove(event) {
    if (event.pointerType === "touch") return;

    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;

    setTilt({
      x: (0.5 - y) * 5,
      y: (x - 0.5) * 5,
      shineX: x * 100,
      shineY: y * 100,
    });
  }

  function resetTilt() {
    setTilt({ x: 0, y: 0, shineX: 50, shineY: 50 });
  }

  return (
    <div
      className={`animated-3d-card ${className}`.trim()}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      style={{
        "--tilt-x": `${tilt.x}deg`,
        "--tilt-y": `${tilt.y}deg`,
        "--shine-x": `${tilt.shineX}%`,
        "--shine-y": `${tilt.shineY}%`,
      }}
    >
      {children}
    </div>
  );
}

export default Animated3DCard;
