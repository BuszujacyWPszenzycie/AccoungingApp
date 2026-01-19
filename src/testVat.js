import { calculateInvoiceItem } from "./vat/calculateItem.js";
import { calculateInvoiceTotals } from "./vat/calculateInvoiceTotals.js";

const items = [
  {
    ...calculateInvoiceItem({
      quantity: 2,
      unitNet: 100,
      vatRate: "VAT_23",
    }),
  },
  {
    ...calculateInvoiceItem({
      quantity: 1,
      unitNet: 50,
      vatRate: "VAT_8",
    }),
  },
];

console.log(items);
console.log(calculateInvoiceTotals(items));
