"use client";
import React, { useState } from "react";

type Slice = { label: string; value: number };

export default function PieChart({
  data = [],
  ariaLabel = "Pie chart",
}: {
  data?: Slice[];
  ariaLabel?: string;
}) {
  const [tooltip, setTooltip] = useState<{ visible: boolean; text: string }>({
    visible: false,
    text: "",
  });

  const total = data.reduce((s, d) => s + d.value, 0) || 1;

  return (
    <div className="chart-pie">
      <svg role="img" aria-label={ariaLabel} width="200" height="120">
        {data.map((s, i) => (
          <circle
            key={i}
            data-testid={`chart-slice-${i}`}
            cx={50 + i * 40}
            cy={60}
            r={20 + (s.value / total) * 10}
            tabIndex={0}
            onFocus={() => setTooltip({ visible: true, text: String(s.value) })}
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
