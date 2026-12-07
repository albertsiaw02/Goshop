import * as React from "react"
import {
  ArrowUpRightIcon,
  CircleHelpIcon,
  MailIcon,
  SearchIcon,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"

const helpArticles = [
  {
    category: "Orders",
    question: "Where can I review and update orders?",
    answer:
      "Open Orders from the sidebar to review order information and statuses. The dashboard currently displays sample data until it is connected to the GoShop API.",
  },
  {
    category: "Inventory",
    question: "How do I keep track of stock?",
    answer:
      "Use Inventory to review stock levels and Products to manage the catalog. Changes are not synced to a live store until the admin dashboard is connected to the GoShop API.",
  },
  {
    category: "Reports",
    question: "Can I export a sales report?",
    answer:
      "Open Reports, choose a date range, then select Export CSV. Report figures are illustrative sample data until live reporting is connected.",
  },
  {
    category: "Notifications",
    question: "Will notification preferences send alerts?",
    answer:
      "Notification preferences are saved in this browser. Email and dashboard delivery become active once the GoShop notification service is connected.",
  },
  {
    category: "Account",
    question: "Do profile changes sync across devices?",
    answer:
      "Profile details are stored in the current browser. Connect the admin profile API to synchronize them across devices.",
  },
  {
    category: "Dashboard",
    question: "Why are some figures or statuses not current?",
    answer:
      "This dashboard currently uses sample data. Connect it to the GoShop API before relying on its metrics, inventory, order statuses, or reports.",
  },
]

const quickLinks = [
  { title: "Orders", href: "#orders", description: "Review incoming orders" },
  {
    title: "Inventory",
    href: "#inventory",
    description: "Check stock levels",
  },
  {
    title: "Notification settings",
    href: "#notifications",
    description: "Choose alert preferences",
  },
]

export function HelpSection() {
  const [query, setQuery] = React.useState("")
  const normalizedQuery = query.trim().toLocaleLowerCase()
  const filteredArticles = helpArticles.filter((article) =>
    `${article.category} ${article.question} ${article.answer}`
      .toLocaleLowerCase()
      .includes(normalizedQuery)
  )

  return (
    <div className="flex flex-col gap-6 px-4 lg:px-6">
      <div className="flex flex-col gap-2">
        <Badge variant="secondary" className="w-fit rounded-full px-2.5 py-1">
          Help center
        </Badge>
        <h2 className="text-3xl font-semibold tracking-tight">Help & support</h2>
        <p className="max-w-2xl text-sm text-muted-foreground">
          Find answers to common questions about managing your GoShop store.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(280px,0.8fr)]">
        <div className="flex flex-col gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Frequently asked questions</CardTitle>
              <CardDescription>
                Search guidance for orders, inventory, reports, and settings.
              </CardDescription>
              <div className="relative mt-3">
                <SearchIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  aria-label="Search help articles"
                  className="pl-9"
                  placeholder="Search help articles"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                />
              </div>
            </CardHeader>
            <CardContent className="grid gap-3">
              {filteredArticles.map((article) => (
                <details
                  key={article.question}
                  className="group rounded-lg border px-4 py-3 open:bg-muted/30"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-medium [&::-webkit-details-marker]:hidden">
                    {article.question}
                    <span
                      aria-hidden="true"
                      className="text-lg leading-none text-muted-foreground transition-transform group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <div className="pt-3">
                    <Badge
                      variant="outline"
                      className="mb-2 rounded-full font-normal"
                    >
                      {article.category}
                    </Badge>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {article.answer}
                    </p>
                  </div>
                </details>
              ))}
              {filteredArticles.length === 0 && (
                <p className="rounded-lg border border-dashed p-6 text-center text-sm text-muted-foreground">
                  No help articles match “{query}”. Try a different search.
                </p>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="flex flex-col gap-6">
          <Card>
            <CardHeader>
              <div className="mb-1 flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <CircleHelpIcon className="size-5" />
              </div>
              <CardTitle>Quick links</CardTitle>
              <CardDescription>
                Jump straight to a dashboard section.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-2">
              {quickLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="group flex items-center justify-between gap-3 rounded-lg border p-3 transition-colors hover:bg-muted/40"
                >
                  <span className="grid gap-1">
                    <span className="text-sm font-medium">{link.title}</span>
                    <span className="text-xs text-muted-foreground">
                      {link.description}
                    </span>
                  </span>
                  <ArrowUpRightIcon className="size-4 text-muted-foreground transition-colors group-hover:text-foreground" />
                </a>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="mb-1 flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <MailIcon className="size-5" />
              </div>
              <CardTitle>Still need help?</CardTitle>
              <CardDescription>
                Contact the GoShop support team for assistance.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Include the dashboard section and a short description of the
                issue so the team can help you faster.
              </p>
              <a
                className={buttonVariants({ className: "w-full" })}
                href="mailto:support@goshop.local?subject=GoShop%20Admin%20Support"
              >
                <MailIcon />
                Contact support
              </a>
              <p className="text-xs text-muted-foreground">
                support@goshop.local
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
