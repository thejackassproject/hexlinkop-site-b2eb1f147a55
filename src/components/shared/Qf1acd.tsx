/**
 * Accordion01 - Simple FAQ Accordion
 * Clean and minimal accordion for FAQs, perfect for any type of content
 * 
 * CUSTOMIZABLE MARKERS:
 * - Web Hosting FAQs: Section title (string)
 * - Get answers to common questions about choosing and using web hosting in Canada.: Section subtitle (string)
 * - __ITEMS__: Accordion items (array of {question, answer})
 */

import React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

interface AccordionItem {
  question: string;
  answer: string;
}

interface Qf1acdProps {
  title?: string;
  subtitle?: string;
  items?: AccordionItem[];
}

function Qf1acd({
  title = "Web Hosting FAQs",
  subtitle = "Get answers to common questions about choosing and using web hosting in Canada.",
  items = [
    { question: "What makes web hosting in Canada unique?", answer: "Canadian hosting providers offer strong privacy protections, localized data centers, and compliance with Canadian laws, ensuring better security and faster speeds for local users." },
    { question: "How do you review web hosting providers?", answer: "We evaluate based on uptime reliability, loading speeds, customer support quality, pricing, and features tailored to Canadian businesses and individuals." },
    { question: "Are there free web hosting options in Canada?", answer: "While free options exist, they often come with limitations like ads or storage caps. We recommend paid plans from reviewed providers for professional websites." }
  ],
}: Qf1acdProps) {
  return (
    <section className="py-16 px-6 lg:py-24">
      <div className="container mx-auto max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl mb-4">
            {title}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {subtitle}
          </p>
        </div>

        {/* Accordion */}
        <Accordion type="single" collapsible className="w-full">
          {items.map((item, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-left hover:no-underline">
                <span className="text-lg font-medium">{item.question}</span>
              </AccordionTrigger>
              <AccordionContent>
                <p className="text-muted-foreground leading-relaxed">
                  {item.answer}
                </p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        {/* CTA */}
        <div className="mt-12 text-center">
          <p className="text-muted-foreground mb-4">
            Still have questions?
          </p>
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow hover:bg-primary/90 transition-colors"
          >
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
}

export default Qf1acd;
