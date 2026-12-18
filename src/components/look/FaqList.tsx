import React, { useState } from 'react';
import { AccordionContent } from '../Reveal';

/** Questions with answers that open in place. */
export const FaqList: React.FC<{ items: { q: string; a: string }[]; initialOpen?: number | null }> = ({
  items,
  initialOpen = null,
}) => {
  const [openIndex, setOpenIndex] = useState<number | null>(initialOpen);
  return (
    <div className="faq">
      {items.map((faq, idx) => {
        const open = openIndex === idx;
        return (
          <div key={faq.q}>
            <button type="button" className="faq-q" onClick={() => setOpenIndex(open ? null : idx)} aria-expanded={open}>
              <span>{faq.q}</span>
              <span className="faq-sign" aria-hidden="true" />
            </button>
            <AccordionContent isOpen={open}>
              <p className="faq-a">{faq.a}</p>
            </AccordionContent>
          </div>
        );
      })}
    </div>
  );
};
