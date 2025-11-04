import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import {
    DropletIcon,
    Zap,
    HomeIcon,
    ClipboardListIcon,
    UserIcon,
    SettingsIcon,
    MenuIcon,
    ChevronLeftIcon,
    ChevronRightIcon
} from "lucide-react"
import a from "next/a"

const transactions = [
    { id: 1, date: '2023-06-15', type: 'Water Bill', amount: 65.20 },
    { id: 2, date: '2023-06-10', type: 'Electricity Bill', amount: 112.50 },
    { id: 3, date: '2023-05-15', type: 'Water Bill', amount: 58.75 },
    { id: 4, date: '2023-05-10', type: 'Electricity Bill', amount: 105.30 },
    { id: 5, date: '2023-04-15', type: 'Water Bill', amount: 62.40 },
    { id: 6, date: '2023-04-10', type: 'Electricity Bill', amount: 98.75 },
    { id: 7, date: '2023-03-15', type: 'Water Bill', amount: 59.90 },
    { id: 8, date: '2023-03-10', type: 'Electricity Bill', amount: 110.20 },
    { id: 9, date: '2023-02-15', type: 'Water Bill', amount: 61.80 },
    { id: 10, date: '2023-02-10', type: 'Electricity Bill', amount: 103.45 },
]

export default function Transactions() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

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
                            <a href="/transactions" className="flex items-center p-2 text-gray-700 rounded bg-gray-100">
                                <ClipboardListIcon className="w-5 h-5 mr-3" />
                                Transactions
                            </a>
                        </li>
                        <li>
                            <a href="/profile" className="flex items-center p-2 text-gray-700 rounded hover:bg-gray-100">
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
                            <a href="/transactions" className="block px-3 py-2 rounded-md text-base font-medium text-gray-900 bg-gray-100">Transactions</a>
                            <a href="/profile" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50">Profile</a>
                            <a href="/settings" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50">Settings</a>
                        </nav>
                    )}
                </header>

                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100">
                    <div className="container mx-auto px-4 py-6">
                        <h1 className="text-3xl font-bold mb-6">Transactions</h1>
                        <Card>
                            <CardHeader>
                                <CardTitle>Transaction History</CardTitle>
                                <CardDescription>A list of your recent utility payments</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Date</TableHead>
                                            <TableHead>Type</TableHead>
                                            <TableHead className="text-right">Amount</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {transactions.map((transaction) => (
                                            <TableRow key={transaction.id}>
                                                <TableCell>{new Date(transaction.date).toLocaleDateString()}</TableCell>
                                                <TableCell>
                                                    <div className="flex items-center">
                                                        {transaction.type === 'Water Bill' ? (
                                                            <DropletIcon className="h-4 w-4 mr-2 text-blue-500" />
                                                        ) : (
                                                            <Zap className="h-4 w-4 mr-2 text-yellow-500" />
                                                        )}
                                                        {transaction.type}
                                                    </div>
                                                </TableCell>
                                                <TableCell className="text-right">${transaction.amount.toFixed(2)}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                                <div className="flex items-center justify-end space-x-2 py-4">
                                    <Button variant="outline" size="sm">
                                        <ChevronLeftIcon className="h-4 w-4 mr-2" />
                                        Previous
                                    </Button>
                                    <Button variant="outline" size="sm">
                                        Next
                                        <ChevronRightIcon className="h-4 w-4 ml-2" />
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </main>
            </div>
        </div>
    )
}