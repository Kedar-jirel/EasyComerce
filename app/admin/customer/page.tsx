'use client'

import { useState } from 'react'
import { Search, Plus, Copy, FileDown, BarChart2, Settings2 } from 'lucide-react'
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"

interface Customer {
  id: string
  name: string
  email: string
  paymentMethod?: {
    type: string
    last4: string
  }
  created: string
  isGuest?: boolean
}

const customers: Customer[] = [
  {
    id: '1',
    name: 'KEDAR JIREL',
    email: 'kedarjirel@gmail.com',
    paymentMethod: {
      type: 'visa',
      last4: '4242'
    },
    created: 'Mar 27, 2024, 3:24 PM',
    isGuest: true
  },
  {
    id: '2',
    name: 'kedarjirel@gmail.com',
    email: 'kedarjirel@gmail.com',
    created: 'Jun 29, 2022, 4:20 PM'
  },
  // Add more customer data as needed
]

export default function CustomersPage() {
  const [selectedCustomers, setSelectedCustomers] = useState<string[]>([])

  const toggleCustomer = (customerId: string) => {
    setSelectedCustomers(prev => 
      prev.includes(customerId) 
        ? prev.filter(id => id !== customerId)
        : [...prev, customerId]
    )
  }

  const toggleAll = () => {
    setSelectedCustomers(prev => 
      prev.length === customers.length 
        ? [] 
        : customers.map(customer => customer.id)
    )
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold">Customers</h1>
        <Button className="bg-brand-vermilion hover:bg-brand-vermilion-dark text-white">
          <Plus className="mr-2 h-4 w-4" />
          Add customer
          <span className="ml-2 text-xs text-gray-300">N</span>
        </Button>
      </div>

      <Tabs defaultValue="overview" className="mb-6">
        <TabsList>
          <TabsTrigger value="overview" className="text-sm">Overview</TabsTrigger>
          <TabsTrigger value="remaining-balances" className="text-sm">Remaining balances</TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="mb-4 space-y-4">
        <div className="flex items-center space-x-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 h-4 w-4" />
            <Input
              placeholder="Search"
              className="pl-9"
            />
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm">
              Email
            </Button>
            <Button variant="outline" size="sm">
              Card
            </Button>
            <Button variant="outline" size="sm">
              Created date
            </Button>
            <Button variant="outline" size="sm">
              Type
            </Button>
            <Button variant="outline" size="sm">
              More filters
            </Button>
          </div>

          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm">
              <Copy className="h-4 w-4 mr-2" />
              Copy
            </Button>
            <Button variant="outline" size="sm">
              <FileDown className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Button variant="outline" size="sm">
              <BarChart2 className="h-4 w-4 mr-2" />
              Analyze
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
                <Checkbox
                  checked={selectedCustomers.length === customers.length}
                  onCheckedChange={toggleAll}
                />
              </TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Default payment method</TableHead>
              <TableHead>Created</TableHead>
              <TableHead></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {customers.map((customer) => (
              <TableRow key={customer.id}>
                <TableCell>
                  <Checkbox
                    checked={selectedCustomers.includes(customer.id)}
                    onCheckedChange={() => toggleCustomer(customer.id)}
                  />
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    {customer.name}
                    {customer.isGuest && (
                      <Badge variant="secondary" className="text-xs">
                        Guest
                      </Badge>
                    )}
                  </div>
                </TableCell>
                <TableCell>{customer.email}</TableCell>
                <TableCell>
                  {customer.paymentMethod && (
                    <div className="flex items-center gap-2">
                      <span className="font-mono">
                        •••• {customer.paymentMethod.last4}
                      </span>
                    </div>
                  )}
                </TableCell>
                <TableCell>{customer.created}</TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="h-8 w-8 p-0">
                        <span className="sr-only">Open menu</span>
                        <Settings2 className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>View details</DropdownMenuItem>
                      <DropdownMenuItem>Edit customer</DropdownMenuItem>
                      <DropdownMenuItem className="text-red-600">
                        Delete customer
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="flex items-center justify-between mt-4">
        <div className="text-sm text-gray-500">
          {customers.length} results
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm">
            Previous
          </Button>
          <Button variant="outline" size="sm">
            Next
          </Button>
        </div>
      </div>
    </div>
  )
}

