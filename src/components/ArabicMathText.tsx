import React from 'react';
import { MathNode, parseArabicMath } from '../utils/arabicMath';

interface ArabicMathTextProps {
  text: string;
  className?: string;
}

const ArabicRootView: React.FC<{
  index?: MathNode[];
  radicand: MathNode[];
}> = ({ index, radicand }) => {
  return (
    <span
      dir="rtl"
      className="inline-flex items-stretch align-middle mx-1"
    >
      {/* Right-side mirrored RTL radical hook */}
      <span className="relative inline-flex items-stretch shrink-0">
        {index && index.length > 0 && (
          <span className="absolute -top-1.5 right-0.5 text-[0.65em] font-bold leading-none text-current">
            <MathNodesRenderer nodes={index} />
          </span>
        )}
        <svg
          viewBox="0 0 16 24"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="w-[0.85em] h-auto min-h-[1.35em] text-current shrink-0"
        >
          <path
            d="M 15 14 L 12.5 11.5 L 8.5 22.5 L 0.5 1.5 L 0 1.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      {/* Overbar extending from right to left over the radicand */}
      <span className="inline-flex items-center border-t-[1.75px] border-current pt-[2px] pr-[2px] pl-[5px] leading-snug">
        <MathNodesRenderer nodes={radicand} />
      </span>
    </span>
  );
};

const ArabicFractionView: React.FC<{
  numerator: MathNode[];
  denominator: MathNode[];
}> = ({ numerator, denominator }) => {
  return (
    <span
      dir="rtl"
      className="inline-flex flex-col items-center justify-center align-middle mx-1.5 leading-tight"
    >
      <span className="px-1.5 pb-[2px] text-[0.88em] font-semibold">
        <MathNodesRenderer nodes={numerator} />
      </span>
      <span
        aria-hidden="true"
        className="h-[1.5px] w-full min-w-[1.5em] bg-current rounded-full"
      />
      <span className="px-1.5 pt-[2px] text-[0.88em] font-semibold">
        <MathNodesRenderer nodes={denominator} />
      </span>
    </span>
  );
};

const MathNodesRenderer: React.FC<{ nodes: MathNode[] }> = ({ nodes }) => {
  return (
    <>
      {nodes.map((node, idx) => {
        if (node.type === 'text') {
          return <React.Fragment key={idx}>{node.value}</React.Fragment>;
        }
        if (node.type === 'sup') {
          return (
            <sup
              key={idx}
              dir="rtl"
              className="inline-block align-super text-[0.72em] font-bold leading-none mx-[1px]"
            >
              <MathNodesRenderer nodes={node.content} />
            </sup>
          );
        }
        if (node.type === 'root') {
          return (
            <ArabicRootView
              key={idx}
              index={node.index}
              radicand={node.radicand}
            />
          );
        }
        return (
          <ArabicFractionView
            key={idx}
            numerator={node.numerator}
            denominator={node.denominator}
          />
        );
      })}
    </>
  );
};

export const ArabicMathText: React.FC<ArabicMathTextProps> = ({
  text,
  className = '',
}) => {
  const nodes = parseArabicMath(text);
  return (
    <span dir="rtl" className={className}>
      <MathNodesRenderer nodes={nodes} />
    </span>
  );
};
