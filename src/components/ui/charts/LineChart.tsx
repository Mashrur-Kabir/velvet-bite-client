"use client";
import React, { useState } from "react";

type Point = { x: string; y: number };

export default function LineChart({
  data = [],
  ariaLabel = "Line chart",
}: {
  data?: Point[];
  ariaLabel?: string;
}) {
  const [tooltip, setTooltip] = useState<{ visible: boolean; text: string }>({
    visible: false,
    text: "",
  });

  return (
    <div className="chart-line">
      <svg role="img" aria-label={ariaLabel} width="400" height="120">
        {data.map((pt, i) => (
          <circle
            key={i}
            data-testid={`chart-point-${i}`}
            cx={20 + i * 60}
            cy={100 - Math.min(pt.y, 100)}
            r={6}
            tabIndex={0}
            onFocus={() => setTooltip({ visible: true, text: String(pt.y) })}
            onBlur={() => setTooltip({ visible: false, text: "" })}
          />
        ))}
      </svg>

      {tooltip.visible && (
        <div role="tooltip" className="chart-tooltip">
          {tooltip.text}
        </div>
      )}
    </div>
  );
}
