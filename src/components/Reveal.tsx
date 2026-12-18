import React from 'react';
import { useReveal } from '../utils/motion';

export type RevealVariant = 'up' | 'left' | 'right' | 'fade' | 'scale' | 'image' | 'focus';

interface RevealProps extends React.HTMLAttributes<HTMLElement> {
  variant?: RevealVariant;
  delay?: number;
  staggerIndex?: number;
  staggerStep?: number;
  immediate?: boolean;
  disabled?: boolean;
  threshold?: number;
  as?: 'div' | 'section' | 'article' | 'figure' | 'span' | 'header' | 'li' | 'aside';
  children: React.ReactNode;
}

/**
 * Reusable editorial scroll-reveal wrapper.
 * - Caps stagger index at 7 (max 8 staggered children; remainder reveal together)
 * - Removes transform once revealed (transform: none in CSS) so pointer coordinates stay exact
 */
export const Reveal: React.FC<RevealProps> = ({
  variant = 'up',
  delay = 0,
  staggerIndex,
  staggerStep = 70,
  immediate = false,
  disabled = false,
  threshold = 0.15,
  as = 'div',
  className = '',
  style,
  children,
  ...rest
}) => {
  const { ref, revealed } = useReveal<HTMLElement>({
    immediate,
    disabled,
    threshold,
  });

  const cappedIndex =
    typeof staggerIndex === 'number' ? Math.min(Math.max(0, staggerIndex), 7) : undefined;
  const computedDelay =
    delay + (typeof cappedIndex === 'number' ? cappedIndex * staggerStep : 0);

  const mergedStyle: React.CSSProperties = {
    ...style,
    ...(computedDelay > 0
      ? ({ '--reveal-delay': `${computedDelay}ms` } as React.CSSProperties)
      : {}),
  };

  const Component = as as React.ElementType;

  return (
    <Component
      ref={ref}
      data-reveal={variant}
      data-revealed={revealed ? 'true' : 'false'}
      className={className}
      style={mergedStyle}
      {...rest}
    >
      {children}
    </Component>
  );
};

interface RevealLinesProps {
  lines: React.ReactNode[];
  lineDelay?: number;
  baseDelay?: number;
  immediate?: boolean;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
}

/**
 * Masked line-by-line heading reveal.
 * Each line slides up out of an overflow-hidden mask with `lineDelay` between lines.
 */
export const RevealLines: React.FC<RevealLinesProps> = ({
  lines,
  lineDelay = 90,
  baseDelay = 0,
  immediate = false,
  as = 'h1',
  className = '',
}) => {
  const { ref, revealed } = useReveal<HTMLHeadingElement>({ immediate });
  const Heading = as as React.ElementType;

  return (
    <Heading ref={ref} className={className}>
      {lines.map((line, idx) => (
        <span key={idx} className="reveal-line-mask">
          <span
            className="reveal-line-inner"
            data-reveal="line"
            data-revealed={revealed ? 'true' : 'false'}
            style={
              {
                '--reveal-delay': `${baseDelay + Math.min(idx, 7) * lineDelay}ms`,
              } as React.CSSProperties
            }
          >
            {line}
          </span>
        </span>
      ))}
    </Heading>
  );
};

interface AccordionContentProps {
  isOpen: boolean;
  className?: string;
  children: React.ReactNode;
}

/**
 * Smooth editorial accordion height + opacity transition over 350ms using CSS grid rows.
 */
export const AccordionContent: React.FC<AccordionContentProps> = ({
  isOpen,
  className = '',
  children,
}) => {
  return (
    <div
      className={`motion-accordion ${isOpen ? 'motion-accordion-open' : ''}`}
      aria-hidden={!isOpen}
    >
      <div className={`motion-accordion-inner ${className}`}>{children}</div>
    </div>
  );
};
