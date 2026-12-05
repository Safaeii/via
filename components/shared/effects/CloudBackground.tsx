
"use client";

import { useEffect, useRef } from "react";

export default function CloudBackground() {
  const vantaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let effect: { destroy: () => void } | undefined;
    let mounted = true;

    async function initVanta() {
      try {
        const THREE = await import("three");
        const CLOUDS = (
          await import("vanta/dist/vanta.clouds.min")
        ).default;

        if (!mounted || !vantaRef.current) return;

        effect = CLOUDS({
          el: vantaRef.current,
          THREE,

          mouseControls: true,
          touchControls: true,
          gyroControls: false,

          minHeight: 200,
          minWidth: 200,

          // رنگ‌بندی لوکس Via
          backgroundColor: 0x263a53,
          skyColor: 0x526984,
          cloudColor: 0xd8bd83,
          cloudShadowColor: 0x344b67,
          sunColor: 0xe5d1a5,
          sunGlareColor: 0xd8bd83,
          sunlightColor: 0xf4efe5,

          // حرکت آرام ابرها
          speed: 0.3,
        });
      } catch (error) {
        console.error("Cloud background error:", error);
      }
    }

    initVanta();

    return () => {
      mounted = false;
      effect?.destroy();
    };
  }, []);

  return (
    <div
      ref={vantaRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0"
    />
  );
}
