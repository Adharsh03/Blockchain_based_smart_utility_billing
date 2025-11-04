import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  HomeIcon,
  ClipboardListIcon,
  UserIcon,
  SettingsIcon,
  MenuIcon,
  WalletIcon,
  PlugZapIcon,
  CopyIcon,
  ExternalLinkIcon
} from "lucide-react"

const profileData = {
  name: "John Doe",
  email: "john.doe@example.com",
  walletAddress: "0x1234...5678",
  balance: "1,234.56",
  smartMeterId: "SM-123456789"
}

export default function Profile() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    alert("Copied to clipboard!")
  }

  return (
    <div className="flex h-screen bg-gray-100">
      <aside className="hidden md:flex flex-col w-64 bg-white border-r">
        <div className="p-4">
          <h2 className="text-2xl font-semibold">IoT Utilities</h2>
        </div>
        <nav className="flex-1 p-4">
          <ul className="space-y-2">
            <li>
              <a href="/" className="flex items-center p-2 text-gray-700 rounded hover:bg-gray-100">
                <HomeIcon className="w-5 h-5 mr-3" />
                Dashboard
              </a>
            </li>
            <li>
              <a href="/transactions" className="flex items-center p-2 text-gray-700 rounded hover:bg-gray-100">
                <ClipboardListIcon className="w-5 h-5 mr-3" />
                Transactions
              </a>
            </li>
            <li>
              <a href="/profile" className="flex items-center p-2 text-gray-700 rounded bg-gray-100">
                <UserIcon className="w-5 h-5 mr-3" />
                Profile
              </a>
            </li>
            <li>
              <a href="/settings" className="flex items-center p-2 text-gray-700 rounded hover:bg-gray-100">
                <SettingsIcon className="w-5 h-5 mr-3" />
                Settings
              </a>
            </li>
          </ul>
        </nav>
      </aside>

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white border-b md:hidden">
          <div className="flex items-center justify-between p-4">
            <h2 className="text-2xl font-semibold">IoT Utilities</h2>
            <Button variant="ghost" size="icon" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              <MenuIcon className="h-6 w-6" />
              <span className="sr-only">Open menu</span>
            </Button>
          </div>
          {mobileMenuOpen && (
            <nav className="px-2 pb-3 pt-2">
              <a href="/" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50">Dashboard</a>
              <a href="/transactions" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50">Transactions</a>
              <a href="/profile" className="block px-3 py-2 rounded-md text-base font-medium text-gray-900 bg-gray-100">Profile</a>
              <a href="/settings" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50">Settings</a>
            </nav>
          )}
        </header>

        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100">
          <div className="container mx-auto px-4 py-6">
            <h1 className="text-3xl font-bold mb-6">Profile</h1>
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Personal Information</CardTitle>
                </CardHeader>
                <CardContent>
                  <dl className="space-y-4">
                    <div>
                      <dt className="text-sm font-medium text-gray-500">Name</dt>
                      <dd className="mt-1 text-lg text-gray-900">{profileData.name}</dd>
                    </div>
                    <div>
                      <dt className="text-sm font-medium text-gray-500">Email</dt>
                      <dd className="mt-1 text-lg text-gray-900">{profileData.email}</dd>
                    </div>
                  </dl>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Blockchain Wallet</CardTitle>
                </CardHeader>
                <CardContent>
                  <dl className="space-y-4">
                    <div>
                      <dt className="text-sm font-medium text-gray-500">Wallet Address</dt>
                      <dd className="mt-1 text-lg text-gray-900 flex items-center">
                        <WalletIcon className="h-5 w-5 mr-2 text-gray-400" />
                        {profileData.walletAddress}
                        <Button
                          variant="ghost"
                          size="sm"
                          className="ml-2"
                          onClick={() => copyToClipboard(profileData.walletAddress)}
                        >
                          <CopyIcon className="h-4 w-4" />
                          <span className="sr-only">Copy wallet address</span>
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="ml-2"
                          as="a"
                          href={`https://etherscan.io/address/${profileData.walletAddress}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <ExternalLinkIcon className="h-4 w-4" />
                          <span className="sr-only">View on Etherscan</span>
                        </Button>
                      </dd>
                    </div>
                    <div>
                      <dt className="text-sm font-medium text-gray-500">Balance</dt>
                      <dd className="mt-1 text-lg text-gray-900">{profileData.balance} ETH</dd>
                    </div>
                  </dl>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Smart Meter Information</CardTitle>
                </CardHeader>
                <CardContent>
                  <dl className="space-y-4">
                    <div>
                      <dt className="text-sm font-medium text-gray-500">Smart Meter ID</dt>
                      <dd className="mt-1 text-lg text-gray-900 flex items-center">
                        <PlugZapIcon className="h-5 w-5 mr-2 text-gray-400" />
                        {profileData.smartMeterId}
                        <Button
                          variant="ghost"
                          size="sm"
                          className="ml-2"
                          onClick={() => copyToClipboard(profileData.smartMeterId)}
                        >
                          <CopyIcon className="h-4 w-4" />
                          <span className="sr-only">Copy Smart Meter ID</span>
                        </Button>
                      </dd>
                    </div>
                  </dl>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}