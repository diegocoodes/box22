/** Words wrap naturally; the decorative letters can animate independently. */
export function MotionText({ children }: { children: string }) {
  return (
    <span className="motion-text">
      <span className="sr-only">{children}</span>
      <span className="motion-text-visual" aria-hidden="true">
        {children.split(/(\s+)/).map((word, index) => /^\s+$/.test(word) ? word : (
          <span className="motion-word" key={index}>
            {Array.from(word).map((letter, offset) => (
              <span key={offset} className="motion-letter">{letter}</span>
            ))}
          </span>
        ))}
      </span>
    </span>
  );
}
