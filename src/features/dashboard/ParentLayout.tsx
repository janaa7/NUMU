import { useEffect, type ReactNode } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { DashboardLayout } from '../../layouts/DashboardLayout'
import { child } from './stitchPreview'

export function ParentLayout({
  children,
  header,
  active,
}: {
  children: ReactNode
  header: ReactNode
  active: 'home' | 'journey' | 'profile'
}) {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  const routes = {
    home: '/dashboard',
    journey: '/worlds/' + child.world,
    assessment: '/assessment/results',
    profile: '/settings',
  }
  return (
    <DashboardLayout
      active={active}
      onNavigate={(key) => navigate(routes[key])}
      header={header}
    >
      {children}
    </DashboardLayout>
  )
}
