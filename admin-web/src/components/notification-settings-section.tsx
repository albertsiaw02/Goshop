import * as React from "react"
import { BellRingIcon, MailIcon, MonitorIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"

type NotificationPreferences = {
  channels: {
    email: boolean
    dashboard: boolean
  }
  topics: {
    orders: boolean
    inventory: boolean
    customers: boolean
    reports: boolean
  }
}

const defaultPreferences: NotificationPreferences = {
  channels: {
    email: true,
    dashboard: true,
  },
  topics: {
    orders: true,
    inventory: true,
    customers: false,
    reports: false,
  },
}

const storageKey = "goshop-admin-notification-preferences"

function isNotificationPreferences(
  value: unknown
): value is NotificationPreferences {
  if (typeof value !== "object" || value === null) {
    return false
  }

  const preferences = value as Partial<NotificationPreferences>
  return (
    typeof preferences.channels === "object" &&
    preferences.channels !== null &&
    typeof preferences.channels.email === "boolean" &&
    typeof preferences.channels.dashboard === "boolean" &&
    typeof preferences.topics === "object" &&
    preferences.topics !== null &&
    typeof preferences.topics.orders === "boolean" &&
    typeof preferences.topics.inventory === "boolean" &&
    typeof preferences.topics.customers === "boolean" &&
    typeof preferences.topics.reports === "boolean"
  )
}

function loadPreferences(): NotificationPreferences {
  try {
    const storedPreferences = window.localStorage.getItem(storageKey)
    if (storedPreferences === null) {
      return defaultPreferences
    }

    const parsedPreferences: unknown = JSON.parse(storedPreferences)
    if (isNotificationPreferences(parsedPreferences)) {
      return parsedPreferences
    }

    console.error("Saved GoShop notification preferences have an invalid format.")
  } catch (error) {
    console.error("Unable to load GoShop notification preferences.", error)
  }

  return defaultPreferences
}

function PreferenceRow({
  checked,
  description,
  label,
  onCheckedChange,
}: {
  checked: boolean
  description: string
  label: string
  onCheckedChange: (checked: boolean) => void
}) {
  const id = React.useId()

  return (
    <label
      htmlFor={id}
      className="flex cursor-pointer items-start gap-3 rounded-lg border p-4 transition-colors hover:bg-muted/40"
    >
      <Checkbox
        id={id}
        checked={checked}
        onCheckedChange={(value) => onCheckedChange(value === true)}
        className="mt-0.5"
      />
      <span className="grid gap-1">
        <span className="text-sm font-medium">{label}</span>
        <span className="text-sm leading-relaxed text-muted-foreground">
          {description}
        </span>
      </span>
    </label>
  )
}

export function NotificationSettingsSection() {
  const [preferences, setPreferences] = React.useState(loadPreferences)
  const [savedPreferences, setSavedPreferences] = React.useState(preferences)
  const [saveMessage, setSaveMessage] = React.useState("")

  function updatePreference(
    group: keyof NotificationPreferences,
    key: string,
    checked: boolean
  ) {
    setPreferences((current) => ({
      ...current,
      [group]: {
        ...current[group],
        [key]: checked,
      },
    }))
    setSaveMessage("")
  }

  function savePreferences(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    try {
      window.localStorage.setItem(storageKey, JSON.stringify(preferences))
      setSavedPreferences(preferences)
      setSaveMessage("Notification preferences saved on this device.")
    } catch (error) {
      console.error("Unable to save GoShop notification preferences.", error)
      setSaveMessage(
        "Unable to save preferences. Check browser storage permissions and try again."
      )
    }
  }

  function resetPreferences() {
    setPreferences(savedPreferences)
    setSaveMessage("")
  }

  return (
    <div className="flex flex-col gap-6 px-4 lg:px-6">
      <div className="flex flex-col gap-2">
        <Badge variant="secondary" className="w-fit rounded-full px-2.5 py-1">
          Admin preferences
        </Badge>
        <h2 className="text-3xl font-semibold tracking-tight">
          Notification settings
        </h2>
        <p className="max-w-2xl text-sm text-muted-foreground">
          Choose which GoShop updates you want to receive and where they should
          appear.
        </p>
      </div>

      <form
        className="grid gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(280px,0.8fr)]"
        onSubmit={savePreferences}
      >
        <div className="flex flex-col gap-6">
          <Card>
            <CardHeader className="border-b">
              <div className="mb-1 flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <BellRingIcon className="size-5" />
              </div>
              <CardTitle>Alert categories</CardTitle>
              <CardDescription>
                Select the activity you want to be notified about.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-3 pt-5">
              <PreferenceRow
                checked={preferences.topics.orders}
                description="New orders, cancellations, and order status changes."
                label="Orders"
                onCheckedChange={(checked) =>
                  updatePreference("topics", "orders", checked)
                }
              />
              <PreferenceRow
                checked={preferences.topics.inventory}
                description="Low-stock warnings and inventory updates."
                label="Inventory"
                onCheckedChange={(checked) =>
                  updatePreference("topics", "inventory", checked)
                }
              />
              <PreferenceRow
                checked={preferences.topics.customers}
                description="New customer accounts and customer activity."
                label="Customer activity"
                onCheckedChange={(checked) =>
                  updatePreference("topics", "customers", checked)
                }
              />
              <PreferenceRow
                checked={preferences.topics.reports}
                description="Sales summaries and scheduled report updates."
                label="Sales and reports"
                onCheckedChange={(checked) =>
                  updatePreference("topics", "reports", checked)
                }
              />
            </CardContent>
          </Card>

          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p
              aria-live="polite"
              className="min-h-5 text-sm text-muted-foreground"
            >
              {saveMessage}
            </p>
            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={resetPreferences}>
                Reset
              </Button>
              <Button type="submit">Save preferences</Button>
            </div>
          </div>
        </div>

        <Card className="h-fit">
          <CardHeader className="border-b">
            <CardTitle>Delivery channels</CardTitle>
            <CardDescription>
              Choose where enabled alerts should be delivered.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-3 pt-5">
            <PreferenceRow
              checked={preferences.channels.email}
              description="Send updates to your admin account email."
              label="Email"
              onCheckedChange={(checked) =>
                updatePreference("channels", "email", checked)
              }
            />
            <PreferenceRow
              checked={preferences.channels.dashboard}
              description="Show updates in the admin dashboard."
              label="Dashboard"
              onCheckedChange={(checked) =>
                updatePreference("channels", "dashboard", checked)
              }
            />
            <div className="mt-2 flex gap-3 rounded-lg bg-muted/60 p-4">
              <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-background text-muted-foreground">
                {preferences.channels.email ? (
                  <MailIcon className="size-4" />
                ) : (
                  <MonitorIcon className="size-4" />
                )}
              </div>
              <p className="text-xs leading-relaxed text-muted-foreground">
                These preferences are saved in this browser. Email and dashboard
                delivery require the GoShop notification service to be
                connected.
              </p>
            </div>
          </CardContent>
        </Card>
      </form>
    </div>
  )
}
