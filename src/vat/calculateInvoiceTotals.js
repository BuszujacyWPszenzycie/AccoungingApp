import { round2 } from './round.js'

export function calculateInvoiceTotals(items) {
	const totalNet = round2(items.reduce((sum, i) => sum + i.net, 0))

	const totalVat = round2(items.reduce((sum, i) => sum + i.vat, 0))

	const totalGross = round2(items.reduce((sum, i) => sum + i.gross, 0))

	return {
		totalNet,
		totalVat,
		totalGross,
	}
}
