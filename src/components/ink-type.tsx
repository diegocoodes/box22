import { MotionText } from "./motion-text";

/** Shared, static print effects. Only the decorative duplicate is dispersed. */
export function InkFilters() {
  return (
    <svg width="0" height="0" className="ink-filter-defs" aria-hidden="true" focusable="false">
      <defs>
        <filter id="box22-ink-dust" x="-25%" y="-50%" width="150%" height="200%" colorInterpolationFilters="sRGB">
          <feGaussianBlur in="SourceAlpha" stdDeviation="7" result="density" />
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" seed="22" result="noise" />
          <feColorMatrix in="noise" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1 0 0 0 0" result="particles" />
          <feComposite in="density" in2="particles" operator="arithmetic" k1="4.5" k2="0" k3="0" k4="-0.23" />
          <feComponentTransfer>
            <feFuncA type="discrete" tableValues="0 0 0.2 0.65 1" />
          </feComponentTransfer>
        </filter>
        <filter id="box22-ink-edge" x="-5%" y="-10%" width="110%" height="120%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="2" seed="12" result="edge" />
          <feDisplacementMap in="SourceGraphic" in2="edge" scale="1.4" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
    </svg>
  );
}

export function InkText({ children }: { children: string }) {
  return (
    <span className="ink-text">
      <span className="ink-text-dust" aria-hidden="true"><MotionText>{children}</MotionText></span>
      <span className="ink-text-core"><MotionText>{children}</MotionText></span>
    </span>
  );
}
