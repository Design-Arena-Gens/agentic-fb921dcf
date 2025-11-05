"use client";

import React, { useEffect, useRef } from "react";

function AnimatedBackgroundCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationRef = useRef<number | null>(null);
  const particlesRef = useRef<Array<{ x: number; y: number; r: number; vx: number; vy: number; h: number }>>([]);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;

    function resize() {
      const dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = window.innerWidth + "px";
      canvas.style.height = window.innerHeight + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function initParticles() {
      const count = Math.min(90, Math.floor((window.innerWidth * window.innerHeight) / 15000));
      particlesRef.current = Array.from({ length: count }).map(() => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: 1.5 + Math.random() * 3.5,
        vx: (-0.5 + Math.random()) * 0.35,
        vy: (-0.5 + Math.random()) * 0.35,
        h: Math.random() * 360,
      }));
    }

    function step() {
      const particles = particlesRef.current;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // soft vignette
      const grad = ctx.createRadialGradient(canvas.width / 2, canvas.height / 2, 0, canvas.width / 2, canvas.height / 2, Math.max(canvas.width, canvas.height) / 1.2);
      grad.addColorStop(0, "rgba(10, 15, 29, 0)");
      grad.addColorStop(1, "rgba(10, 15, 29, 0.75)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.h = (p.h + 0.1) % 360;

        if (p.x < -50) p.x = window.innerWidth + 50;
        if (p.x > window.innerWidth + 50) p.x = -50;
        if (p.y < -50) p.y = window.innerHeight + 50;
        if (p.y > window.innerHeight + 50) p.y = -50;

        const c = `hsla(${p.h}, 85%, 65%, 0.6)`;
        ctx.beginPath();
        ctx.fillStyle = c;
        ctx.shadowColor = c;
        ctx.shadowBlur = 16;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }
      animationRef.current = requestAnimationFrame(step);
    }

    resize();
    initParticles();
    animationRef.current = requestAnimationFrame(step);
    window.addEventListener("resize", () => { resize(); initParticles(); });

    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, []);

  return <canvas ref={canvasRef} style={{ position: "absolute", inset: 0, zIndex: 0 }} aria-hidden />;
}

export default function UnderConstruction({ variant = "404" as "404" | "home" }) {
  const is404 = variant === "404";
  return (
    <main style={{ position: "relative", minHeight: "100vh" }}>
      <AnimatedBackgroundCanvas />

      {/* Decorative blobs */}
      <div aria-hidden className="glow" style={{ position: "absolute", inset: 0, zIndex: 1, pointerEvents: "none" }}>
        <svg width="100%" height="100%" viewBox="0 0 1200 800" preserveAspectRatio="none" style={{ opacity: 0.32 }}>
          <defs>
            <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#818cf8" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.35" />
            </linearGradient>
          </defs>
          <g>
            <circle cx="200" cy="160" r="120" fill="url(#g1)">
              <animate attributeName="cx" values="200;230;200" dur="12s" repeatCount="indefinite" />
              <animate attributeName="cy" values="160;190;160" dur="9s" repeatCount="indefinite" />
            </circle>
            <circle cx="1000" cy="620" r="160" fill="url(#g1)">
              <animate attributeName="cx" values="1000;980;1000" dur="14s" repeatCount="indefinite" />
              <animate attributeName="cy" values="620;590;620" dur="10s" repeatCount="indefinite" />
            </circle>
            <circle cx="640" cy="260" r="90" fill="url(#g1)">
              <animate attributeName="cx" values="640;660;640" dur="11s" repeatCount="indefinite" />
              <animate attributeName="cy" values="260;240;260" dur="8s" repeatCount="indefinite" />
            </circle>
          </g>
        </svg>
      </div>

      <section style={{ position: "relative", zIndex: 2, display: "grid", placeItems: "center", minHeight: "100vh", padding: "32px" }}>
        <div className="glass" style={{ width: "100%", maxWidth: 900, padding: 32 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
            <span className="badge">
              <span style={{ width: 8, height: 8, borderRadius: 999, background: "#22c55e", boxShadow: "0 0 12px #22c55e" }} />
              ?????? ??? ???????
            </span>
            <span className="badge" style={{ opacity: 0.8 }}>???? ?????? ??????</span>
          </div>

          <div style={{ textAlign: "center", padding: "24px 12px 12px" }}>
            {is404 && (
              <div className="float" style={{ fontSize: 140, fontWeight: 800, letterSpacing: -4, lineHeight: 1, marginBottom: 8 }}>
                <span className="gradient-text">404</span>
              </div>
            )}
            <h1 className="gradient-text" style={{ fontSize: 36, fontWeight: 800, margin: 0 }}>???? ?????? ?????????</h1>
            <p style={{ marginTop: 12, marginBottom: 0, color: "#c7d2fe", fontSize: 18 }}>
              ?????? ??? ??????? ??????. ?????? ?????? ??????. ????? ??? ??? ???????.
            </p>
          </div>

          <div style={{ display: "flex", justifyContent: "center", gap: 12, marginTop: 24, flexWrap: "wrap" }}>
            <a className="btn" href="https://t.me/MohamedDzLa" target="_blank" rel="noopener noreferrer" aria-label="?????? ????">
              <span className="icon" aria-hidden>
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9.5 13.2l-.2 4.1c.3 0 .4-.1.6-.3l1.5-1.5 3.1 2.3c.6.3 1 .1 1.2-.6l2.1-9.9c.2-.9-.3-1.3-1-.9L5.3 9.8c-.8.3-.8.8-.1 1l3.5 1.1 8.2-5.2c.4-.2.7-.1.4.2l-7.8 6.3z" fill="#22d3ee"/>
                </svg>
              </span>
              ?????? ????
            </a>
            <a className="btn" href="https://t.me/RabieSuse" target="_blank" rel="noopener noreferrer" aria-label="?????? ????">
              <span className="icon" aria-hidden>
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9.5 13.2l-.2 4.1c.3 0 .4-.1.6-.3l1.5-1.5 3.1 2.3c.6.3 1 .1 1.2-.6l2.1-9.9c.2-.9-.3-1.3-1-.9L5.3 9.8c-.8.3-.8.8-.1 1l3.5 1.1 8.2-5.2c.4-.2.7-.1.4.2l-7.8 6.3z" fill="#60a5fa"/>
                </svg>
              </span>
              ?????? ????
            </a>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0,1fr))", gap: 12, marginTop: 28 }}>
            <div className="glass" style={{ padding: 16, textAlign: "center" }}>
              <div className="gradient-text" style={{ fontWeight: 700 }}>????</div>
              <div style={{ fontSize: 12, opacity: 0.8 }}>???? ?????? ?????? ????</div>
            </div>
            <div className="glass" style={{ padding: 16, textAlign: "center" }}>
              <div className="gradient-text" style={{ fontWeight: 700 }}>????</div>
              <div style={{ fontSize: 12, opacity: 0.8 }}>????? ???? ????????</div>
            </div>
            <div className="glass" style={{ padding: 16, textAlign: "center" }}>
              <div className="gradient-text" style={{ fontWeight: 700 }}>????</div>
              <div style={{ fontSize: 12, opacity: 0.8 }}>???? ??????? ???????</div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
