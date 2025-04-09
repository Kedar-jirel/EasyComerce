'use client'

import { useState } from 'react'
import { Search, Plus, FileDown, Settings2, BarChart2 } from 'lucide-react'
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

interface Transaction {
  id: string
  amount: number
  currency: string
  status: 'succeeded' | 'refunded' | 'disputed' | 'failed' | 'uncaptured'
  paymentMethod: {
    type: string
    last4: string
  }
  description: string
  date: string
  refundedDate?: string
}

const transactions: Transaction[] = [
  {
    id: 'pi_3P1BDEFHWy5JXw2S09s5kQd2',
    amount: 49.99,
    currency: 'GBP',
    status: 'succeeded',
    paymentMethod: {
      type: 'visa',
      last4: '4242'
    },
    description: 'pi_3P1BDEFHWy5JXw2S09s5kQd2',
    date: 'Apr 2, 2024, 5:33 PM'
  },
  // Add more transactions as needed
]

const stats = {
  all: 242,
  succeeded: 197,
  refunded: 45,
  disputed: 0,
  failed: 0,
  uncaptured: 0
}

export default function PaymentsPage() {
  const [selectedTransactions, setSelectedTransactions] = useState<string[]>([])

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold">Transactions</h1>
        <div className="flex gap-2">
          <Button variant="outline">
            <BarChart2 className="mr-2 h-4 w-4" />
            Analyze
          </Button>
          <Button className="bg-blue-600 hover:bg-blue-700">
            <Plus className="mr-2 h-4 w-4" />
            Create payment
          </Button>
        </div>
      </div>

      <Tabs defaultValue="payments" className="mb-6">
        <TabsList>
          <TabsTrigger value="payments">Payments</TabsTrigger>
          <TabsTrigger value="collected-fees">Collected fees</TabsTrigger>
          <TabsTrigger value="transfers">Transfers</TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="grid grid-cols-6 gap-4 mb-6">
        <Card>
          <CardHeader className="p-4">
            <CardTitle className="text-sm font-medium">All</CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-0">
            <div className="text-2xl font-bold">{stats.all}</div>
          </CardContent>
        </Card>
        <Card className="border-blue-200 bg-blue-50">
          <CardHeader className="p-4">
            <CardTitle className="text-sm font-medium text-blue-700">Succeeded</CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-0">
            <div className="text-2xl font-bold text-blue-700">{stats.succeeded}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="p-4">
            <CardTitle className="text-sm font-medium">Refunded</CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-0">
            <div className="text-2xl font-bold">{stats.refunded}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="p-4">
            <CardTitle className="text-sm font-medium">Disputed</CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-0">
            <div className="text-2xl font-bold">{stats.disputed}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="p-4">
            <CardTitle className="text-sm font-medium">Failed</CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-0">
            <div className="text-2xl font-bold">{stats.failed}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="p-4">
            <CardTitle className="text-sm font-medium">Uncaptured</CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-0">
            <div className="text-2xl font-bold">{stats.uncaptured}</div>
          </CardContent>
        </Card>
      </div>

      <div className="mb-4 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm">
              Date and time
            </Button>
            <Button variant="outline" size="sm">
              Amount
            </Button>
            <Button variant="outline" size="sm">
              Currency
            </Button>
            <Button variant="outline" size="sm">
              Status: Succeeded
            </Button>
            <Button variant="outline" size="sm">
              Payment method
            </Button>
            <Button variant="outline" size="sm">
              More filters
            </Button>
            <Button variant="link" size="sm" className="text-blue-600">
              Clear filters
            </Button>
          </div>

          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm">
              <FileDown className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Button variant="outline" size="sm">
              <Settings2 className="h-4 w-4 mr-2" />
              Edit columns
            </Button>
          </div>
        </div>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-12">
                <Checkbox />
              </TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Payment method</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Refunded date</TableHead>
              <TableHead></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {transactions.map((transaction) => (
              <TableRow key={transaction.id}>
                <TableCell>
                  <Checkbox />
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <span>£{transaction.amount}</span>
                    <span className="text-gray-500">{transaction.currency}</span>
                    <Badge className="bg-green-100 text-green-700">
                      Succeeded
                    </Badge>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <span className="font-mono">•••• {transaction.paymentMethod.last4}</span>
                  </div>
                </TableCell>
                <TableCell className="font-mono text-sm">
                  {transaction.description}
                </TableCell>
                <TableCell>—</TableCell>
                <TableCell>{transaction.date}</TableCell>
                <TableCell>{transaction.refundedDate || '—'}</TableCell>
                <TableCell>
                  <Button variant="ghost" size="sm">
                    <Settings2 className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}

