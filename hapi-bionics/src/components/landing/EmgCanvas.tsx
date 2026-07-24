import { useEffect, useRef } from "react";

export function EmgCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let W = 0;
    let H = 0;
    let animId = 0;
    const POINTS = 200;
    const data = Array(POINTS).fill(0);
    let t = 0;
    let tensActive = false;
    let tensTimer = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * devicePixelRatio;
      canvas.height = rect.height * devicePixelRatio;
      W = canvas.width;
      H = canvas.height;
      ctx.scale(devicePixelRatio, devicePixelRatio);
    };

    const nextSample = () => {
      t += 0.08;
      let v = (Math.random() - 0.5) * 0.12;
      v += Math.sin(t * 1.3) * 0.08 + Math.sin(t * 3.1) * 0.04;

      const cycle = (t % 31.4) / 31.4;
      if (cycle > 0.55 && cycle < 0.75) {
        const intensity = Math.sin(((cycle - 0.55) / 0.2) * Math.PI);
        v += intensity * 0.55 + (Math.random() - 0.5) * 0.15;
        if (cycle > 0.68 && !tensActive) {
          tensActive = true;
          tensTimer = 0;
        }
      }

      if (tensActive) {
        tensTimer++;
        if (tensTimer > 18) {
          tensActive = false;
        }
      }
      return Math.max(-1, Math.min(1, v));
    };

    const draw = () => {
      const rw = canvas.width / devicePixelRatio;
      const rh = canvas.height / devicePixelRatio;

      ctx.clearRect(0, 0, rw, rh);

      ctx.strokeStyle = "rgba(0,194,255,0.05)";
      ctx.lineWidth = 1;
      [0.25, 0.5, 0.75].forEach((f) => {
        ctx.beginPath();
        ctx.moveTo(0, rh * f);
        ctx.lineTo(rw, rh * f);
        ctx.stroke();
      });

      data.shift();
      data.push(nextSample());

      const mid = rh / 2;
      const step = rw / (POINTS - 1);

      const grad = ctx.createLinearGradient(0, 0, 0, rh);
      grad.addColorStop(0, "rgba(0,194,255,0.12)");
      grad.addColorStop(1, "rgba(0,194,255,0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(0, mid);
      data.forEach((v, i) => ctx.lineTo(i * step, mid - v * mid * 0.75));
      ctx.lineTo((POINTS - 1) * step, mid);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = tensActive ? "rgba(34,211,160,0.9)" : "rgba(0,194,255,0.85)";
      ctx.lineWidth = 1.5;
      ctx.lineJoin = "round";
      ctx.beginPath();
      data.forEach((v, i) => {
        const x = i * step;
        const y = mid - v * mid * 0.75;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();

      if (tensActive) {
        ctx.fillStyle = "rgba(34,211,160,0.15)";
        ctx.fillRect(rw - 90, 6, 82, 18);
        ctx.fillStyle = "#22D3A0";
        ctx.font = "500 9px JetBrains Mono, monospace";
        ctx.fillText("TENS TRIGGERED", rw - 84, 18);
      }

      animId = requestAnimationFrame(draw);
    };

    const onResize = () => {
      cancelAnimationFrame(animId);
      resize();
      draw();
    };

    window.addEventListener("resize", onResize);
    resize();
    draw();

    return () => {
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <div className="mt-12 w-full max-w-[720px]">
      <div className="mb-1.5 flex justify-between px-1 font-mono text-[10px]">
        <span className="text-hapi-dim">EMG · 8ch · 1kHz</span>
        <span className="text-hapi-success">● CLOSED LOOP ACTIVE</span>
      </div>
      <canvas
        ref={canvasRef}
        className="h-20 w-full rounded-lg border border-border bg-hapi-card/80"
      />
    </div>
  );
}
