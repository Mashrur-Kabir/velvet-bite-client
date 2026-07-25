"use client";
import React, { useState } from "react";

type Bar = { label: string; value: number };

export default function BarChart({
  data = [],
  ariaLabel = "Bar chart",
}: {
  data?: Bar[];
  ariaLabel?: string;
}) {
  const [tooltip, setTooltip] = useState<{ visible: boolean; text: string }>({
    visible: false,
    text: "",
  });

  return (
    <div className="chart-bar">
      <svg role="img" aria-label={ariaLabel} width="400" height="120">
        {data.map((b, i) => (
          <rect
            key={i}
            data-testid={`chart-bar-${i}`}
            x={20 + i * 80}
            y={120 - Math.min(b.value, 100)}
            width={40}
            height={Math.min(b.value, 100)}
            tabIndex={0}
            onFocus={() => setTooltip({ visible: true, text: String(b.value) })}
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
