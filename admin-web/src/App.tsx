import * as React from "react"

import { AppSidebar } from "@/components/app-sidebar"
import { InventorySection } from "@/components/inventory-section"
import { HelpSection } from "@/components/help-section"
import { NotificationSettingsSection } from "@/components/notification-settings-section"
import { OrdersSection } from "@/components/orders-section"
import { OverviewSection } from "@/components/overview-section"
import { ProductsSection } from "@/components/products-section"
import {
  ProfileSettingsSection,
  type AdminProfile,
} from "@/components/profile-settings-section"
import { ReportsSection } from "@/components/reports-section"
import { SalesSection } from "@/components/sales-section"
import { SiteHeader } from "@/components/site-header"
import { UsersSection } from "@/components/users-section"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"
import { getSectionFromHash, type Section } from "@/lib/sections"

const defaultProfile: AdminProfile = {
  fullName: "Store Admin",
  email: "admin@goshop.local",
  phone: "",
  role: "Administrator",
}

const profileStorageKey = "goshop-admin-profile"

function isAdminProfile(value: unknown): value is AdminProfile {
  return (
    typeof value === "object" &&
    value !== null &&
    "fullName" in value &&
    typeof value.fullName === "string" &&
    "email" in value &&
    typeof value.email === "string" &&
    "phone" in value &&
    typeof value.phone === "string" &&
    "role" in value &&
    typeof value.role === "string"
  )
}

function loadProfile(): AdminProfile {
  try {
    const storedProfile = window.localStorage.getItem(profileStorageKey)
    if (storedProfile === null) {
      return defaultProfile
    }

    const parsedProfile: unknown = JSON.parse(storedProfile)
    if (isAdminProfile(parsedProfile)) {
      return parsedProfile
    }

    console.error("Saved GoShop admin profile has an invalid format.")
  } catch (error) {
    console.error("Unable to load the saved GoShop admin profile.", error)
  }

  return defaultProfile
}

export function App() {
  const [activeSection, setActiveSection] = React.useState<Section>(() =>
    getSectionFromHash(window.location.hash)
  )
  const [profile, setProfile] = React.useState<AdminProfile>(loadProfile)

  function saveProfile(nextProfile: AdminProfile) {
    try {
      window.localStorage.setItem(
        profileStorageKey,
        JSON.stringify(nextProfile)
      )
      setProfile(nextProfile)
      return true
    } catch (error) {
      console.error("Unable to save the GoShop admin profile.", error)
      return false
    }
  }

  React.useEffect(() => {
    const handleHashChange = () =>
      setActiveSection(getSectionFromHash(window.location.hash))

    window.addEventListener("hashchange", handleHashChange)
    return () => window.removeEventListener("hashchange", handleHashChange)
  }, [])

  return (
    <SidebarProvider>
      <AppSidebar activeSection={activeSection} profile={profile} />
      <SidebarInset>
        <SiteHeader />
        <main className="@container/main flex min-h-0 flex-1 flex-col gap-6 py-6">
          {activeSection === "overview" && <OverviewSection />}
          {activeSection === "orders" && <OrdersSection />}
          {activeSection === "sales" && <SalesSection />}
          {activeSection === "inventory" && <InventorySection />}
          {activeSection === "products" && <ProductsSection />}
          {activeSection === "users" && <UsersSection />}
          {activeSection === "reports" && <ReportsSection />}
          {activeSection === "settings" && (
            <ProfileSettingsSection
              profile={profile}
              onSave={saveProfile}
            />
          )}
          {activeSection === "notifications" && <NotificationSettingsSection />}
          {activeSection === "help" && <HelpSection />}
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}

export default App
