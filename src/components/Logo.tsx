import React from "react";

type LogoProps = {
  variant?: "dark" | "light" | "mono";
  className?: string;
  showWordmark?: boolean;
  /** Compact size for the sticky header */
  size?: "sm" | "md" | "lg";
};

/*
 * Sage lockup, matching the approved logo artwork: the mark is the full
 * height of the lockup, sitting close to "Sage"; the rule and the tracked
 * EDUCATION CONSULTANCY line are exactly as wide as the word "Sage".
 *
 * Mark and "Sage" are the real vector outlines. The descriptor is SVG text
 * in Poppins, stretched with textLength so it always spans the rule.
 * One construction serves the header and the footer; only the height changes.
 */

const MARK_VIEWBOX = "425.0 149.57 119.00 186.43";
const MARK_ASPECT = 0.6383;

/* Lockup geometry (SVG units), measured from the logo artwork. */
const TEXT_X = 588.6; // left edge of rule and descriptor
const TEXT_W = 311.6; // = width of "Sage" plus its side bearings
const FULL_VIEWBOX = "426 143 477 190";
const FULL_ASPECT = 477 / 190;

function useColours(variant: LogoProps["variant"]) {
  const onDark = variant === "dark" || variant === "light";
  return {
    bars: onDark ? "#F6F4EF" : "#2F4A3C",
    word: onDark ? "#F6F4EF" : "#1F2422",
    rule: variant === "dark" ? "#C6D8CC" : onDark ? "#F6F4EF" : "#2F4A3C",
    desc:
      variant === "dark"
        ? "#C6D8CC"
        : variant === "light"
          ? "#F6F4EF"
          : "#5C8570",
    dot: "#C6913E",
  };
}

function Mark({ fill, dot, transform = "translate(425.0,149.57) scale(1.98333)" }: { fill: string; dot: string; transform?: string }) {
  return (
    <g transform={transform}>
      <g fill={fill}>
        <rect x="0" y="64" width="15" height="30" rx="7.5" />
        <rect x="22.5" y="44" width="15" height="50" rx="7.5" />
        <rect x="45" y="24" width="15" height="70" rx="7.5" />
      </g>
      <circle cx="52.5" cy="8.25" r="8.25" fill={dot} />
    </g>
  );
}

