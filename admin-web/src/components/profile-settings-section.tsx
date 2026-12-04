import * as React from "react"
import {
  BadgeCheckIcon,
  MailIcon,
  PhoneIcon,
  ShieldCheckIcon,
  UserRoundIcon,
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
import { Label } from "@/components/ui/label"

export type AdminProfile = {
  fullName: string
  email: string
  phone: string
  role: string
}

export function ProfileSettingsSection({
  profile,
  onSave,
}: {
  profile: AdminProfile
  onSave: (profile: AdminProfile) => boolean
}) {
  const [form, setForm] = React.useState(profile)
  const [saveMessage, setSaveMessage] = React.useState("")
  const initials = form.fullName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("")

  function updateField(field: keyof AdminProfile, value: string) {
    setForm((current) => ({ ...current, [field]: value }))
    setSaveMessage("")
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSaveMessage(
      onSave(form)
        ? "Your profile has been saved on this device."
        : "Unable to save your profile. Check browser storage permissions and try again."
    )
  }

  function resetForm() {
    setForm(profile)
    setSaveMessage("")
  }

  return (
    <div className="flex flex-col gap-6 px-4 lg:px-6" id="settings">
      <div className="flex flex-col gap-2">
        <Badge variant="secondary" className="w-fit rounded-full px-2.5 py-1">
          Account settings
        </Badge>
        <h2 className="text-3xl font-semibold tracking-tight">
          Profile settings
        </h2>
        <p className="max-w-2xl text-sm text-muted-foreground">
          Manage the personal details used for your GoShop admin account.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(260px,0.8fr)]">
        <Card>
          <CardHeader className="border-b">
            <CardTitle>Personal information</CardTitle>
            <CardDescription>
              Keep your administrator contact details up to date.
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-5">
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="flex items-center gap-4">
                <Avatar className="size-16 rounded-2xl">
                  <AvatarFallback className="rounded-2xl bg-primary/10 text-lg font-semibold text-primary">
                    {initials || <UserRoundIcon className="size-6" />}
                  </AvatarFallback>
                </Avatar>
                <div className="space-y-1">
                  <p className="font-medium">{form.fullName || "Your profile"}</p>
                  <p className="text-sm text-muted-foreground">
                    Administrator account
                  </p>
                </div>
                <BadgeCheckIcon
                  aria-label="Administrator"
                  className="ml-auto size-5 text-primary"
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="profile-name">Full name</Label>
                  <Input
                    id="profile-name"
                    autoComplete="name"
                    value={form.fullName}
                    onChange={(event) =>
                      updateField("fullName", event.target.value)
                    }
                    placeholder="Your full name"
                    required
                    maxLength={100}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="profile-email">Email address</Label>
                  <div className="relative">
                    <MailIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="profile-email"
                      className="pl-9"
                      type="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={(event) =>
                        updateField("email", event.target.value)
                      }
                      placeholder="you@example.com"
                      required
                      maxLength={254}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="profile-phone">Phone number</Label>
                  <div className="relative">
                    <PhoneIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="profile-phone"
                      className="pl-9"
                      type="tel"
                      autoComplete="tel"
                      value={form.phone}
                      onChange={(event) =>
                        updateField("phone", event.target.value)
                      }
                      placeholder="Add a phone number"
                      maxLength={32}
                    />
                  </div>
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="profile-role">Account role</Label>
                  <Input id="profile-role" value={form.role} readOnly />
                  <p className="text-xs text-muted-foreground">
                    Your account role is managed by your GoShop administrator.
                  </p>
                </div>
              </div>

              <div className="flex flex-col-reverse gap-3 border-t pt-5 sm:flex-row sm:items-center sm:justify-between">
                <p
                  aria-live="polite"
                  className="min-h-5 text-sm text-muted-foreground"
                >
                  {saveMessage}
                </p>
                <div className="flex justify-end gap-2">
                  <Button type="button" variant="outline" onClick={resetForm}>
                    Reset
                  </Button>
                  <Button type="submit">Save changes</Button>
                </div>
              </div>
            </form>
          </CardContent>
        </Card>

        <Card className="h-fit">
          <CardHeader>
            <div className="mb-1 flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <ShieldCheckIcon className="size-5" />
            </div>
            <CardTitle>Account overview</CardTitle>
            <CardDescription>
              Details about your access to the admin dashboard.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between gap-3 border-t pt-4 text-sm">
              <span className="text-muted-foreground">Role</span>
              <span className="font-medium">{form.role}</span>
            </div>
            <div className="flex items-center justify-between gap-3 text-sm">
              <span className="text-muted-foreground">Account status</span>
              <Badge className="rounded-full">Active</Badge>
            </div>
            <p className="rounded-lg bg-muted/60 p-3 text-xs leading-relaxed text-muted-foreground">
              Profile changes are stored in this browser. Connect the admin
              profile API to sync these details across devices.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
