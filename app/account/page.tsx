import { Header } from "@/components/header"
import { AccountDashboard } from "@/components/account-dashboard"

export default function AccountPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <AccountDashboard />
    </main>
  )
}
