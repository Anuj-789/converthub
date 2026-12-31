import { useState } from "react";
import { LOGO_GIF } from "../data/config.js";

export default function Logo({ size = 48 }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="flex items-center gap-3">
      {failed ? (
        <svg width={size} height={size} viewBox="0 0 48 48" role="img" aria-label="ConvertHub logo">
          <circle cx="24" cy="24" r="24" fill="#5D1C6A" />
          <g fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 20a11 11 0 0 1 19-4" /><path d="M34 11v6h-6" />
            <path d="M34 28a11 11 0 0 1-19 4" /><path d="M14 37v-6h6" />
          </g>
          <circle cx="24" cy="24" r="3" fill="#F2B134" />
        </svg>
      ) : (
        <img
          src={LOGO_GIF}
          alt="ConvertHub logo"
          onError={() => setFailed(true)}
          style={{ width: size, height: size }}
          className="shrink-0 rounded-full border-2 border-plum-200 bg-white object-cover"
        />
      )}
      <div className="leading-tight">
        <p className="text-xl font-bold text-plum-600">ConvertHub</p>
        <p className="text-[11px] text-muted">developed by: 360</p>
      </div>
    </div>
  );
}
