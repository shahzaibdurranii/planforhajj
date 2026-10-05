export const WHATSAPP_NUMBER = "923001234567";

export const FORMSPREE_ENDPOINT = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT ?? "";

export interface BankAccount {
  bank: string;
  title: string;
  accountNumber: string;
  iban: string;
}

export const BANK_ACCOUNT: BankAccount = {
  bank: "Meezan Bank Limited",
  title: "NIYYAH Traders",
  accountNumber: "0102 3456 7890 1234",
  iban: "PK43 MEZN 0102 3456 7890 1234",
};

export const MAX_UPLOAD_MB = 10;

export function orderMessage(details: {
  name: string;
  phone: string;
  address: string;
  items: string;
  total: string;
  payment: string;
  extra?: string[];
}): string {
  return [
    "Assalam-o-Alaikum! I would like to place an order from NIYYAH:",
    "",
    `Name: ${details.name}`,
    `Phone: ${details.phone}`,
    `Address: ${details.address}`,
    `Items: ${details.items}`,
    `Total: ${details.total} (free shipping)`,
    `Payment: ${details.payment}`,
    ...(details.extra ?? []),
  ].join("\n");
}
