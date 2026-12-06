import { Fragment } from 'react';

function prettifyMath(expr: string): string {
  return expr
    .replace(/\\sqrt\{([^}]+)\}/g, '√($1)')
    .replace(/\\log_2/g, 'log₂')
    .replace(/\\log/g, 'log')
    .replace(/\\times/g, '×')
    .replace(/\\le/g, '≤')
    .replace(/\\ge/g, '≥')
    .replace(/\\neq/g, '≠')
    .replace(/\\infty/g, '∞')
    .replace(/\\theta/gi, 'Θ')
    .replace(/\\omega/gi, 'Ω')
    .replace(/\\phi/gi, 'φ')
    .replace(/\\oplus/g, '⊕')
    .replace(/\^2/g, '²')
    .replace(/\^3/g, '³')
    .replace(/\^n/g, 'ⁿ')
    .replace(/\\cdot/g, '·');
}

interface RichInlineTextProps {
  text: string;
}

/**
 * Safely renders inline `code` spans and $math$ notation using pure React nodes
 * without raw HTML injection.
 */
export function RichInlineText({ text }: RichInlineTextProps) {
  if (!text) return null;
  const parts = text.split(/(`[^`]+`|\$[^$]+\$)/g);

  return (
    <>
      {parts.map((part, idx) => {
        if (part.startsWith('`') && part.endsWith('`') && part.length >= 2) {
          return (
            <code
              key={idx}
              className="px-1.5 py-0.5 mx-0.5 rounded bg-[#EBF0EC] dark:bg-[#17231E] border border-[#D4DFD6] dark:border-[#24362F] font-mono text-[0.86em] text-[#0E3A24] dark:text-emerald-200"
            >
              {part.slice(1, -1)}
            </code>
          );
        }
        if (part.startsWith('$') && part.endsWith('$') && part.length >= 2) {
          return (
            <span
              key={idx}
              className="font-mono text-[0.92em] font-medium text-[#0E3A24] dark:text-emerald-300"
            >
              {prettifyMath(part.slice(1, -1))}
            </span>
          );
        }
        return <Fragment key={idx}>{part}</Fragment>;
      })}
    </>
  );
}
