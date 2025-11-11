import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import Link from "next/link";

export default async function Home() {
  const session = await getServerSession(authOptions);
  const apartments = await prisma.apartment.findMany(); // Ambil data dari DB

  return (
    <div className="container mx-auto p-4">
      <h1>Welcome to Apartment Rental</h1>
      {session ? (
        <p>Hello, {session.user.email}!</p>
      ) : (
        <Link href="/login">Login</Link>
      )}
      <div>
        {apartments.map((apt) => (
          <div key={apt.id}>
            <h2>{apt.name}</h2>
            <p>{apt.description}</p>
            <p>Price: ${apt.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}