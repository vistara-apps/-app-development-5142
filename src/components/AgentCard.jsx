import React from 'react'
import { clsx } from 'clsx'
import { Bot, MoreVertical, Play, Pause, Trash2 } from 'lucide-react'
import StatusBadge from './StatusBadge'
import ActionMenu from './ActionMenu'

const variantStyles = {
  active: {
    border: 'border-green-200',
    icon: 'text-green-600',
    bg: 'bg-green-50'
  },
  inactive: {
    border: 'border-gray-200',
    icon: 'text-gray-400',
    bg: 'bg-gray-50'
  },
  deploying: {
    border: 'border-yellow-200',
    icon: 'text-yellow-600',
    bg: 'bg-yellow-50'
  }
}

export default function AgentCard({ variant = 'active', agent, onAction }) {
  const styles = variantStyles[variant]
  
  const menuItems = [
    { 
      label: variant === 'active' ? 'Pause' : 'Start', 
      icon: variant === 'active' ? Pause : Play,
      action: () => onAction('toggle', agent.id)
    },
    { 
      label: 'Delete', 
      icon: Trash2, 
      action: () => onAction('delete', agent.id),
      destructive: true
    }
  ]

  const getStatusVariant = () => {
    switch (variant) {
      case 'active': return 'success'
      case 'deploying': return 'warning'
      case 'inactive': return 'info'
      default: return 'info'
    }
  }

  return (
    <div className={clsx(
      'card p-6 transition-all hover:shadow-md',
      styles.border
    )}>
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-x-3">
          <div className={clsx('rounded-lg p-2', styles.bg)}>
            <Bot className={clsx('h-6 w-6', styles.icon)} />
          </div>
          <div>
            <h3 className="text-base font-medium text-text-primary">{agent.name}</h3>
            <p className="text-sm text-text-secondary">{agent.type}</p>
          </div>
        </div>
        <ActionMenu items={menuItems}>
          <button className="p-1 hover:bg-gray-100 rounded">
            <MoreVertical className="h-4 w-4 text-text-secondary" />
          </button>
        </ActionMenu>
      </div>
      
      <div className="mt-4 flex items-center justify-between">
        <StatusBadge variant={getStatusVariant()}>
          {variant}
        </StatusBadge>
        <div className="text-right">
          <p className="text-sm text-text-secondary">Last updated</p>
          <p className="text-xs text-text-secondary">{agent.lastUpdated}</p>
        </div>
      </div>

      {variant === 'deploying' && (
        <div className="mt-4">
          <div className="bg-gray-200 rounded-full h-2">
            <div className="bg-primary h-2 rounded-full animate-pulse" style={{ width: '60%' }} />
          </div>
          <p className="text-xs text-text-secondary mt-1">Deploying...</p>
        </div>
      )}
    </div>
  )
}