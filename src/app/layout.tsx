import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerSession(authOptions)

  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  )
}
