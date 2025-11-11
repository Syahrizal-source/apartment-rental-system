const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function main() {
  console.log("🧹 Menghapus data lama...")
  await prisma.notice.deleteMany()
  await prisma.invoice.deleteMany()
  await prisma.rental.deleteMany()
  await prisma.apartment.deleteMany()
  await prisma.user.deleteMany()

  console.log("✅ Reset database selesai!\n")

  // 1. Create Users
  const user1 = await prisma.user.create({
    data: {
      email: "reza@example.com",
      password: "hashed_password_123",
      name: "Reza Febryadi",
      role: "admin"
    }
  })

  const user2 = await prisma.user.create({
    data: {
      email: "john@example.com",
      password: "hashed_password_456",
      name: "John Doe",
      role: "user"
    }
  })

  // 2. Create Apartments
  const apt1 = await prisma.apartment.create({
    data: {
      name: "Sky Residence",
      description: "Apartemen nyaman di pusat kota",
      price: 1500000
    }
  })

  const apt2 = await prisma.apartment.create({
    data: {
      name: "Green Park",
      description: "Dekat taman, cocok untuk keluarga",
      price: 2000000
    }
  })

  // 3. Create Rental
  const rental1 = await prisma.rental.create({
    data: {
      userId: user1.id,
      apartmentId: apt1.id,
      startDate: new Date("2025-01-01"),
      endDate: new Date("2025-01-10"),
      totalPrice: 15000000,
      status: "confirmed"
    }
  })

  const rental2 = await prisma.rental.create({
    data: {
      userId: user2.id,
      apartmentId: apt2.id,
      startDate: new Date("2025-02-01"),
      endDate: new Date("2025-02-05"),
      totalPrice: 8000000,
      status: "pending"
    }
  })

  // 4. Create Invoice
  await prisma.invoice.createMany({
    data: [
      { rentalId: rental1.id, pdfUrl: "https://example.com/invoice1.pdf" },
      { rentalId: rental2.id, pdfUrl: "https://example.com/invoice2.pdf" }
    ]
  })

  // 5. Create Notice
  await prisma.notice.createMany({
    data: [
      {
        userId: user1.id,
        title: "Pembayaran Berhasil",
        message: "Invoice Anda sudah tersedia dan dapat diunduh.",
        pdfUrl: "https://example.com/notice1.pdf"
      },
      {
        userId: user2.id,
        title: "Menunggu Pembayaran",
        message: "Silakan selesaikan pembayaran Anda.",
        pdfUrl: null
      }
    ]
  })

  console.log("🎉 Seed data berhasil dibuat!")
}

main()
  .catch(e => {
    console.error("❌ Error saat seed:", e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
