"use client";

import { useState } from "react";
import { BadgeCheck, Loader2, Mail, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FORMSPREE_ENDPOINT, WHATSAPP_NUMBER } from "@/data/payment";

type SentVia = "formspree" | "whatsapp";

export function ContactForm() {
  const [sent, setSent] = useState<SentVia | null>(null);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (sent) {
    return (
      <div className="rounded-3xl border border-border bg-white p-8 text-center shadow-luxe">
        <span className="mx-auto grid size-14 place-items-center rounded-full bg-forest/10 text-forest">
          <BadgeCheck className="size-7" aria-hidden="true" />
        </span>
        <p className="mt-4 font-serif text-xl text-night">Message received</p>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {sent === "formspree"
            ? "JazakAllah khair — our team replies within 24 hours. For anything urgent, call or message us on WhatsApp."
            : "Your message was opened in WhatsApp — send it and our team replies within 24 hours."}
        </p>
        <Button
          variant="outline"
          className="mt-5 rounded-full"
          onClick={() => {
            setSent(null);
            setError(null);
          }}
        >
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form
      className="grid gap-4 rounded-3xl border border-border bg-white p-6 shadow-luxe sm:p-8"
      onSubmit={async (event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        const name = String(data.get("name") ?? "").trim();
        const phone = String(data.get("phone") ?? "").trim();
        const message = String(data.get("message") ?? "").trim();

        if (!FORMSPREE_ENDPOINT) {
          window.open(
            `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
              `Assalam-o-Alaikum!\n\nName: ${name}\nPhone: ${phone}\n\n${message}`,
            )}`,
            "_blank",
            "noopener,noreferrer",
          );
          setSent("whatsapp");
          return;
        }

        setSending(true);
        setError(null);
        try {
          const body = new FormData();
          body.append("_subject", `NIYYAH contact — ${name}`);
          body.append("name", name);
          body.append("phone", phone);
          body.append("message", message);
          const response = await fetch(FORMSPREE_ENDPOINT, {
            method: "POST",
            body,
            headers: { Accept: "application/json" },
          });
          if (!response.ok) throw new Error(String(response.status));
          setSent("formspree");
        } catch {
          setError("We could not send your message. Please try again, or use WhatsApp instead.");
        } finally {
          setSending(false);
        }
      }}
    >
      <div className="grid gap-2">
        <Label htmlFor="contact-name">Your name</Label>
        <Input id="contact-name" name="name" required placeholder="e.g. Abdullah Khan" />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="contact-phone">Phone / WhatsApp</Label>
        <Input
          id="contact-phone"
          name="phone"
          type="tel"
          required
          inputMode="tel"
          placeholder="03XX XXXXXXX"
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="contact-message">How can we help?</Label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          placeholder="Ask about products, delivery, or your order…"
          className="rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs transition-[color,box-shadow] outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
        />
      </div>
      {error ? (
        <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      ) : null}
      <div className="flex flex-col gap-3 sm:flex-row">
        <Button
          type="submit"
          size="lg"
          disabled={sending}
          className="h-12 flex-1 rounded-full bg-forest text-base text-white hover:bg-forest-light"
        >
          {sending ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden="true" /> Sending…
            </>
          ) : (
            "Send Message"
          )}
        </Button>
        <Button
          asChild
          variant="outline"
          size="lg"
          className="h-12 rounded-full border-forest/25 px-6 text-forest hover:bg-forest/5"
        >
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noreferrer noopener"
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            WhatsApp instead
          </a>
        </Button>
      </div>
      <div className="flex items-start gap-2 text-xs text-muted-foreground">
        <Phone className="mt-0.5 size-3.5 shrink-0 text-forest" aria-hidden="true" />
        Prefer talking? Call{" "}
        <a href="tel:+923001234567" className="inline-block py-1.5 font-semibold text-forest underline">
          +92 300 123 4567
        </a>{" "}
        — Mon–Sat, 10:00–20:00.
      </div>
      <p className="flex items-start gap-2 text-xs text-muted-foreground">
        <Mail className="mt-0.5 size-3.5 shrink-0 text-forest" aria-hidden="true" />
        Or email{" "}
        <a href="mailto:orders@niyyah.pk" className="inline-block py-2.5 font-semibold text-forest underline">
          orders@niyyah.pk
        </a>
      </p>
    </form>
  );
}
