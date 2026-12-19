import type { ReactNode } from 'react'
import {
  Sidebar,
  BottomNavigation,
  type NavigationProps,
} from '../components/navigation/Navigation'
export function DashboardLayout({
  children,
  header,
  ...nav
}: NavigationProps & { children: ReactNode; header?: ReactNode }) {
  return (
    <div className="flex min-h-dvh">
      <Sidebar {...nav} />
      <main className="numu-container min-w-0 flex-1 space-y-gutter-lg pt-gutter-md pb-[calc(7rem+env(safe-area-inset-bottom))] lg:pb-gutter-lg">
        {header}
        {children}
      </main>
      <BottomNavigation {...nav} />
    </div>
  )
}
