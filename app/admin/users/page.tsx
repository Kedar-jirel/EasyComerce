'use client'

import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { RefreshCw } from 'lucide-react'
import { AppDispatch, RootState } from '@/app/store/store'
import { fetchUsers } from '../../store/usersSlice'
import { Button } from '@/components/ui/button'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'

export default function AdminUsers() {
  const dispatch = useDispatch<AppDispatch>()
  const { list: users, status, error } = useSelector((state: RootState) => state.users)

  useEffect(() => {
    dispatch(fetchUsers())
  }, [dispatch])

  return (
    <div className="bg-white border border-slate-200 p-6 rounded-xl space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-bold text-brand-navy">Users</h2>
          <p className="text-sm text-brand-slate">All accounts returned from your backend API.</p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => dispatch(fetchUsers())}
          className="rounded-lg w-fit"
        >
          <RefreshCw className="mr-2 h-4 w-4" />
          Refresh
        </Button>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-brand-crimson">
          Failed to load users: {error}
        </div>
      )}

      <div className="overflow-x-auto rounded-lg border border-slate-200">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Username</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Role</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {status === 'loading' && users.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} className="text-center py-10 text-brand-slate">
                  Loading users...
                </TableCell>
              </TableRow>
            ) : users.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} className="text-center py-10 text-brand-slate">
                  No users found in the backend database.
                </TableCell>
              </TableRow>
            ) : (
              users.map((user) => (
                <TableRow key={user.id}>
                  <TableCell className="tabular-nums font-mono text-sm">{user.id}</TableCell>
                  <TableCell className="font-medium text-brand-navy">{user.username}</TableCell>
                  <TableCell className="text-brand-slate">{user.email}</TableCell>
                  <TableCell className="capitalize text-brand-slate">{user.role}</TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
