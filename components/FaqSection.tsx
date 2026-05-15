"use client";

import {
  Accordion,
  AccordionContent,
  AccordionHeader,
  AccordionItem,
  AccordionTrigger,
} from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";
import { faq as defaultFaq } from "@/content/landing";
import { siteUrls } from "@/lib/site";
import { CtaButton } from "./CtaButton";

type FaqItem = {
  question: string;
  answer: string;
};

type Props = {
  id?: string;
  title?: string;
  items?: readonly FaqItem[];
  cta?: string;
  ctaHref?: string;
};

export function FaqSection({
  id = "preguntas-frecuentes",
  title = defaultFaq.title,
  items = defaultFaq.items,
  cta = defaultFaq.cta,
  ctaHref = siteUrls.startSearch,
}: Props) {
  return (
    <section
      id={id}
      className="bg-dat-surface px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
      aria-labelledby="faq-heading"
    >
      <div className="mx-auto max-w-3xl">
        <h2
          id="faq-heading"
          className="text-2xl font-bold tracking-tight text-dat-navy sm:text-3xl"
        >
          {title}
        </h2>

        <Accordion
          type="single"
          defaultValue="faq-0"
          collapsible
          className="mt-8 divide-y divide-dat-muted/20 rounded-xl border border-dat-muted/15 bg-white"
        >
          {items.map((item, index) => (
            <AccordionItem
              key={item.question}
              value={`faq-${index}`}
              className="px-4 sm:px-6"
            >
              <AccordionHeader>
                <AccordionTrigger className="flex w-full items-center justify-between gap-4 py-4 text-left text-base font-medium text-dat-navy hover:text-dat-navy-muted [&[data-state=open]>svg]:rotate-180">
                  {item.question}
                  <ChevronDown
                    className="h-5 w-5 shrink-0 text-dat-muted transition-transform duration-200"
                    aria-hidden
                  />
                </AccordionTrigger>
              </AccordionHeader>
              <AccordionContent className="text-dat-muted">
                <div className="pb-4 text-sm leading-relaxed sm:text-base">{item.answer}</div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="mt-10 flex justify-center">
          <CtaButton href={ctaHref}>{cta}</CtaButton>
        </div>
      </div>
    </section>
  );
}
