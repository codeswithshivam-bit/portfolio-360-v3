import React, { useEffect, useState } from "react";

export const AmbientPolish: React.FC = () => {
  const [pos, setPos] = useState({ x: -500, y: -500 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <div
      className="ambient-cursor-glow print:hidden"
      aria-hidden="true"
      style={{
        transform: `translate3d(${pos.x - 190}px, ${pos.y - 190}px, 0)`,
      }}
    />
  );
};
