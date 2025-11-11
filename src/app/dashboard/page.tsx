import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function Dashboard() {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== "admin") redirect("/");

  const rentals = await prisma.rental.findMany({ include: { user: true, apartment: true } });

  return (
    <div>
      <link href="/sb-admin-2/css/sb-admin-2.min.css" rel="stylesheet" />
      <div id="wrapper">
        {/* Sidebar dan Navbar SB Admin 2 */}
        <ul className="navbar-nav bg-gradient-primary sidebar sidebar-dark accordion">
          <li className="nav-item"><a className="nav-link" href="/dashboard">Dashboard</a></li>
          <li className="nav-item"><a className="nav-link" href="/dashboard/rentals">Rentals</a></li>
        </ul>
        <div id="content-wrapper">
          <div className="container-fluid">
            <h1>Admin Dashboard</h1>
            <table className="table">
              <thead>
                <tr><th>User</th><th>Apartment</th><th>Status</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {rentals.map((rental) => (
                  <tr key={rental.id}>
                    <td>{rental.user.name}</td>
                    <td>{rental.apartment.name}</td>
                    <td>{rental.status}</td>
                    <td>
                      <button onClick={() => generateInvoice(rental.id)}>Generate Invoice</button>
                      <button onClick={() => generateNotice(rental.userId)}>Send Notice</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}