import type { ReactNode } from 'react';

interface StackedCardProps {
  children: ReactNode;
  surfaceColor?: string;
  className?: string;
  wrapperClassName?: string;
}

export function StackedCard({
  children,
  surfaceColor = '#FFFFFF',
  className = '',
  wrapperClassName = '',
}: StackedCardProps) {
  return (
    <div className={`w-full ${wrapperClassName}`}>
      <div className="relative w-full pr-[10px] pb-[10px]">
        {/* Back-most layer (+10px right/down offset): pale blue */}
        <div
          aria-hidden="true"
          className="absolute top-[10px] left-[10px] right-0 bottom-0 rounded-[26px] border-[1.8px] border-[#1F2933] bg-[#D8E5F2]"
        />
        {/* Middle layer (+5px right/down offset): mid blue */}
        <div
          aria-hidden="true"
          className="absolute top-[5px] left-[5px] right-[5px] bottom-[5px] rounded-[26px] border-[1.8px] border-[#1F2933] bg-[#A9C3DD]"
        />
        {/* Front card */}
        <div
          className={`relative w-full rounded-[26px] border-2 border-[#1F2933] overflow-hidden ${className}`}
          style={{ backgroundColor: surfaceColor }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