function Word({ fill }: { fill: string }) {
  return (
    <g
      fill={fill}
      transform="translate(587.2,248) scale(1.200165)"
    ><path transform="translate(0.00,0) scale(0.119553,-0.119553)" d="M448.00 488.00Q445.00 536.00 425.00 579.00Q405.00 622.00 367.00 649.00Q329.00 676.00 270.00 676.00Q208.00 676.00 175.00 641.00Q142.00 606.00 142.00 559.00Q142.00 517.00 166.00 488.50Q190.00 460.00 228.50 438.50Q267.00 417.00 310.00 397.00Q348.00 380.00 386.00 360.50Q424.00 341.00 455.00 316.00Q486.00 291.00 504.50 256.50Q523.00 222.00 523.00 174.00Q523.00 119.00 495.50 76.00Q468.00 33.00 416.00 8.50Q364.00 -16.00 289.00 -16.00Q244.00 -16.00 196.00 -3.00Q148.00 10.00 111.00 35.00L116.00 -8.00H64.00L58.00 205.00H97.00Q102.00 117.00 158.00 71.50Q214.00 26.00 293.00 26.00Q332.00 26.00 365.00 40.50Q398.00 55.00 417.50 83.00Q437.00 111.00 437.00 151.00Q437.00 196.00 413.00 226.00Q389.00 256.00 351.00 278.00Q313.00 300.00 270.00 320.00Q232.00 337.00 195.00 356.00Q158.00 375.00 127.50 399.50Q97.00 424.00 78.50 458.00Q60.00 492.00 60.00 540.00Q60.00 566.00 69.00 596.00Q78.00 626.00 100.50 653.50Q123.00 681.00 162.50 698.50Q202.00 716.00 263.00 716.00Q301.00 716.00 348.50 705.50Q396.00 695.00 437.00 665.00L433.00 708.00H484.00V488.00Z"/><path transform="translate(67.79,0) scale(0.119553,-0.119553)" d="M348.00 0.00Q345.00 17.00 344.00 30.00Q343.00 43.00 341.00 57.00Q307.00 23.00 267.50 3.50Q228.00 -16.00 184.00 -16.00Q108.00 -16.00 71.00 18.50Q34.00 53.00 34.00 103.00Q34.00 149.00 62.50 182.50Q91.00 216.00 136.50 237.50Q182.00 259.00 235.50 269.50Q289.00 280.00 339.00 279.00V341.00Q339.00 376.00 333.00 407.00Q327.00 438.00 307.00 458.00Q287.00 478.00 243.00 479.00Q214.00 480.00 183.50 468.00Q153.00 456.00 139.00 427.00Q147.00 419.00 149.50 408.50Q152.00 398.00 152.00 389.00Q152.00 377.00 142.00 361.50Q132.00 346.00 107.00 347.00Q86.00 347.00 75.00 361.50Q64.00 376.00 64.00 396.00Q64.00 430.00 89.50 457.00Q115.00 484.00 160.00 500.00Q205.00 516.00 262.00 516.00Q346.00 516.00 386.00 471.50Q426.00 427.00 425.00 331.00Q425.00 294.00 425.00 256.50Q425.00 219.00 424.50 181.50Q424.00 144.00 424.00 106.00Q424.00 90.00 423.00 74.00Q422.00 58.00 420.00 38.00Q438.00 39.00 455.50 40.00Q473.00 41.00 491.00 42.00V0.00ZM339.00 245.00Q305.00 244.00 267.50 236.50Q230.00 229.00 198.50 214.00Q167.00 199.00 147.50 174.50Q128.00 150.00 129.00 115.00Q131.00 78.00 153.50 59.50Q176.00 41.00 207.00 41.00Q248.00 41.00 278.50 56.50Q309.00 72.00 339.00 100.00Q338.00 111.00 338.00 124.00Q338.00 137.00 338.00 151.00Q338.00 156.00 338.50 183.00Q339.00 210.00 339.00 245.00Z"/><path transform="translate(129.48,0) scale(0.119553,-0.119553)" d="M285.00 -271.00Q195.00 -271.00 140.00 -251.00Q85.00 -231.00 60.00 -200.00Q35.00 -169.00 35.00 -136.00Q35.00 -105.00 49.50 -81.50Q64.00 -58.00 85.50 -41.00Q107.00 -24.00 127.00 -16.00Q95.00 -5.00 76.50 13.50Q58.00 32.00 58.00 63.00Q58.00 98.00 86.00 128.50Q114.00 159.00 158.00 166.00Q112.00 188.00 84.50 227.00Q57.00 266.00 57.00 318.00Q57.00 378.00 88.00 422.50Q119.00 467.00 167.50 491.50Q216.00 516.00 268.00 516.00Q301.00 516.00 334.00 506.50Q367.00 497.00 395.00 479.00Q405.00 507.00 423.50 529.00Q442.00 551.00 466.00 563.50Q490.00 576.00 516.00 576.00Q542.00 576.00 555.50 562.50Q569.00 549.00 569.00 526.00Q569.00 519.00 565.00 509.00Q561.00 499.00 551.50 492.00Q542.00 485.00 526.00 485.00Q509.00 485.00 498.00 495.00Q487.00 505.00 484.00 520.00Q459.00 516.00 445.00 496.50Q431.00 477.00 426.00 454.00Q450.00 432.00 464.50 401.00Q479.00 370.00 479.00 335.00Q479.00 279.00 449.50 235.00Q420.00 191.00 372.00 166.50Q324.00 142.00 268.00 142.00Q249.00 142.00 235.00 144.50Q221.00 147.00 201.00 147.00Q164.00 147.00 141.00 129.00Q118.00 111.00 125.00 86.00Q133.00 62.00 174.00 55.50Q215.00 49.00 284.00 46.00Q361.00 43.00 416.00 28.00Q471.00 13.00 500.50 -18.50Q530.00 -50.00 530.00 -104.00Q530.00 -144.00 508.50 -175.50Q487.00 -207.00 451.50 -228.00Q416.00 -249.00 372.50 -260.00Q329.00 -271.00 285.00 -271.00ZM284.00 -232.00Q370.00 -232.00 418.00 -200.00Q466.00 -168.00 466.00 -125.00Q466.00 -88.00 441.00 -68.50Q416.00 -49.00 373.00 -41.50Q330.00 -34.00 274.00 -33.00Q247.00 -32.00 221.00 -30.50Q195.00 -29.00 171.00 -25.00Q144.00 -43.00 129.00 -69.00Q114.00 -95.00 114.00 -124.00Q114.00 -173.00 160.50 -202.50Q207.00 -232.00 284.00 -232.00ZM271.00 178.00Q308.00 178.00 332.50 196.00Q357.00 214.00 369.50 245.00Q382.00 276.00 382.00 315.00Q382.00 359.00 369.00 397.00Q356.00 435.00 330.50 458.00Q305.00 481.00 266.00 481.00Q212.00 481.00 182.50 440.50Q153.00 400.00 153.00 340.00Q153.00 292.00 167.00 255.50Q181.00 219.00 207.50 198.50Q234.00 178.00 271.00 178.00Z"/><path transform="translate(195.59,0) scale(0.119553,-0.119553)" d="M286.00 -16.00Q217.00 -16.00 161.50 16.50Q106.00 49.00 74.00 108.50Q42.00 168.00 42.00 249.00Q42.00 319.00 73.50 380.00Q105.00 441.00 162.00 478.50Q219.00 516.00 294.00 516.00Q336.00 516.00 372.50 502.50Q409.00 489.00 437.00 461.50Q465.00 434.00 481.00 392.50Q497.00 351.00 497.00 295.00L145.00 289.00Q145.00 213.00 161.50 155.50Q178.00 98.00 215.00 66.50Q252.00 35.00 310.00 35.00Q341.00 35.00 373.50 46.00Q406.00 57.00 434.00 76.00Q462.00 95.00 479.00 118.00L503.00 98.00Q476.00 56.00 438.00 31.00Q400.00 6.00 360.00 -5.00Q320.00 -16.00 286.00 -16.00ZM148.00 331.00H403.00Q403.00 367.00 392.50 400.50Q382.00 434.00 358.00 455.50Q334.00 477.00 295.00 477.00Q237.00 477.00 198.50 442.50Q160.00 408.00 148.00 331.00Z"/></g>
  );
}

