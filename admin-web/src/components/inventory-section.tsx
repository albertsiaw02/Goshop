import * as React from "react"
import {
  AlertTriangleIcon,
  BoxesIcon,
  PackageCheckIcon,
  PackageXIcon,
  SearchIcon,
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

const inventoryItems = [
  { sku: "PRD-1001", name: "Fresh tomatoes", category: "Fresh produce", stock: 42, unit: "kg", reorderLevel: 20 },
  { sku: "PRD-1002", name: "Jasmine rice", category: "Pantry staples", stock: 18, unit: "bags", reorderLevel: 24 },
  { sku: "PRD-1003", name: "Whole milk", category: "Dairy & chilled", stock: 0, unit: "cartons", reorderLevel: 18 },
  { sku: "PRD-1004", name: "Ripe plantain", category: "Fresh produce", stock: 12, unit: "bunches", reorderLevel: 16 },
  { sku: "PRD-1005", name: "Cooking oil", category: "Pantry staples", stock: 35, unit: "bottles", reorderLevel: 15 },
  { sku: "PRD-1006", name: "Brown eggs", category: "Dairy & chilled", stock: 8, unit: "trays", reorderLevel: 12 },
  { sku: "PRD-1007", name: "Red onions", category: "Fresh produce", stock: 27, unit: "kg", reorderLevel: 15 },
  { sku: "PRD-1008", name: "Wheat bread", category: "Bakery", stock: 6, unit: "loaves", reorderLevel: 10 },
  { sku: "PRD-1009", name: "Bottled water", category: "Drinks", stock: 54, unit: "packs", reorderLevel: 20 },
]

type StockFilter = "all" | "in-stock" | "low-stock" | "out-of-stock"

function getStockStatus(stock: number, reorderLevel: number) {
  if (stock === 0) return "out-of-stock"
  if (stock <= reorderLevel) return "low-stock"
  return "in-stock"
}

function StockStatus({ status }: { status: ReturnType<typeof getStockStatus> }) {
  const styles = {
    "in-stock": "border-primary/20 bg-primary/5 text-primary",
    "low-stock":
      "border-amber-500/20 bg-amber-500/5 text-amber-700 dark:text-amber-400",
    "out-of-stock":
      "border-destructive/20 bg-destructive/5 text-destructive",
  }
  const labels = {
    "in-stock": "In stock",
    "low-stock": "Low stock",
    "out-of-stock": "Out of stock",
  }

  return (
    <Badge variant="outline" className={`font-normal ${styles[status]}`}>
      {labels[status]}
    </Badge>
  )
}

export function InventorySection() {
  const [query, setQuery] = React.useState("")
  const [filter, setFilter] = React.useState<StockFilter>("all")

  const lowStockCount = inventoryItems.filter(
    (item) => getStockStatus(item.stock, item.reorderLevel) === "low-stock"
  ).length
  const outOfStockCount = inventoryItems.filter((item) => item.stock === 0).length
  const totalUnits = inventoryItems.reduce((total, item) => total + item.stock, 0)
  const filteredItems = inventoryItems.filter((item) => {
    const matchesQuery = `${item.name} ${item.sku} ${item.category}`
      .toLowerCase()
      .includes(query.trim().toLowerCase())
    const matchesFilter =
      filter === "all" || getStockStatus(item.stock, item.reorderLevel) === filter
    return matchesQuery && matchesFilter
  })

  const summary = [
    {
      title: "Products tracked",
      value: inventoryItems.length.toString(),
      detail: "Across all categories",
      icon: BoxesIcon,
      tone: "text-primary bg-primary/10",
    },
    {
      title: "Units in stock",
      value: totalUnits.toLocaleString(),
      detail: "Available to fulfill orders",
      icon: PackageCheckIcon,
      tone: "text-sky-700 bg-sky-500/10 dark:text-sky-400",
    },
    {
      title: "Low stock",
      value: lowStockCount.toString(),
      detail: "At or below reorder level",
      icon: AlertTriangleIcon,
      tone: "text-amber-700 bg-amber-500/10 dark:text-amber-400",
    },
    {
      title: "Out of stock",
      value: outOfStockCount.toString(),
      detail: "Unavailable for customers",
      icon: PackageXIcon,
      tone: "text-destructive bg-destructive/10",
    },
  ]

  return (
    <div className="flex flex-col gap-6 px-4 lg:px-6" id="inventory">
      <div className="flex flex-col gap-2">
        <Badge
          variant="secondary"
          className="w-fit rounded-full px-2.5 py-1 font-medium"
        >
          Stock management
        </Badge>
        <h2 className="text-3xl font-semibold tracking-tight">Inventory</h2>
        <p className="max-w-2xl text-sm text-muted-foreground">
          Keep track of available products and spot items that need replenishing.
        </p>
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

      {lowStockCount + outOfStockCount > 0 && (
        <div className="flex flex-col gap-3 rounded-xl border border-amber-500/20 bg-amber-500/5 p-4 sm:flex-row sm:items-center">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-700 dark:text-amber-400">
            <AlertTriangleIcon className="size-5" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium">Stock needs attention</p>
            <p className="text-sm text-muted-foreground">
              {lowStockCount} {lowStockCount === 1 ? "product is" : "products are"}{" "}
              low and {outOfStockCount}{" "}
              {outOfStockCount === 1 ? "product is" : "products are"} out of
              stock.
            </p>
          </div>
          <Button
            variant="outline"
            className="shrink-0 bg-background"
            onClick={() => setFilter("low-stock")}
          >
            Review low stock
          </Button>
        </div>
      )}

      <Card>
        <CardHeader className="gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <CardTitle>Stock levels</CardTitle>
            <CardDescription>
              Product quantities and replenishment thresholds
            </CardDescription>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row">
            <div className="relative min-w-0 sm:w-64">
              <SearchIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                aria-label="Search inventory"
                placeholder="Search products..."
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                className="pl-9"
              />
            </div>
            <Select
              value={filter}
              onValueChange={(value) => {
                if (
                  value === "all" ||
                  value === "in-stock" ||
                  value === "low-stock" ||
                  value === "out-of-stock"
                ) {
                  setFilter(value)
                }
              }}
            >
              <SelectTrigger aria-label="Filter inventory by stock status" className="w-full sm:w-40">
                <SelectValue placeholder="All stock" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All stock</SelectItem>
                <SelectItem value="in-stock">In stock</SelectItem>
                <SelectItem value="low-stock">Low stock</SelectItem>
                <SelectItem value="out-of-stock">Out of stock</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead>Product</TableHead>
                <TableHead>Category</TableHead>
                <TableHead className="min-w-44">Stock level</TableHead>
                <TableHead>Reorder at</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredItems.map((item) => {
                const status = getStockStatus(item.stock, item.reorderLevel)
                const stockWidth = `${Math.min(
                  (item.stock / (item.reorderLevel * 2)) * 100,
                  100
                )}%`

                return (
                  <TableRow key={item.sku}>
                    <TableCell>
                      <div className="font-medium">{item.name}</div>
                      <div className="text-xs text-muted-foreground">
                        {item.sku}
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {item.category}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="h-1.5 min-w-16 flex-1 overflow-hidden rounded-full bg-muted">
                          <div
                            className={`h-full rounded-full ${
                              status === "in-stock"
                                ? "bg-primary"
                                : status === "low-stock"
                                  ? "bg-amber-500"
                                  : "bg-destructive"
                            }`}
                            style={{ width: stockWidth }}
                          />
                        </div>
                        <span className="min-w-16 text-right text-sm tabular-nums">
                          {item.stock} {item.unit}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="tabular-nums">
                      {item.reorderLevel} {item.unit}
                    </TableCell>
                    <TableCell>
                      <StockStatus status={status} />
                    </TableCell>
                  </TableRow>
                )
              })}
              {filteredItems.length === 0 && (
                <TableRow>
                  <TableCell
                    colSpan={5}
                    className="h-24 text-center text-muted-foreground"
                  >
                    No inventory matches your search.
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
        Preview data only. Connect the GoShop API to display live inventory.
      </p>
    </div>
  )
}
