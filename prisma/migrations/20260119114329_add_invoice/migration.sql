-- CreateTable
CREATE TABLE "Invoice" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "number" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "issueDate" DATETIME NOT NULL,
    "saleDate" DATETIME NOT NULL,
    "status" TEXT NOT NULL,
    "totalNet" DECIMAL NOT NULL,
    "totalVat" DECIMAL NOT NULL,
    "totalGross" DECIMAL NOT NULL,
    "contractorId" INTEGER NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Invoice_contractorId_fkey" FOREIGN KEY ("contractorId") REFERENCES "Contractor" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
