/**
 * Accordion01 - Simple FAQ Accordion
 * Clean and minimal accordion for FAQs, perfect for any type of content
 * 
 * CUSTOMIZABLE MARKERS:
 * - Frequently Asked Questions: Section title (string)
 * - Everything you need to know about our Canadian web hosting reviews: Section subtitle (string)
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

interface Accordion01Props {
  title?: string;
  subtitle?: string;
  items?: AccordionItem[];
}

function A1435c5({
  title = "Frequently Asked Questions",
  subtitle = "Everything you need to know about our Canadian web hosting reviews",
  items = [
    { question: "What makes our web hosting reviews unique?", answer: "We focus exclusively on Canadian web hosting providers, evaluating factors like data center locations, pricing in CAD, customer support quality, and compliance with Canadian regulations to help you make informed decisions." },
    { question: "How do we select hosting services to review?", answer: "Our team researches and tests popular Canadian web hosting companies, including those offering shared, VPS, and dedicated hosting, ensuring we cover a wide range of options for different user needs." },
    { question: "Are our reviews impartial?", answer: "Yes, we maintain complete independence and do not accept sponsorships or commissions. Our reviews are based on hands-on testing, user feedback, and performance metrics." },
    { question: "How can I get started?", answer: "Browse our latest reviews on the Review page, compare hosting plans, and contact us if you have specific questions about Canadian web hosting solutions." }
  ],
}: Accordion01Props) {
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

export default A1435c5;
