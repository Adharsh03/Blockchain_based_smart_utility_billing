import { useState } from "react"
import {
  AreaChart,
  Area,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import {
  DropletIcon,
  Zap,
  DollarSign,
  ArrowUpIcon,
  HomeIcon,
  ClipboardListIcon,
  UserIcon,
  SettingsIcon,
  MenuIcon
} from "lucide-react"

const monthlyData = [
  { month: 'Jan', water: 150, electricity: 300, amount: 80 },
  { month: 'Feb', water: 170, electricity: 320, amount: 85 },
  { month: 'Mar', water: 180, electricity: 280, amount: 75 },
  { month: 'Apr', water: 190, electricity: 330, amount: 90 },
  { month: 'May', water: 160, electricity: 310, amount: 82 },
  { month: 'Jun', water: 200, electricity: 350, amount: 95 },
]

const dailyData = [
  { day: 'Mon', water: 20, electricity: 45 },
  { day: 'Tue', water: 22, electricity: 50 },
  { day: 'Wed', water: 25, electricity: 55 },
  { day: 'Thu', water: 21, electricity: 48 },
  { day: 'Fri', water: 24, electricity: 52 },
  { day: 'Sat', water: 28, electricity: 60 },
  { day: 'Sun', water: 30, electricity: 65 },
]

const transactions = [
  { id: 1, date: '2023-06-15', type: 'Water Bill', amount: 65.20 },
  { id: 2, date: '2023-06-10', type: 'Electricity Bill', amount: 112.50 },
  { id: 3, date: '2023-05-15', type: 'Water Bill', amount: 58.75 },
]

export default function Dashboard() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar for larger screens */}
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
              <a href="/transactions" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50">Transactions</a>
              <a href="/profile" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50">Profile</a>
              <a href="/settings" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50">Settings</a>
            </nav>
          )}
        </header>

        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100">
          <div className="container mx-auto px-4 py-6">
            <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Water Usage</CardTitle>
                  <DropletIcon className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">200 gal</div>
                  <p className="text-xs text-muted-foreground">+10% from last month</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Electricity Usage</CardTitle>
                  <Zap className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">350 kWh</div>
                  <p className="text-xs text-muted-foreground">+5% from last month</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Last Bill Amount</CardTitle>
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">$95.00</div>
                  <p className="text-xs text-muted-foreground">Due on July 15, 2023</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Usage Trend</CardTitle>
                  <ArrowUpIcon className="h-4 w-4 text-red-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">7% Increase</div>
                  <p className="text-xs text-muted-foreground">Compared to 3-month average</p>
                </CardContent>
              </Card>
            </div>

            <div className="mt-8">
              <Card>
                <CardHeader>
                  <CardTitle>Monthly Usage and Cost</CardTitle>
                </CardHeader>
                <CardContent>
                  <Tabs defaultValue="usage">
                    <TabsList>
                      <TabsTrigger value="usage">Usage</TabsTrigger>
                      <TabsTrigger value="cost">Cost</TabsTrigger>
                    </TabsList>
                    <TabsContent value="usage">
                      <ResponsiveContainer width="100%" height={300}>
                        <AreaChart data={monthlyData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="month" />
                          <YAxis yAxisId="left" />
                          <YAxis yAxisId="right" orientation="right" />
                          <Tooltip />
                          <Area yAxisId="left" type="monotone" dataKey="water" stackId="1" stroke="#8884d8" fill="#8884d8" />
                          <Area yAxisId="right" type="monotone" dataKey="electricity" stackId="1" stroke="#82ca9d" fill="#82ca9d" />
                          <Legend />
                        </AreaChart>
                      </ResponsiveContainer>
                    </TabsContent>
                    <TabsContent value="cost">
                      <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={monthlyData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="month" />
                          <YAxis />
                          <Tooltip />
                          <Line type="monotone" dataKey="amount" stroke="#8884d8" />
                          <Legend />
                        </LineChart>
                      </ResponsiveContainer>
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>
            </div>

            <div className="mt-8">
              <Card>
                <CardHeader>
                  <CardTitle>Daily Usage</CardTitle>
                  <CardDescription>Water and Electricity consumption for the past week</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={dailyData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="day" />
                      <YAxis yAxisId="left" orientation="left" stroke="#8884d8" />
                      <YAxis yAxisId="right" orientation="right" stroke="#82ca9d" />
                      <Tooltip />
                      <Legend />
                      <Bar yAxisId="left" dataKey="water" fill="#8884d8" name="Water (gal)" />
                      <Bar yAxisId="right" dataKey="electricity" fill="#82ca9d" name="Electricity (kWh)" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            <div className="mt-8">
              <Card>
                <CardHeader>
                  <CardTitle>Recent Transactions</CardTitle>
                  <CardDescription>Your last 3 utility payments</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-8">
                    {transactions.map((transaction) => (
                      <div key={transaction.id} className="flex items-center">
                        <div className="mr-4">
                          {transaction.type === 'Water Bill' ? (
                            <div className="h-9 w-9 rounded-full bg-blue-100 flex items-center justify-center">
                              <DropletIcon className="h-6 w-6 text-blue-500" />
                            </div>
                          ) : (
                            <div className="h-9 w-9 rounded-full bg-yellow-100 flex items-center justify-center">
                              <Zap className="h-6 w-6 text-yellow-500" />
                            </div>
                          )}
                        </div>
                        <div className="space-y-1">
                          <p className="text-sm font-medium leading-none">{transaction.type}</p>
                          <p className="text-sm text-muted-foreground">
                            {new Date(transaction.date).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="ml-auto font-medium">
                          ${transaction.amount.toFixed(2)}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}