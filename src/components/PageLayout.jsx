import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { 
  LayoutDashboard, 
  Users, 
  Workflow, 
  BarChart3, 
  Settings, 
  Menu,
  X,
  Bot
} from 'lucide-react'

const navigation = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Agent Fleets', href: '/fleets', icon: Users },
  { name: 'Data Pipelines', href: '/pipelines', icon: Workflow },
  { name: 'Monitoring', href: '/monitoring', icon: BarChart3 },
]

export default function PageLayout({ children, variant = 'default' }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="fixed inset-0 bg-black/20" onClick={() => setSidebarOpen(false)} />
          <div className="fixed inset-y-0 left-0 z-50 w-72 bg-surface shadow-lg">
            <SidebarContent onItemClick={() => setSidebarOpen(false)} currentPath={location.pathname} />
          </div>
        </div>
      )}

      {/* Desktop sidebar */}
      {variant === 'sidebarLeft' && (
        <div className="hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:w-72 lg:flex-col">
          <SidebarContent currentPath={location.pathname} />
        </div>
      )}

      {/* Main content */}
      <div className={variant === 'sidebarLeft' ? 'lg:pl-72' : ''}>
        {/* Top nav */}
        <div className="sticky top-0 z-40 flex h-16 items-center gap-x-4 border-b border-border bg-surface px-4 shadow-sm sm:gap-x-6 sm:px-6">
          <button
            type="button"
            className="lg:hidden p-2 text-text-secondary hover:text-text-primary"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="h-6 w-6" />
          </button>

          <div className="flex items-center gap-x-3">
            <Bot className="h-8 w-8 text-primary" />
            <h1 className="text-xl font-semibold text-text-primary">AgentFlow Hub</h1>
          </div>

          <div className="flex flex-1 justify-end gap-x-4">
            <div className="flex items-center gap-x-4">
              <span className="text-sm text-text-secondary">Pro Plan</span>
              <button className="btn-primary">
                Upgrade
              </button>
            </div>
          </div>
        </div>

        {/* Page content */}
        <main className="py-8">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}

function SidebarContent({ onItemClick, currentPath }) {
  return (
    <div className="flex grow flex-col gap-y-5 overflow-y-auto border-r border-border bg-surface px-6 pb-4">
      <div className="flex h-16 shrink-0 items-center gap-x-3">
        <Bot className="h-8 w-8 text-primary" />
        <span className="text-xl font-semibold text-text-primary">AgentFlow Hub</span>
      </div>
      <nav className="flex flex-1 flex-col">
        <ul role="list" className="flex flex-1 flex-col gap-y-7">
          <li>
            <ul role="list" className="-mx-2 space-y-1">
              {navigation.map((item) => {
                const isActive = currentPath === item.href
                return (
                  <li key={item.name}>
                    <Link
                      to={item.href}
                      onClick={onItemClick}
                      className={`
                        group flex gap-x-3 rounded-md p-2 text-sm font-medium leading-6 transition-colors
                        ${isActive 
                          ? 'bg-primary text-white' 
                          : 'text-text-secondary hover:text-text-primary hover:bg-gray-50'
                        }
                      `}
                    >
                      <item.icon className="h-6 w-6 shrink-0" />
                      {item.name}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </li>
        </ul>
      </nav>
    </div>
  )
}