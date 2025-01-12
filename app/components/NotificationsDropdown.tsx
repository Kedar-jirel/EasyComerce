'use client'

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { Bell } from 'lucide-react'
import Image from "next/image"

interface Notification {
  id: number
  user: {
    name: string
    avatar: string
  }
  action: string
  timestamp: string
  thumbnail: string
}

const notifications: Notification[] = [
  {
    id: 1,
    user: {
      name: "John Doe",
      avatar: "https://github.com/shadcn.png"
    },
    action: "reacted to your post",
    timestamp: "10 mins ago",
    thumbnail: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-01-12%20at%2010.12.31-7rwqLWBT6ozYUR8nwujpmP6akaAb8X.png"
  },
  {
    id: 2,
    user: {
      name: "Richard Miles",
      avatar: "https://github.com/shadcn.png"
    },
    action: "reacted to your post",
    timestamp: "1 day ago",
    thumbnail: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-01-12%20at%2010.12.31-7rwqLWBT6ozYUR8nwujpmP6akaAb8X.png"
  },
  {
    id: 3,
    user: {
      name: "Brian Cumin",
      avatar: "https://github.com/shadcn.png"
    },
    action: "reacted to your post",
    timestamp: "1 day ago",
    thumbnail: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-01-12%20at%2010.12.31-7rwqLWBT6ozYUR8nwujpmP6akaAb8X.png"
  },
  {
    id: 4,
    user: {
      name: "Lance Bogrol",
      avatar: "https://github.com/shadcn.png"
    },
    action: "reacted to your post",
    timestamp: "1 day ago",
    thumbnail: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-01-12%20at%2010.12.31-7rwqLWBT6ozYUR8nwujpmP6akaAb8X.png"
  }
]

export function NotificationsDropdown() {
  return (
    <div>
       <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative w-8 h-8 rounded-full">
          <Bell className="h-5 w-5 text-white" />
          <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
            4
          </span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-200 bg-white shadow-md rounded-[6px]" align="end">
        <div className="flex flex-col">
          <div className="px-4 py-3 font-semibold border-b">
            Notification
          </div>
          <div className="flex flex-col">
            {notifications.map((notification) => (
              <div
                key={notification.id}
                className="flex items-center gap-3 p-3 hover:bg-gray-50 cursor-pointer border-b"
              >
                <Avatar className="h-10 w-10">
                  <AvatarImage src={notification.user.avatar} />
                  <AvatarFallback>{notification.user.name[0]}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className="text-sm">
                    <span className="font-semibold">{notification.user.name}</span>
                    {' '}
                    {notification.action}
                  </p>
                  <p className="text-xs text-gray-500">{notification.timestamp}</p>
                </div>
                <div className="h-12 w-12 relative rounded overflow-hidden">
                  <Image
                    src={notification.thumbnail}
                    alt="Post thumbnail"
                    layout="fill"
                    objectFit="cover"
                  />
                </div>
              </div>
            ))}
          </div>
          <Button 
            variant="ghost" 
            className="w-full py-2 text-blue rounded-none"
          >
            View All
          </Button>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
    </div>
 
  )
}

