import { useState, type KeyboardEvent, type PointerEvent } from 'react';
import { ChevronDown } from 'lucide-react';

interface ExpandableParagraphProps {
  children: string;
  className?: string;
  collapsedLines?: 2 | 3;
  tone?: 'light' | 'dark';
}

/**
 * Interactive explanatory paragraph that displays 2–3 lines initially with a subtle
 * downward chevron, automatically expanding on pointer hover and collapsing on pointer leave.
 * On touch devices, tapping toggles expansion cleanly without sticky hover.
 */
export function ExpandableParagraph({
  children,
  className = '',
  collapsedLines = 3,
  tone = 'light',
}: ExpandableParagraphProps) {
  const [hovered, setHovered] = useState(false);
  const [tappedOpen, setTappedOpen] = useState(false);

  const isExpanded = hovered || tappedOpen;
  const clampClass = collapsedLines === 2 ? 'line-clamp-2' : 'line-clamp-3';

  const handlePointerEnter = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'touch') {
      setHovered(true);
    }
  };

  const handlePointerLeave = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'touch') {
      setHovered(false);
      setTappedOpen(false);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setTappedOpen((prev) => !prev);
    }
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-expanded={isExpanded}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onFocus={() => setHovered(true)}
      onBlur={() => {
        setHovered(false);
        setTappedOpen(false);
      }}
      onClick={() => setTappedOpen((prev) => !prev)}
      onKeyDown={handleKeyDown}
      className={`group relative cursor-pointer rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087E8B]/50 transition-colors ${className}`}
    >
      <div className="flex items-start justify-between gap-2.5">
        <p
          className={`transition-all duration-200 ease-out ${
            isExpanded ? '' : clampClass
          }`}
        >
          {children}
        </p>
        <ChevronDown
          aria-hidden="true"
          className={`w-4 h-4 shrink-0 mt-0.5 transition-transform duration-200 ${
            isExpanded ? 'rotate-180' : 'rotate-0'
          } ${
            tone === 'dark'
              ? 'text-[#35D0BE] group-hover:text-white'
              : 'text-[#087E8B] group-hover:text-[#066875]'
          }`}
        />
      </div>
    </div>
  );
}
