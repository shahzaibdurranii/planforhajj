import { Reveal } from "@/components/motion/reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const FAQS = [
  {
    question: "What exactly is the NIYYAH Hajj Savings Box?",
    answer:
      "A lockable physical tracker box with a printed 365-day and 52-week milestone grid. You set your target (for example PKR 1.3 million), seal the box with the included lock and key, and mark off progress as you save. Nothing is held or managed by us — every rupee stays with you.",
  },
  {
    question: "How much does it cost and is shipping free?",
    answer:
      "The Hajj Savings Box is PKR 2,499 (down from PKR 3,499), the Preparation Bundle is PKR 3,299, and the Complete Family Hajj Kit is PKR 6,499. Shipping is free across Pakistan on every order, with cash on delivery available.",
  },
  {
    question: "How do I place an order?",
    answer:
      "Add products to your cart, open the cart, and tap Checkout. Enter your name, phone, and delivery address, then choose your payment: cash on delivery (your order opens in WhatsApp for one-tap confirmation) or online payment (you receive our bank details, transfer the amount, and upload the payment screenshot right in the checkout). We call you within 24 hours to confirm delivery.",
  },
  {
    question: "How does online payment work?",
    answer:
      "Choose Online payment at checkout. We show our bank account details with one-tap copy buttons — transfer the exact order amount from your bank app, take a screenshot of the confirmation, and upload it with your order. We verify the transfer, call you within 24 hours, and ship with free delivery across Pakistan. If anything looks wrong, we contact you before shipping.",
  },
  {
    question: "Do I need the box, or can I just save on my own?",
    answer:
      "You can save any way you like — the box is a tool, not a requirement. What the box adds is visibility: a daily grid you mark each evening, a lock that protects the intention, and a physical reminder that turns an abstract goal into a habit.",
  },
  {
    question: "Is this a savings account or investment product?",
    answer:
      "No. NIYYAH sells physical tracking tools and educational resources only. We never store, hold, manage, or invest your money, and we are not a bank, wallet, or investment platform. Your savings stay entirely in your own possession or bank account.",
  },
  {
    question: "What is your return or replacement policy?",
    answer:
      "Every order includes a 7-day replacement guarantee for manufacturing defects or transit damage. Contact us on WhatsApp or call +92 300 123 4567 with your order details and we will arrange a replacement or refund.",
  },
];

export const FAQ_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export function Faq() {
  return (
    <section className="relative py-14 sm:py-16 lg:py-20">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-ivory/60" />

      <div className="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-7">
            <p className="text-xs font-semibold tracking-[0.28em] text-gold-deep uppercase">
              Frequently asked
            </p>
            <h2 className="mt-3 font-serif text-2xl leading-tight text-night sm:text-3xl">
              The seven questions people ask before ordering
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              Short answers first — open any row for the full detail. If yours is not
              here, contact us and we will answer the same day.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-3xl border border-border bg-white p-5 shadow-luxe sm:p-7">
            <Accordion type="single" collapsible className="w-full">
              {FAQS.map((faq, i) => (
                <AccordionItem key={faq.question} value={`faq-${i}`}>
                  <AccordionTrigger className="py-4 text-base text-night hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="pb-4 text-sm leading-relaxed text-muted-foreground sm:text-[0.95rem]">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </Reveal>

        <Reveal delay={0.15} className="mt-6">
          <p className="text-center text-xs leading-relaxed text-muted-foreground">
            NIYYAH sells physical tracking tools and educational resources only — not a bank,
            wallet, or investment product. Prices are in Pakistani Rupees (PKR).
          </p>
        </Reveal>
      </div>
    </section>
  );
}
