"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  BadgeCheck,
  Check,
  Copy,
  Landmark,
  Loader2,
  Phone,
  ShieldCheck,
  Truck,
  Upload,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCart } from "@/components/cart/cart-context";
import { formatPKR } from "@/lib/format";
import {
  BANK_ACCOUNT,
  FORMSPREE_ENDPOINT,
  MAX_UPLOAD_MB,
  WHATSAPP_NUMBER,
  orderMessage,
} from "@/data/payment";

const PAYMENT_OPTIONS = [
  { id: "cod", label: "Cash on delivery" },
  { id: "online", label: "Online payment" },
] as const;

type PaymentMethod = (typeof PAYMENT_OPTIONS)[number]["id"];
type SubmittedVia = "whatsapp" | "formspree";

interface CustomerDetails {
  name: string;
  phone: string;
  address: string;
}

export function CheckoutDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { lines, subtotal, clear } = useCart();
  const [submitted, setSubmitted] = useState<SubmittedVia | null>(null);
  const [step, setStep] = useState<"details" | "payment">("details");
  const [payment, setPayment] = useState<PaymentMethod>("cod");
  const [details, setDetails] = useState<CustomerDetails | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [copied, setCopied] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => () => {
    if (preview) URL.revokeObjectURL(preview);
  }, [preview]);

  const itemsText = lines.map((line) => `${line.qty} × ${line.product.name}`).join(", ");

  const close = (next: boolean) => {
    onOpenChange(next);
    if (!next) {
      window.setTimeout(() => {
        setSubmitted(null);
        setStep("details");
        setPayment("cod");
        setDetails(null);
        setFile(null);
        setPreview(null);
        setSending(false);
        setError(null);
      }, 300);
    }
  };

  const sendViaWhatsApp = (customer: CustomerDetails, extra: string[] = []) => {
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        orderMessage({
          name: customer.name,
          phone: customer.phone,
          address: customer.address,
          items: itemsText,
          total: formatPKR(subtotal),
          payment: "Online payment (bank transfer)",
          extra,
        }),
      )}`,
      "_blank",
      "noopener,noreferrer",
    );
    setSubmitted("whatsapp");
    clear();
  };

  const handleDetailsSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const customer: CustomerDetails = {
      name: String(data.get("name") ?? "").trim(),
      phone: String(data.get("phone") ?? "").trim(),
      address: String(data.get("address") ?? "").trim(),
    };
    setDetails(customer);

    if (payment === "cod") {
      window.open(
        `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
          orderMessage({
            ...customer,
            items: itemsText,
            total: formatPKR(subtotal),
            payment: "Cash on delivery",
          }),
        )}`,
        "_blank",
        "noopener,noreferrer",
      );
      setSubmitted("whatsapp");
      clear();
      return;
    }
    setStep("payment");
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const next = event.target.files?.[0];
    if (!next) return;
    if (!next.type.startsWith("image/")) {
      setError("Please choose an image file (PNG or JPG).");
      return;
    }
    if (next.size > MAX_UPLOAD_MB * 1024 * 1024) {
      setError(`Screenshot must be smaller than ${MAX_UPLOAD_MB} MB.`);
      return;
    }
    setError(null);
    setFile(next);
    setPreview(URL.createObjectURL(next));
  };

  const removeFile = () => {
    setFile(null);
    setPreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const copyField = (key: string, value: string) => {
    navigator.clipboard
      .writeText(value)
      .then(() => {
        setCopied(key);
        window.setTimeout(() => setCopied(null), 1600);
      })
      .catch(() => setCopied(null));
  };

  const handlePaymentSubmit = async () => {
    if (!details || !file) return;
    setError(null);

    if (!FORMSPREE_ENDPOINT) {
      sendViaWhatsApp(details, ["Note: I will send the payment screenshot here on WhatsApp."]);
      return;
    }

    setSending(true);
    try {
      const body = new FormData();
      body.append("_subject", `NIYYAH online payment order — ${details.name}`);
      body.append("name", details.name);
      body.append("phone", details.phone);
      body.append("address", details.address);
      body.append("payment", "Online payment (bank transfer)");
      body.append("items", lines.map((line) => `${line.qty} × ${line.product.name}`).join("\n"));
      body.append("total", formatPKR(subtotal));
      body.append("placed_at", new Date().toISOString());
      body.append("screenshot", file, file.name);

      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body,
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error(String(response.status));

      setSubmitted("formspree");
      clear();
    } catch {
      setError(
        "We could not send your order. Check your connection and try again, or send it on WhatsApp instead.",
      );
    } finally {
      setSending(false);
    }
  };

  const showPayment = step === "payment" && details !== null;

  const summary =
    lines.length > 0 ? (
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-muted px-4 py-3 text-sm">
        <span className="text-muted-foreground">
          {lines.length} {lines.length === 1 ? "item" : "items"} · incl. free shipping
        </span>
        <span className="font-serif text-lg text-night">{formatPKR(subtotal)}</span>
      </div>
    ) : null;

  const bankRows: { label: string; value: string; key: string }[] = [
    { label: "Bank", value: BANK_ACCOUNT.bank, key: "bank" },
    { label: "Account title", value: BANK_ACCOUNT.title, key: "title" },
    { label: "Account number", value: BANK_ACCOUNT.accountNumber, key: "account" },
    { label: "IBAN", value: BANK_ACCOUNT.iban, key: "iban" },
  ];

  return (
    <Dialog open={open} onOpenChange={close}>
      <DialogContent className="max-h-[calc(100dvh-2rem)] gap-0 overflow-y-auto border border-border p-0 sm:max-w-lg">
        <div className="relative rounded-t-xl bg-forest px-6 py-5 text-white">
          <div className="pointer-events-none absolute inset-0 bg-pattern-lattice opacity-25" />
          <DialogHeader className="relative gap-1">
            <DialogTitle className="font-serif text-xl text-white">
              {submitted ? "Order received" : showPayment ? "Online payment" : "Checkout"}
            </DialogTitle>
            <DialogDescription className="text-white/70">
              {submitted
                ? submitted === "formspree"
                  ? "JazakAllah khair — we will confirm after verifying your payment."
                  : "JazakAllah khair — we will confirm on WhatsApp shortly."
                : showPayment
                  ? "Transfer to the account below, then upload your screenshot."
                  : "Free shipping across Pakistan · Cash on delivery available."}
            </DialogDescription>
          </DialogHeader>
        </div>

        {submitted ? (
          <div className="px-6 py-7 text-center">
            <span className="mx-auto grid size-12 place-items-center rounded-full bg-forest/10 text-forest">
              <BadgeCheck className="size-6" aria-hidden="true" />
            </span>
            <p className="mt-4 text-sm leading-relaxed text-ink/80">
              {submitted === "formspree"
                ? "Your order details and payment screenshot were sent to our team. We will verify the transfer and call you within 24 hours to confirm delivery."
                : "Your order details were opened in WhatsApp. Send the message and our team will confirm delivery within 24 hours."}
            </p>
            <p className="mt-3 text-xs text-muted-foreground">
              Prefer to talk? Call{" "}
              <a href="tel:+923001234567" className="font-semibold text-forest underline">
                +92 300 123 4567
              </a>
            </p>
            <Button variant="outline" className="mt-5 rounded-full" onClick={() => close(false)}>
              Close
            </Button>
          </div>
        ) : showPayment ? (
          <div className="grid gap-4 px-6 py-6">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="-ml-2 h-7 w-fit gap-1.5 px-2 text-xs font-semibold text-muted-foreground hover:text-forest"
              onClick={() => {
                setStep("details");
                setError(null);
              }}
            >
              <ArrowLeft className="size-3.5" aria-hidden="true" /> Back to details
            </Button>

            <div className="rounded-xl border border-border p-4">
              <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                Amount to transfer
              </p>
              <p className="mt-1 font-serif text-2xl text-night">{formatPKR(subtotal)}</p>
              <p className="mt-1 text-xs text-muted-foreground">{itemsText}</p>
            </div>

            <div className="rounded-xl border border-border bg-forest/5">
              {bankRows.map((row) => (
                <div
                  key={row.key}
                  className="flex items-center justify-between gap-3 border-b border-border px-4 py-2.5 last:border-b-0"
                >
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium text-muted-foreground">{row.label}</p>
                    <p className="truncate text-sm font-semibold text-night">{row.value}</p>
                  </div>
                  <button
                    type="button"
                    aria-label={`Copy ${row.label}`}
                    className="grid size-7 shrink-0 place-items-center rounded-lg text-forest transition-colors hover:bg-forest/10"
                    onClick={() => copyField(row.key, row.value)}
                  >
                    {copied === row.key ? (
                      <Check className="size-4" aria-hidden="true" />
                    ) : (
                      <Copy className="size-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              ))}
            </div>

            <div className="grid gap-2">
              <p className="text-sm font-medium text-foreground">Payment screenshot</p>
              <input
                ref={fileInputRef}
                type="file"
                name="screenshot"
                accept="image/png,image/jpeg,image/webp"
                className="sr-only"
                onChange={handleFileChange}
              />
              {file && preview ? (
                <div className="flex items-center gap-3 rounded-xl border border-border px-3 py-2.5">
                  <div
                    role="img"
                    aria-label="Payment screenshot preview"
                    className="size-12 shrink-0 rounded-lg border border-border bg-cover bg-center"
                    style={{ backgroundImage: `url(${preview})` }}
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-night">{file.name}</p>
                    <p className="text-xs text-muted-foreground">
                      Ready to send · {(file.size / (1024 * 1024)).toFixed(1)} MB
                    </p>
                  </div>
                  <button
                    type="button"
                    aria-label="Remove screenshot"
                    className="grid size-7 shrink-0 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-forest"
                    onClick={removeFile}
                  >
                    <X className="size-4" aria-hidden="true" />
                  </button>
                </div>
              ) : (
                <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-forest/40 bg-forest/5 px-4 py-3.5 text-sm text-ink/70 transition-colors hover:border-forest/70">
                  <Upload className="size-4 shrink-0 text-forest" aria-hidden="true" />
                  <span>
                    Upload payment screenshot{" "}
                    <span className="text-xs text-muted-foreground">
                      (PNG or JPG, under {MAX_UPLOAD_MB} MB)
                    </span>
                  </span>
                </label>
              )}
              {file ? (
                <button
                  type="button"
                  className="w-fit text-xs font-semibold text-forest underline"
                  onClick={() => fileInputRef.current?.click()}
                >
                  Replace screenshot
                </button>
              ) : null}
            </div>

            {error ? (
              <div className="grid gap-1.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                <p>{error}</p>
                <button
                  type="button"
                  className="w-fit text-xs font-semibold text-red-800 underline"
                  onClick={() =>
                    details &&
                    sendViaWhatsApp(details, [
                      "Note: payment screenshot will be sent in this chat.",
                    ])
                  }
                >
                  Send order via WhatsApp instead
                </button>
              </div>
            ) : null}

            <Button
              type="button"
              size="lg"
              disabled={!file || sending}
              onClick={handlePaymentSubmit}
              className="h-11 w-full rounded-full bg-gold text-base font-semibold text-night hover:bg-gold-light"
            >
              {sending ? (
                <>
                  <Loader2 className="size-4 animate-spin" aria-hidden="true" /> Sending order…
                </>
              ) : (
                "Place Order"
              )}
            </Button>

            <p className="text-center text-xs text-muted-foreground">
              Your screenshot is attached to the order we receive. We verify every transfer before
              shipping.
            </p>
          </div>
        ) : (
          <form className="grid gap-4 px-6 py-6" onSubmit={handleDetailsSubmit}>
            <div className="grid gap-2">
              <Label htmlFor="checkout-name">Full name</Label>
              <Input
                id="checkout-name"
                name="name"
                required
                defaultValue={details?.name}
                placeholder="e.g. Abdullah Khan"
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="checkout-phone">Phone / WhatsApp</Label>
              <Input
                id="checkout-phone"
                name="phone"
                type="tel"
                required
                inputMode="tel"
                defaultValue={details?.phone}
                placeholder="03XX XXXXXXX"
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="checkout-address">Delivery address</Label>
              <Input
                id="checkout-address"
                name="address"
                required
                defaultValue={details?.address}
                placeholder="House, street, area, city"
              />
            </div>

            <fieldset className="grid gap-2">
              <legend className="text-sm font-medium text-foreground">Payment method</legend>
              <div className="grid gap-2 sm:grid-cols-2">
                {PAYMENT_OPTIONS.map((option) => (
                  <label
                    key={option.id}
                    className={`flex cursor-pointer items-center gap-2.5 rounded-xl border px-4 py-3 text-sm transition-colors ${
                      payment === option.id
                        ? "border-forest bg-forest/5 text-forest"
                        : "border-border text-ink/70 hover:border-forest/40"
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value={option.id}
                      checked={payment === option.id}
                      onChange={() => setPayment(option.id)}
                      className="sr-only"
                    />
                    {option.id === "cod" ? (
                      <Truck className="size-4 shrink-0" aria-hidden="true" />
                    ) : (
                      <Landmark className="size-4 shrink-0" aria-hidden="true" />
                    )}
                    {option.label}
                  </label>
                ))}
              </div>
            </fieldset>

            {summary}

            <div className="grid gap-2 text-xs text-muted-foreground sm:grid-cols-3">
              <span className="flex items-center gap-1.5">
                <Truck className="size-3.5 text-forest" aria-hidden="true" /> Free delivery
              </span>
              <span className="flex items-center gap-1.5">
                <Phone className="size-3.5 text-forest" aria-hidden="true" /> Call to confirm
              </span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="size-3.5 text-forest" aria-hidden="true" /> COD or online
              </span>
            </div>

            <Button
              type="submit"
              size="lg"
              disabled={lines.length === 0}
              className="h-11 w-full rounded-full bg-gold text-base font-semibold text-night hover:bg-gold-light"
            >
              {payment === "cod" ? "Place Order · Cash on Delivery" : "Continue to Payment"}
            </Button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
