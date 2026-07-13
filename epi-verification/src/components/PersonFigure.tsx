type Tone = "hero" | "scan" | "mini";

export function PersonFigure({
  tone,
  detectedZones = [],
  className = "",
}: {
  tone: Tone;
  detectedZones?: string[];
  className?: string;
}) {
  const isScan = tone === "scan";
  const lineColor = isScan ? "#e2e8f0" : "#ffffff";
  const helmetFill = isScan ? "none" : "#3b82f6";
  const vestFill = isScan ? "none" : "#2563eb";
  const strapColor = isScan ? "#f8fafc" : "#fbbf24";
  const glowColor = "#34d399";

  const zone = (id: string) => detectedZones.includes(id);

  return (
    <svg
      viewBox="0 0 200 260"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* head + helmet */}
      <g>
        {isScan && zone("capacete") && (
          <ellipse
            cx="100"
            cy="46"
            rx="34"
            ry="30"
            fill={glowColor}
            opacity="0.22"
          />
        )}
        <circle
          cx="100"
          cy="52"
          r="20"
          fill={isScan ? "none" : "#bfdbfe"}
          stroke={lineColor}
          strokeWidth="2.5"
        />
        <path
          d="M78 46a22 22 0 0144 0v3H78v-3z"
          fill={helmetFill}
          stroke={isScan && zone("capacete") ? glowColor : lineColor}
          strokeWidth="2.5"
        />
        <path
          d="M75 49h50"
          stroke={isScan && zone("capacete") ? glowColor : lineColor}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {isScan && zone("oculos") && (
          <ellipse cx="100" cy="54" rx="14" ry="6" fill={glowColor} opacity="0.3" />
        )}
        <path
          d="M89 55h9M102 55h9"
          stroke={isScan && zone("oculos") ? glowColor : lineColor}
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>

      {/* torso / vest */}
      {isScan && zone("colete") && (
        <rect
          x="62"
          y="78"
          width="76"
          height="86"
          rx="18"
          fill={glowColor}
          opacity="0.18"
        />
      )}
      <path
        d="M72 88 L100 100 L128 88 L140 104 L128 116 L128 168 L72 168 L72 116 L60 104 Z"
        fill={vestFill}
        stroke={isScan && zone("colete") ? glowColor : lineColor}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M84 100v66M116 100v66"
        stroke={strapColor}
        strokeWidth="3"
        strokeLinecap="round"
      />
      {isScan && zone("colete") && (
        <circle cx="100" cy="128" r="14" fill="#065f46" opacity="0.85" />
      )}
      {isScan && zone("colete") && (
        <path
          d="M93 128l5 5 9-10"
          stroke="#ffffff"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}

      {/* arms */}
      <path
        d="M60 104 L40 132 L44 156"
        stroke={lineColor}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M140 104 L160 132 L156 156"
        stroke={lineColor}
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* gloves */}
      {isScan && zone("luvas") && (
        <>
          <circle cx="42" cy="160" r="16" fill={glowColor} opacity="0.22" />
          <circle cx="158" cy="160" r="16" fill={glowColor} opacity="0.22" />
        </>
      )}
      <circle
        cx="42"
        cy="158"
        r="10"
        fill={isScan ? "none" : "#fbbf24"}
        stroke={isScan && zone("luvas") ? glowColor : lineColor}
        strokeWidth="2.5"
      />
      <circle
        cx="158"
        cy="158"
        r="10"
        fill={isScan ? "none" : "#fbbf24"}
        stroke={isScan && zone("luvas") ? glowColor : lineColor}
        strokeWidth="2.5"
      />

      {/* protetor auricular */}
      {isScan && zone("protetor-auricular") && (
        <>
          <ellipse cx="75" cy="52" rx="7" ry="9" fill={glowColor} opacity="0.3" />
          <ellipse cx="125" cy="52" rx="7" ry="9" fill={glowColor} opacity="0.3" />
        </>
      )}

      {/* mascara */}
      {isScan && zone("mascara") && (
        <ellipse cx="100" cy="66" rx="12" ry="7" fill={glowColor} opacity="0.3" />
      )}

      {/* legs */}
      <path
        d="M78 168 L72 210 L74 236"
        stroke={lineColor}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M122 168 L128 210 L126 236"
        stroke={lineColor}
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* boots */}
      {isScan && zone("botas") && (
        <>
          <ellipse cx="74" cy="240" rx="16" ry="12" fill={glowColor} opacity="0.22" />
          <ellipse cx="126" cy="240" rx="16" ry="12" fill={glowColor} opacity="0.22" />
        </>
      )}
      <path
        d="M62 236h24a4 4 0 014 4v4H60v-5a3 3 0 012-3z"
        fill={isScan ? "none" : "#1f2937"}
        stroke={isScan && zone("botas") ? glowColor : lineColor}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M114 236h24a4 4 0 014 4v4h-30v-5a3 3 0 012-3z"
        fill={isScan ? "none" : "#1f2937"}
        stroke={isScan && zone("botas") ? glowColor : lineColor}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}