export function Logo({
  variant = "mono",
  className = "",
  showWordmark = true,
  size = "sm",
}: LogoProps) {
  const c = useColours(variant);

  /* Mark on its own — no wordmark, no descriptor. */
  if (!showWordmark) {
    const h = size === "sm" ? 34 : 44;
    return (
      <svg
        viewBox={MARK_VIEWBOX}
        height={h}
        width={Math.round(h * MARK_ASPECT)}
        className={`shrink-0 ${className}`}
        role="img"
        aria-label="Sage Education Consultancy"
        focusable="false"
      >
        <Mark fill={c.bars} dot={c.dot} />
      </svg>
    );
  }

  /* Full lockup: header (sm) and footer (md) differ only in height. */
  const h = size === "sm" ? 60 : size === "lg" ? 88 : 64;
  return (
    <svg
      viewBox={FULL_VIEWBOX}
      height={h}
      width={Math.round(h * FULL_ASPECT)}
      className={`shrink-0 ${className}`}
      role="img"
      aria-label="Sage Education Consultancy"
      focusable="false"
    >
      {/* Mark spans the full lockup height: dot top to descriptor baseline. */}
      <Mark fill={c.bars} dot={c.dot} transform="translate(428.5,147.3) scale(1.949)" />
      <Word fill={c.word} />
      {/* Rule: always a crisp 1px line, whatever size the logo renders at. */}
      <line
        x1={TEXT_X}
        x2={TEXT_X + TEXT_W}
        y1={300.3}
        y2={300.3}
        stroke={c.rule}
        strokeWidth={1}
        vectorEffect="non-scaling-stroke"
      />
      <text
        x={TEXT_X}
        y={326.8}
        fill={c.desc}
        fontSize={15.7}
        fontWeight={500}
        textLength={TEXT_W}
        lengthAdjust="spacing"
        style={{ fontFamily: "var(--font-poppins), Poppins, sans-serif" }}
      >
        EDUCATION CONSULTANCY
      </text>
    </svg>
  );
}
