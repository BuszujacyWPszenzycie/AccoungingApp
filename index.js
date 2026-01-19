import express from 'express'
import { PrismaClient } from '@prisma/client'

import { calculateInvoiceItem } from './src/vat/calculateItem.js'
import { calculateInvoiceTotals } from './src/vat/calculateInvoiceTotals.js'

const app = express()
app.use(express.json())

const prisma = new PrismaClient()

app.get('/contractors', async (req, res) => {
	const contractors = await prisma.contractor.findMany()
	res.json(contractors)
})

app.post('/contractors', async (req, res) => {
	const contractor = await prisma.contractor.create({
		data: req.body,
	})
	res.json(contractor)
})

app.post('/invoices', async (req, res) => {
	try {
		const { number, type, issueDate, saleDate, contractorId, items } = req.body

		// 1. policz pozycje
		const calculatedItems = items.map(item => {
			const totals = calculateInvoiceItem(item)
			return {
				...item,
				...totals,
			}
		})

		// 2. policz sumy faktury
		const totals = calculateInvoiceTotals(calculatedItems)

		// 3. zapis w transakcji
		const invoice = await prisma.$transaction(async tx => {
			const createdInvoice = await tx.invoice.create({
				data: {
					number,
					type,
					issueDate: new Date(issueDate),
					saleDate: new Date(saleDate),
					status: 'DRAFT',
					contractorId,
					...totals,
					items: {
						create: calculatedItems.map(i => ({
							description: i.description,
							quantity: i.quantity,
							unitNet: i.unitNet,
							vatRate: i.vatRate,
							net: i.net,
							vat: i.vat,
							gross: i.gross,
						})),
					},
				},
				include: {
					items: true,
				},
			})

			return createdInvoice
		})

		res.json(invoice)
	} catch (err) {
		console.error(err)
		res.status(400).json({ error: err.message })
	}
})

app.listen(3000, () => {
	console.log('API running on http://localhost:3000')
})
