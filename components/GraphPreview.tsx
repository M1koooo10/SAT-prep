"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ChartNoAxesCombined, Check, RotateCcw } from "lucide-react";
import "./graph-preview.css";

function CoordinatePlot() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    function draw() {
      if (!canvas || !ctx) return;
      const { width, height } = canvas.getBoundingClientRect();
      // App Router can retain the previous page with its layout hidden.
      if (width < 1 || height < 1) return;
      const ratio = window.devicePixelRatio || 1;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

      const step = Math.min(width / 9, height / 5.7);
      const ox = width / 2 - 1.8 * step;
      const oy = height - 1.15 * step;
      const px = (x: number) => ox + x * step;
      const py = (y: number) => oy - y * step;
      const line = (
        x1: number,
        y1: number,
        x2: number,
        y2: number,
        color: string,
        stroke = 1,
      ) => {
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.strokeStyle = color;
        ctx.lineWidth = stroke;
        ctx.stroke();
      };

      for (let x = -Math.ceil(ox / step); px(x) < width; x++) {
        line(px(x), 0, px(x), height, "#e3e4ed");
      }
      for (let y = -2; py(y) >= 0; y++) {
        line(0, py(y), width, py(y), "#e3e4ed");
      }

      line(0, oy, width - 7, oy, "#9094a8");
      line(ox, height, ox, 6, "#9094a8");
      line(width - 12, oy - 3, width - 7, oy, "#9094a8");
      line(width - 12, oy + 3, width - 7, oy, "#9094a8");
      line(ox - 3, 11, ox, 6, "#9094a8");
      line(ox + 3, 11, ox, 6, "#9094a8");
      ctx.fillStyle = "#545968";
      ctx.font = "12px system-ui, sans-serif";
      ctx.textAlign = "center";
      for (const x of [0, 2, 4])
        ctx.fillText(String(x), px(x) - (x === 0 ? 8 : 0), oy + 14);
      ctx.fillText("x", width - 13, oy + 15);
      ctx.fillText("y", ox + 13, 15);
      const graphY = (screenX: number) => py(1 + ((screenX - ox) / step) * 0.5);
      line(0, graphY(0), width, graphY(width), "#6154d8", 2.5);
      for (const [x, y] of [
        [0, 1],
        [4, 3],
      ]) {
        ctx.beginPath();
        ctx.arc(px(x), py(y), 4.5, 0, Math.PI * 2);
        ctx.fillStyle = "#6657dd";
        ctx.fill();
        ctx.strokeStyle = "#fff";
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = "#493ba3";
        ctx.font = "600 12px system-ui, sans-serif";
        ctx.textAlign = "left";
        ctx.fillText(`(${x}, ${y})`, px(x) + 7, py(y) + 16);
      }
    }
    draw();
    const observer = new ResizeObserver(draw);
    observer.observe(canvas);
    return () => observer.disconnect();
  }, []);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label="A straight line passes through (0, 1) and (4, 3) on a coordinate plane."
    />
  );
}

const choices = ["¼", "½", "2", "4"];

export default function GraphPreview() {
  const id = useId();
  const [choice, setChoice] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const correct = choice === 1;

  return (
    <section className="gp-card" aria-label="Interactive math question preview">
      <div className="gp-head">
        <span className="gp-head-title">
          <ChartNoAxesCombined size={18} aria-hidden="true" /> Practice studio
        </span>
        <span>Question preview</span>
      </div>
      <div className="gp-body">
        <p className="gp-domain">
          Math <span aria-hidden="true">/</span> Algebra
        </p>
        <h2 className="gp-question" id={id}>
          What is the slope of the line shown?
        </h2>
        <div className="gp-plot">
          <CoordinatePlot />
        </div>
        <div role="radiogroup" aria-labelledby={id} className="gp-choices">
          {choices.map((label, index) => (
            <label key={label} className="gp-choice">
              <input
                type="radio"
                name={id}
                checked={choice === index}
                onChange={() => {
                  setChoice(index);
                  setChecked(false);
                }}
              />
              <span className="gp-letter">
                {String.fromCharCode(65 + index)}
              </span>
              <span>{label}</span>
            </label>
          ))}
        </div>
        <div className="gp-bottom">
          <span className="gp-mode">Untimed practice</span>
          {checked && correct ? (
            <button
              type="button"
              onClick={() => {
                setChoice(null);
                setChecked(false);
              }}
            >
              <RotateCcw size={15} /> Try again
            </button>
          ) : (
            <button
              type="button"
              disabled={choice === null || checked}
              onClick={() => setChecked(true)}
            >
              <Check size={16} /> Check answer
            </button>
          )}
        </div>
        <div role="status" className="gp-feedback">
          {checked &&
            (correct
              ? "Correct. The line rises 2 units over a run of 4, so its slope is 2/4 = ½."
              : "Try again. Find the change in y from 1 to 3, then divide by the change in x from 0 to 4.")}
        </div>
      </div>
    </section>
  );
}
