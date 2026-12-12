export type InvoiceLine = { description: string; unitPrice: number; quantity: number };

const VAT_RATE = 0.1;

/** Total of an invoice with VAT, rounded to whole currency units. */
export function invoiceTotal(lines: InvoiceLine[]): number {
  const net = lines.reduce((sum, l) => sum + l.unitPrice * l.quantity, 0);
  return Math.round(net * (1 + VAT_RATE));
}
