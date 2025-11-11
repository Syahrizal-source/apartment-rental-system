import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma"; // ✅ tambahkan ini

export default async function Home() {
  const session = await getServerSession(authOptions);
  const apartments = await prisma.apartment.findMany(); // ✅ sudah bisa

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-xl font-bold">Apartment List</h1>
      {apartments.map((apt) => (
        <div key={apt.id} className="border p-2 my-2 rounded">
          <h2>{apt.name}</h2>
          <p>{apt.description}</p>
          <p className="font-semibold">Rp {apt.price}</p>
        </div>
      ))}
    </div>
  );
}
