import * as React from "react"
import {
  CalendarDaysIcon,
  MailIcon,
  SearchIcon,
  UserPlusIcon,
  UsersIcon,
} from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

function dateDaysAgo(days: number) {
  const date = new Date()
  date.setDate(date.getDate() - days)
  date.setHours(12, 0, 0, 0)
  return date
}

const users = [
  { id: "usr-1001", name: "Ama Mensah", email: "ama.mensah@example.com", createdAt: dateDaysAgo(1) },
  { id: "usr-1002", name: "Kojo Asante", email: "kojo.asante@example.com", createdAt: dateDaysAgo(3) },
  { id: "usr-1003", name: "Akosua Boateng", email: "akosua.boateng@example.com", createdAt: dateDaysAgo(6) },
  { id: "usr-1004", name: "Yaw Owusu", email: "yaw.owusu@example.com", createdAt: dateDaysAgo(12) },
  { id: "usr-1005", name: "Esi Addo", email: "esi.addo@example.com", createdAt: dateDaysAgo(24) },
  { id: "usr-1006", name: "Kwame Osei", email: "kwame.osei@example.com", createdAt: dateDaysAgo(39) },
  { id: "usr-1007", name: "Abena Frimpong", email: "abena.frimpong@example.com", createdAt: dateDaysAgo(68) },
  { id: "usr-1008", name: "Kofi Baah", email: "kofi.baah@example.com", createdAt: dateDaysAgo(112) },
]

type UserFilter = "all" | "last-30-days"

function isWithinDays(date: Date, days: number, now: Date) {
  const ageInDays = (now.getTime() - date.getTime()) / (24 * 60 * 60 * 1000)
  return ageInDays >= 0 && ageInDays <= days
}

function getInitials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()
}

export function UsersSection() {
  const [query, setQuery] = React.useState("")
  const [filter, setFilter] = React.useState<UserFilter>("all")
  const now = new Date()
  const thisMonthCount = users.filter(
    (user) =>
      user.createdAt.getMonth() === now.getMonth() &&
      user.createdAt.getFullYear() === now.getFullYear()
  ).length
  const thisWeekCount = users.filter((user) =>
    isWithinDays(user.createdAt, 7, now)
  ).length

  const filteredUsers = users
    .filter((user) => {
      const matchesQuery = `${user.name} ${user.email}`
        .toLowerCase()
        .includes(query.trim().toLowerCase())
      const matchesFilter =
        filter === "all" || isWithinDays(user.createdAt, 30, now)
      return matchesQuery && matchesFilter
    })
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())

  const summary = [
    {
      title: "Registered users",
      value: users.length.toString(),
      detail: "Customer accounts in this preview",
      icon: UsersIcon,
      tone: "text-primary bg-primary/10",
    },
    {
      title: "Joined this month",
      value: thisMonthCount.toString(),
      detail: "New accounts this calendar month",
      icon: CalendarDaysIcon,
      tone: "text-sky-700 bg-sky-500/10 dark:text-sky-400",
    },
    {
      title: "Joined this week",
      value: thisWeekCount.toString(),
      detail: "New accounts in the past 7 days",
      icon: UserPlusIcon,
      tone: "text-amber-700 bg-amber-500/10 dark:text-amber-400",
    },
  ]

  return (
    <div className="flex flex-col gap-6 px-4 lg:px-6" id="users">
      <div className="flex flex-col gap-2">
        <Badge
          variant="secondary"
          className="w-fit rounded-full px-2.5 py-1 font-medium"
        >
          Customer accounts
        </Badge>
        <h2 className="text-3xl font-semibold tracking-tight">Users</h2>
        <p className="max-w-2xl text-sm text-muted-foreground">
          Review registered customer accounts and find people by name or email.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 @xl/main:grid-cols-3">
        {summary.map((item) => (
          <Card key={item.title} className="@container/card">
            <CardHeader className="flex min-h-[148px] flex-col gap-3">
              <div className="flex items-center justify-between">
                <CardDescription className="font-medium">
                  {item.title}
                </CardDescription>
                <span
                  className={`flex size-9 items-center justify-center rounded-xl ${item.tone}`}
                >
                  <item.icon className="size-4" />
                </span>
              </div>
              <CardTitle className="text-3xl leading-none font-semibold tabular-nums">
                {item.value}
              </CardTitle>
              <p className="mt-auto text-xs leading-4 text-muted-foreground">
                {item.detail}
              </p>
            </CardHeader>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader className="gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <CardTitle>Customer directory</CardTitle>
            <CardDescription>
              Showing {filteredUsers.length} of {users.length} accounts
            </CardDescription>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row">
            <div className="relative min-w-0 sm:w-64">
              <SearchIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                aria-label="Search users"
                placeholder="Search name or email..."
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                className="pl-9"
              />
            </div>
            <Select
              value={filter}
              onValueChange={(value) => {
                if (value === "all" || value === "last-30-days") {
                  setFilter(value)
                }
              }}
            >
              <SelectTrigger
                aria-label="Filter users by signup date"
                className="w-full sm:w-44"
              >
                <SelectValue placeholder="All users" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All users</SelectItem>
                <SelectItem value="last-30-days">Joined last 30 days</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead>User</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Joined</TableHead>
                <TableHead className="text-right">Contact</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredUsers.map((user) => {
                const isNew = isWithinDays(user.createdAt, 7, now)

                return (
                  <TableRow key={user.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="size-9">
                          <AvatarFallback className="bg-primary/10 text-xs font-medium text-primary">
                            {getInitials(user.name)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="font-medium">{user.name}</div>
                        {isNew && (
                          <Badge
                            variant="outline"
                            className="border-primary/20 bg-primary/5 font-normal text-primary"
                          >
                            New
                          </Badge>
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {user.email}
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {new Intl.DateTimeFormat("en-GH", {
                        dateStyle: "medium",
                      }).format(user.createdAt)}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="outline"
                        size="sm"
                        render={<a href={`mailto:${user.email}`} />}
                      >
                        <MailIcon />
                        Email
                      </Button>
                    </TableCell>
                  </TableRow>
                )
              })}
              {filteredUsers.length === 0 && (
                <TableRow>
                  <TableCell
                    colSpan={4}
                    className="h-24 text-center text-muted-foreground"
                  >
                    No users match your search.
                    {(query || filter !== "all") && (
                      <Button
                        variant="link"
                        className="ml-1"
                        onClick={() => {
                          setQuery("")
                          setFilter("all")
                        }}
                      >
                        Clear filters
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      <p className="text-xs text-muted-foreground">
        Preview data only. The current account API provides name, email, and
        signup date; connect an admin users endpoint to manage live accounts.
      </p>
    </div>
  )
}
