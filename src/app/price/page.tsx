import {prisma} from '@/lib/prisma';

export default async function Price() {
     const apartments = await prisma.apartment.findMany();
  return (
    <div className="container mx-auto p-4">
      <h1>Pricing</h1>
      {apartments.map((apt) => (
        <div key={apt.id}>
          <h2>{apt.name} - ${apt.price}/night</h2>
        </div>
      ))}
    </div>
  );
}