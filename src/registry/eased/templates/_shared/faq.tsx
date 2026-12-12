import type { ReactNode } from "react";
import { Accordion, AccordionItem } from "../../accordion/accordion";
import type { HeadingLevel } from "./heading";

/**
 * Questions and answers on the registry's Accordion: each question a button in a heading, its
 * answer springing open under it. Tab moves from question to question; Enter or Space opens
 * one. The section around it (its heading, its column) is the template's.
 */

export type FaqItem = { question: string; answer: ReactNode };

export type FaqProps = {
  items: readonly FaqItem[];
  /** The questions' heading level, one under the section's heading. Default 3. */
  headingLevel?: HeadingLevel;
  /** Let more than one answer stay open. Default false: opening one closes the last. */
  multiple?: boolean;
  /** On the list. */
  className?: string;
  /** On each question and answer: the template's type ("[&_button]:text-ui-md"). */
  itemClassName?: string;
};

export function Faq({ items, headingLevel = 3, multiple = false, className = "", itemClassName = "" }: FaqProps) {
  return (
    <Accordion multiple={multiple} className={className}>
      {items.map((item, i) => (
        <AccordionItem key={item.question} value={`faq-${i}`} title={item.question} headingLevel={headingLevel} className={itemClassName}>
          {item.answer}
        </AccordionItem>
      ))}
    </Accordion>
  );
}
