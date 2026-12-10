"use client";

import { useRef, type HTMLAttributes, type PointerEvent } from "react";

interface TiltCardProps extends HTMLAttributes<HTMLDivElement> {
  maxTilt?: number;
}

export function TiltCard({
  maxTilt = 3.5,
  className = "",
  children,
  onPointerMove,
  onPointerLeave,
  ...rest
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (el && e.pointerType === "mouse") {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const px = x / rect.width - 0.5;
      const py = y / rect.height - 0.5;

      const rotateY = px * maxTilt * 2;
      const rotateX = -py * maxTilt * 2;

      el.style.setProperty("--spot-x", `${x}px`);
      el.style.setProperty("--spot-y", `${y}px`);
      el.style.setProperty("--spot-opacity", "1");
      el.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(0)`;
    }
    onPointerMove?.(e);
  };

  const handlePointerLeave = (e: PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (el) {
      el.style.setProperty("--spot-opacity", "0");
      el.style.transform =
        "perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0)";
    }
    onPointerLeave?.(e);
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        transition: "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
        willChange: "transform",
      }}
      className={`spotlight-surface spotlight-surface-dark ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}
