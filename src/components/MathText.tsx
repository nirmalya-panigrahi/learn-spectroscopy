import katex from 'katex';
import { useMemo } from 'react';
import { parseMathSegments } from '@/src/utils/mathFormat';

interface MathTextProps {
  text: string;
  className?: string;
}

interface MathBlockProps {
  latex: string;
  className?: string;
}

function renderLatex(latex: string, displayMode: boolean): string {
  try {
    return katex.renderToString(latex, {
      displayMode,
      throwOnError: false,
      strict: 'ignore',
      trust: false,
    });
  } catch {
    return latex;
  }
}

export function MathInline({ latex, className = '' }: MathBlockProps) {
  const html = useMemo(() => renderLatex(latex, false), [latex]);
  return (
    <span
      className={className}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

export function MathBlock({ latex, className = '' }: MathBlockProps) {
  const html = useMemo(() => renderLatex(latex, true), [latex]);
  return (
    <div
      className={`overflow-x-auto ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

export function MathText({ text, className = '' }: MathTextProps) {
  const segments = useMemo(() => parseMathSegments(text), [text]);

  return (
    <span className={className}>
      {segments.map((seg, i) => {
        if (seg.type === 'text') {
          return <span key={i}>{seg.value}</span>;
        }
        if (seg.type === 'display-math') {
          return <MathBlock key={i} latex={seg.value} className="my-2" />;
        }
        return <MathInline key={i} latex={seg.value} />;
      })}
    </span>
  );
}
