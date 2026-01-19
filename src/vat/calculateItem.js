import { VAT_RATES } from "./vatRates.js";
import { round2 } from "./round.js";

export function calculateInvoiceItem({
  quantity,
  unitNet,
  vatRate,
}) {
  const rate = VAT_RATES[vatRate];

  if (rate === undefined) {
    throw new Error(`Unknown VAT rate: ${vatRate}`);
  }

  const net = round2(quantity * unitNet);
  const vat = round2(net * rate);
  const gross = round2(net + vat);

  return {
    net,
    vat,
    gross,
  };
}

// Wyjaśnienie CHTGPT

// Funkcja calculateInvoiceItem oblicza wartość netto, VAT i brutto dla pozycji faktury na podstawie podanej ilości, ceny jednostkowej netto oraz stawki VAT. Korzysta z zaokrąglania do dwóch miejsc po przecinku, aby zapewnić dokładność finansową.  
