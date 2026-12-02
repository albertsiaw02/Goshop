import * as React from "react"
import {
  BadgePercentIcon,
  BoxesIcon,
  PackageIcon,
  SearchIcon,
  TagsIcon,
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

const products = [
  { sku: "PRD-0001", name: "Fresh Apples", category: "Fruits", detail: "300 g · per piece", price: 75, compareAt: 90 },
  { sku: "PRD-0002", name: "Organic Spinach", category: "Vegetables", detail: "300 g · per bundle", price: 20, compareAt: 30 },
  { sku: "PRD-0003", name: "Sweet Oranges", category: "Fruits", detail: "300 g · per piece", price: 30, compareAt: 40 },
  { sku: "PRD-0004", name: "Fresh Tomatoes", category: "Vegetables", detail: "300 g · per kg", price: 20, compareAt: 30 },
  { sku: "PRD-0005", name: "Whole Milk", category: "Dairy & Eggs", detail: "1 L", price: 1.5 },
  { sku: "PRD-0006", name: "Free-Range Eggs", category: "Dairy & Eggs", detail: "12 pcs · per dozen", price: 3.4 },
  { sku: "PRD-0007", name: "Baguette", category: "Bakery", detail: "250 g · per piece", price: 1.9 },
  { sku: "PRD-0008", name: "Chicken Breast", category: "Meat & Fish", detail: "1 kg", price: 6.5 },
  { sku: "PRD-0009", name: "Orange Juice", category: "Drinks", detail: "1 L", price: 2.6 },
  { sku: "PRD-0010", name: "Potato Chips", category: "Snacks", detail: "150 g · per bag", price: 1.8 },
]

const categories = [...new Set(products.map((product) => product.category))]

function formatCurrency(amount: number) {
  return `GH₵${amount.toFixed(2)}`
}

export function ProductsSection() {
  const [query, setQuery] = React.useState("")
  const [category, setCategory] = React.useState("all")

  const promotionalCount = products.filter(
    (product) => product.compareAt !== undefined && product.compareAt > product.price
  ).length
  const averagePrice =
    products.reduce((sum, product) => sum + product.price, 0) / products.length
  const filteredProducts = products.filter((product) => {
    const matchesQuery = `${product.name} ${product.sku} ${product.category}`
      .toLowerCase()
      .includes(query.trim().toLowerCase())
    return matchesQuery && (category === "all" || product.category === category)
  })

  const summary = [
    {
      title: "Catalog products",
      value: products.length.toString(),
      detail: "Products currently listed",
      icon: PackageIcon,
      tone: "text-primary bg-primary/10",
    },
    {
      title: "Categories",
      value: categories.length.toString(),
      detail: "Product groups represented",
      icon: TagsIcon,
      tone: "text-sky-700 bg-sky-500/10 dark:text-sky-400",
    },
    {
      title: "On promotion",
      value: promotionalCount.toString(),
      detail: "Products with a marked-down price",
      icon: BadgePercentIcon,
      tone: "text-amber-700 bg-amber-500/10 dark:text-amber-400",
    },
    {
      title: "Average price",
      value: formatCurrency(averagePrice),
      detail: "Across listed products",
      icon: BoxesIcon,
      tone: "text-violet-700 bg-violet-500/10 dark:text-violet-400",
    },
  ]

  return (
    <div className="flex flex-col gap-6 px-4 lg:px-6" id="products">
      <div className="flex flex-col gap-2">
        <Badge
          variant="secondary"
          className="w-fit rounded-full px-2.5 py-1 font-medium"
        >
          Catalog management
        </Badge>
        <h2 className="text-3xl font-semibold tracking-tight">Products</h2>
        <p className="max-w-2xl text-sm text-muted-foreground">
          Browse your product catalog, review pricing, and find items by name,
          SKU, or category.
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

      <Card>
        <CardHeader className="gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <CardTitle>Product catalog</CardTitle>
            <CardDescription>
              {filteredProducts.length} of {products.length} products
            </CardDescription>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row">
            <div className="relative min-w-0 sm:w-64">
              <SearchIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                aria-label="Search products"
                placeholder="Search products..."
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                className="pl-9"
              />
            </div>
            <Select
              value={category}
              onValueChange={(value) => value && setCategory(value)}
            >
              <SelectTrigger
                aria-label="Filter products by category"
                className="w-full sm:w-48"
              >
                <SelectValue placeholder="All categories" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All categories</SelectItem>
                {categories.map((item) => (
                  <SelectItem key={item} value={item}>
                    {item}
                  </SelectItem>
                ))}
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
                <TableHead>Price</TableHead>
                <TableHead>Pricing</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredProducts.map((product) => {
                const onPromotion =
                  product.compareAt !== undefined &&
                  product.compareAt > product.price

                return (
                  <TableRow key={product.sku}>
                    <TableCell>
                      <div className="font-medium">{product.name}</div>
                      <div className="text-xs text-muted-foreground">
                        {product.sku} <span aria-hidden="true">·</span>{" "}
                        {product.detail}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className="font-normal">
                        {product.category}
                      </Badge>
                    </TableCell>
                    <TableCell className="tabular-nums">
                      <span className="font-medium">
                        {formatCurrency(product.price)}
                      </span>
                      {onPromotion && (
                        <span className="ml-2 text-xs text-muted-foreground line-through">
                          {formatCurrency(product.compareAt)}
                        </span>
                      )}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={
                          onPromotion
                            ? "border-amber-500/20 bg-amber-500/5 font-normal text-amber-700 dark:text-amber-400"
                            : "font-normal text-muted-foreground"
                        }
                      >
                        {onPromotion ? "On promotion" : "Regular price"}
                      </Badge>
                    </TableCell>
                  </TableRow>
                )
              })}
              {filteredProducts.length === 0 && (
                <TableRow>
                  <TableCell
                    colSpan={4}
                    className="h-24 text-center text-muted-foreground"
                  >
                    No products match your search.
                    {(query || category !== "all") && (
                      <Button
                        variant="link"
                        className="ml-1"
                        onClick={() => {
                          setQuery("")
                          setCategory("all")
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
        Preview data only. Connect the GoShop API to manage the live product
        catalog.
      </p>
    </div>
  )
}
