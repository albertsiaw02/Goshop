import * as React from "react"
import {
  Area,
  AreaChart,
  CartesianGrid,
  XAxis,
  YAxis,
} from "recharts"
import {
  ArrowDownToLineIcon,
  BanknoteIcon,
  ChartNoAxesCombinedIcon,
  ShoppingCartIcon,
  WalletCardsIcon,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const reportData = Array.from({ length: 90 }, (_, index) => {
  const date = new Date()
  date.setHours(12, 0, 0, 0)
  date.setDate(date.getDate() - (89 - index))

  const trend = 1200 + ((index * 173) % 760)
  const variation = Math.round(Math.sin(index / 5) * 360)

  return {
    date: date.toISOString().slice(0, 10),
    revenue: Math.max(450, trend + variation),
    orders: 18 + ((index * 7) % 23),
  }
})

const categoryMix = [
  { name: "Fresh produce", share: 36 },
  { name: "Pantry staples", share: 26 },
  { name: "Dairy & chilled", share: 21 },
  { name: "Other", share: 17 },
]

const chartConfig = {
  revenue: {
    label: "Revenue",
    color: "var(--chart-1)",
  },
} satisfies ChartConfig

type ReportRange = "7d" | "30d" | "90d"

const currencyFormatter = new Intl.NumberFormat("en-GH", {
  maximumFractionDigits: 0,
})

function formatCurrency(amount: number) {
  return `GH₵${currencyFormatter.format(amount)}`
}

export function ReportsSection() {
  const [range, setRange] = React.useState<ReportRange>("30d")
  const filteredData = reportData.slice(-Number.parseInt(range, 10))
  const totalRevenue = filteredData.reduce((sum, day) => sum + day.revenue, 0)
  const totalOrders = filteredData.reduce((sum, day) => sum + day.orders, 0)
  const averageOrderValue = totalRevenue / totalOrders
  const averageDailyRevenue = totalRevenue / filteredData.length
  const bestDay = filteredData.reduce((best, day) =>
    day.revenue > best.revenue ? day : best
  )
  const gradientId = React.useId().replace(/:/g, "")
  const summary = [
    {
      title: "Gross revenue",
      value: formatCurrency(totalRevenue),
      detail: `Across the last ${range.replace("d", "")} days`,
      icon: BanknoteIcon,
      tone: "text-primary bg-primary/10",
    },
    {
      title: "Orders",
      value: totalOrders.toLocaleString(),
      detail: "Placed in the selected period",
      icon: ShoppingCartIcon,
      tone: "text-sky-700 bg-sky-500/10 dark:text-sky-400",
    },
    {
      title: "Average order value",
      value: formatCurrency(averageOrderValue),
      detail: "Gross revenue per order",
      icon: WalletCardsIcon,
      tone: "text-violet-700 bg-violet-500/10 dark:text-violet-400",
    },
    {
      title: "Daily average",
      value: formatCurrency(averageDailyRevenue),
      detail: "Average gross revenue per day",
      icon: ChartNoAxesCombinedIcon,
      tone: "text-amber-700 bg-amber-500/10 dark:text-amber-400",
    },
  ]

  function exportReport() {
    const rows = [
      ["Date", "Gross revenue (GH₵)", "Orders", "Average order value (GH₵)"],
      ...filteredData.map((day) => [
        day.date,
        day.revenue.toFixed(2),
        day.orders.toString(),
        (day.revenue / day.orders).toFixed(2),
      ]),
    ]
    const csv = rows
      .map((row) =>
        row.map((value) => `"${value.replace(/"/g, '""')}"`).join(",")
      )
      .join("\r\n")
    const url = URL.createObjectURL(
      new Blob([csv], { type: "text/csv;charset=utf-8" })
    )
    const link = document.createElement("a")
    link.href = url
    link.download = `goshop-report-${range}.csv`
    document.body.appendChild(link)
    link.click()
    link.remove()
    window.setTimeout(() => URL.revokeObjectURL(url), 0)
  }

  return (
    <div className="flex flex-col gap-6 px-4 lg:px-6" id="reports">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-2">
          <Badge
            variant="secondary"
            className="w-fit rounded-full px-2.5 py-1 font-medium"
          >
            Business insights
          </Badge>
          <h2 className="text-3xl font-semibold tracking-tight">Reports</h2>
          <p className="max-w-2xl text-sm text-muted-foreground">
            Review revenue and order performance for a selected period.
          </p>
        </div>
        <div className="flex gap-2">
          <Select
            value={range}
            onValueChange={(value) => {
              if (value === "7d" || value === "30d" || value === "90d") {
                setRange(value)
              }
            }}
          >
            <SelectTrigger aria-label="Select report date range" className="w-36">
              <SelectValue placeholder="Last 30 days" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="90d">Last 90 days</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" onClick={exportReport}>
            <ArrowDownToLineIcon />
            Export CSV
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 @xl/main:grid-cols-2 @5xl/main:grid-cols-4">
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
              <CardTitle className="text-2xl leading-none font-semibold tracking-tight tabular-nums @[250px]/card:text-3xl">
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
        <CardHeader>
          <CardTitle>Revenue over time</CardTitle>
          <CardDescription>
            Daily gross revenue for the selected {range.replace("d", "")}-day
            period
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-[280px] w-full">
            <AreaChart
              data={filteredData}
              margin={{ top: 12, right: 12, left: 0 }}
            >
              <defs>
                <linearGradient
                  id={gradientId}
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="5%"
                    stopColor="var(--color-revenue)"
                    stopOpacity={0.4}
                  />
                  <stop
                    offset="95%"
                    stopColor="var(--color-revenue)"
                    stopOpacity={0.02}
                  />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} />
              <YAxis
                tickLine={false}
                axisLine={false}
                width={64}
                tickMargin={8}
                tickFormatter={(value: number) => formatCurrency(value)}
              />
              <XAxis
                dataKey="date"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                minTickGap={28}
                tickFormatter={(value: string) =>
                  new Date(value).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                  })
                }
              />
              <ChartTooltip
                cursor={false}
                content={
                  <ChartTooltipContent
                    labelFormatter={(value) =>
                      new Date(value).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })
                    }
                    formatter={(value) => [
                      formatCurrency(Number(value)),
                      "Revenue",
                    ]}
                  />
                }
              />
              <Area
                dataKey="revenue"
                type="monotone"
                fill={`url(#${gradientId})`}
                stroke="var(--color-revenue)"
                strokeWidth={2}
              />
            </AreaChart>
          </ChartContainer>
          <div className="mt-4 grid grid-cols-2 gap-3 border-t pt-4 sm:grid-cols-3">
            <div>
              <p className="text-xs text-muted-foreground">Period revenue</p>
              <p className="mt-1 text-sm font-semibold tabular-nums">
                {formatCurrency(totalRevenue)}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Daily average</p>
              <p className="mt-1 text-sm font-semibold tabular-nums">
                {formatCurrency(averageDailyRevenue)}
              </p>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p className="text-xs text-muted-foreground">Best day</p>
              <p className="mt-1 text-sm font-semibold tabular-nums">
                {formatCurrency(bestDay.revenue)}
                <span className="ml-2 text-xs font-normal text-muted-foreground">
                  {new Date(bestDay.date).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                  })}
                </span>
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Revenue by category</CardTitle>
          <CardDescription>
            Category share of gross revenue for the selected period
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          {categoryMix.map((item) => {
            const amount = totalRevenue * (item.share / 100)

            return (
              <div key={item.name} className="space-y-2">
                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="font-medium">{item.name}</span>
                  <span className="text-right text-muted-foreground tabular-nums">
                    {formatCurrency(amount)}
                    <span className="ml-2 text-xs">({item.share}%)</span>
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-primary"
                    style={{ width: `${item.share}%` }}
                  />
                </div>
              </div>
            )
          })}
        </CardContent>
      </Card>

      <p className="text-xs text-muted-foreground">
        Preview data only. Revenue and order figures are illustrative until
        connected to live GoShop reporting data.
      </p>
    </div>
  )
}
