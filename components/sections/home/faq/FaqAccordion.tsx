"use client";

import { useState } from "react";
import Reveal from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

interface FaqQuestion {
  id: string;
  question: string;
  answer: string;
  /** Sanitised HTML shown instead of `answer` (article FAQs keep their links and lists). */
  answerHtml?: string;
}

interface FaqAccordionProps {
  questions: FaqQuestion[];
  defaultOpenId: string;
  baseDelay: number;
  stepDelay: number;
  staggerCapMs: number;
  className?: string;
}

// Safety net: if a locale has not filled an answer yet, fall back to English
// so every item stays expandable. The i18n answer always takes priority.
const ANSWER_FALLBACK: Record<string, string> = {
  "What products does CNX Energy provide?":
      "CNX Energy provides solar modules, energy storage systems, and photovoltaic products for residential, commercial, and utility-scale projects. Our lineup covers back contact, HJT, TOPCon, and ODM vertical solar modules.",
  "Do you offer private-label (ODM/OEM) manufacturing?":
      "Yes. CNX Energy provides OEM and ODM manufacturing services for solar modules and energy storage products, helping partners build their own brands with reliable production and strict quality control.",
  "What do I receive with my purchase?":
      "Every order includes the products you selected, full technical documentation, product warranty, and access to our after-sales support team. For bulk and project orders, we also handle logistics and tariff compliance.",
  "Which Tier 1 brands do you work with?":
      "We partner with globally recognized Tier 1 manufacturers such as JA Solar, Tongwei, Growatt, DEYE, and GoodWe, so you always receive bankable, certified products backed by strong warranties and proven field performance.",
  "Can CNX support large commercial and utility-scale projects?":
      "Yes. We support large commercial and utility-scale projects with high-volume manufacturing, EPC and credit financing support, and full logistics and tariff compliance, so your project stays on schedule from order to delivery.",
  "Do you provide technical and after-sales support?":
      "Yes. Our technical and after-sales engineering team supports you before and after purchase, from product selection and system design to installation guidance, warranty claims, and long-term maintenance.",
};

function resolveAnswer(question: string, answer: string): string {
  if (answer) return answer;
  const key = question.replace(/^q\.\s*/i, "").trim();
  return ANSWER_FALLBACK[key] ?? "";
}

export default function FaqAccordion({
                                       questions,
                                       defaultOpenId,
                                       baseDelay,
                                       stepDelay,
                                       staggerCapMs,
                                       className,
                                     }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string>(defaultOpenId);

  return (
      <div className={cn("flex w-full flex-col gap-8", className)}>
        {questions.map((q, index) => {
          const answer = resolveAnswer(q.question, q.answer);
          const isOpen = openId === q.id;
          const panelId = `faq-panel-${q.id}`;
          const buttonId = `faq-trigger-${q.id}`;

          return (
              <Reveal
                  key={q.id}
                  as="div"
                  delay={baseDelay + Math.min(index * stepDelay, staggerCapMs)}
                  className="w-full"
              >
                {/* Client revision doc point 15: hover opens it (same pattern as the
                    other accordions). Figma "FAQ item": open = neutral-1 fill, closed =
                    white with the subtle border; 20/18 padding on phones, 28/24 from 768. */}
                <div
                    className={`w-full rounded-16 border px-20 py-18 transition-colors duration-200 ease-out motion-reduce:transition-none md:px-28 md:py-24 ${
                        isOpen ? "border-neutral-1 bg-neutral-1" : "border-border-subtle bg-white hover:border-neutral-8"
                    }`}
                >
                  <h3 className="m-0">
                    <button
                        type="button"
                        id={buttonId}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenId(isOpen ? "" : q.id)}
                        onMouseEnter={() => setOpenId(q.id)}
                        className="flex w-full cursor-pointer items-center justify-between gap-12 text-left"
                    >
                  {/* Figma Web/Responsive/H5: 18/26/-0.5 up to 768, 20/28/-0.8 from 1024. */}
                  <span
                      className={`min-w-0 flex-1 text-h5 font-semibold transition-colors duration-200 ease-out motion-reduce:transition-none ${
                          isOpen ? "text-white" : "text-neutral-1"
                      }`}
                  >
                    {q.question.replace(/^q\.\s*/i, "")}
                  </span>
                      <span className="flex shrink-0 items-center py-4" aria-hidden>
                    <Indicator isOpen={isOpen} />
                  </span>
                    </button>
                  </h3>

                  <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      aria-hidden={!isOpen}
                      inert={!isOpen}
                      className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
                          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                  >
                    <div className="overflow-hidden">
                      {q.answerHtml ? (
                        <div
                            className="flex flex-col gap-12 pt-12 pr-32 text-[16px] font-medium leading-[24px] tracking-[-0.5px] text-neutral-8 [&_a]:text-white [&_a]:underline [&_ol]:list-decimal [&_ol]:pl-20 [&_strong]:text-white [&_ul]:list-disc [&_ul]:pl-20"
                            dangerouslySetInnerHTML={{ __html: q.answerHtml }}
                        />
                      ) : (
                        <p className="pt-12 pr-32 text-[16px] font-medium leading-[24px] tracking-[-0.5px] text-neutral-8">
                          {answer}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </Reveal>
          );
        })}
      </div>
  );
}

/**
 * Figma "Icon / plus" (20px, 1.5 stroke). The design keeps the plus in both
 * states and only swaps its colour: secondary (gold) when open, neutral-3 when
 * closed. The open state is announced through aria-expanded on the trigger.
 */
function Indicator({ isOpen }: { isOpen: boolean }) {
  return (
      <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          className={`transition-colors duration-200 ease-out motion-reduce:transition-none ${
              isOpen ? "text-secondary" : "text-neutral-3"
          }`}
      >
        <path d="M4.16667 10H15.8333" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M10 4.16667V15.8333" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
  );
}