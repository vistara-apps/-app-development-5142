import React from 'react'
import { clsx } from 'clsx'
import { Workflow, MoreVertical, Play, Pause, Settings, Trash2 } from 'lucide-react'
import StatusBadge from './StatusBadge'
import ActionMenu from './ActionMenu'

const variantStyles = {
  active: {
    border: 'border-green-200',
    icon: 'text-green-600',
    bg: 'bg-green-50'
  },
  paused: {
    border: 'border-gray-200',
    icon: 'text-gray-400',
    bg: 'bg-gray-50'
  },
  error: {
    border: 'border-red-200',
    icon: 'text-red-600',
    bg: 'bg-red-50'
  }
}

export default function PipelineCard({ variant = 'active', pipeline, onAction }) {
  const styles = variantStyles[variant]
  
  const menuItems = [
    { 
      label: variant === 'active' ? 'Pause' : 'Start', 
      icon: variant === 'active' ? Pause : Play,
      action: () => onAction('toggle', pipeline.id)
    },
    { 
      label: 'Configure', 
      icon: Settings, 
      action: () => onAction('configure', pipeline.id)
    },
    { 
      label: 'Delete', 
      icon: Trash2, 
      action: () => onAction('delete', pipeline.id),
      destructive: true
    }
  ]

  const getStatusVariant = () => {
    switch (variant) {
      case 'active': return 'success'
      case 'error': return 'danger'
      case 'paused': return 'info'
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
            <Workflow className={clsx('h-6 w-6', styles.icon)} />
          </div>
          <div>
            <h3 className="text-base font-medium text-text-primary">{pipeline.name}</h3>
            <p className="text-sm text-text-secondary">{pipeline.description}</p>
          </div>
        </div>
        <ActionMenu items={menuItems}>
          <button className="p-1 hover:bg-gray-100 rounded">
            <MoreVertical className="h-4 w-4 text-text-secondary" />
          </button>
        </ActionMenu>
      </div>
      
      <div className="mt-4">
        <div className="flex items-center justify-between mb-3">
          <StatusBadge variant={getStatusVariant()}>
            {variant}
          </StatusBadge>
          <div className="text-right">
            <p className="text-sm text-text-secondary">Target Fleet</p>
            <p className="text-sm font-medium text-text-primary">{pipeline.targetFleet}</p>
          </div>
        </div>
        
        <div className="text-xs text-text-secondary">
          <p>Created: {pipeline.created}</p>
          {pipeline.lastRun && <p>Last run: {pipeline.lastRun}</p>}
        </div>
      </div>
    </div>
  )
}