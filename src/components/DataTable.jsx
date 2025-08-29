import React, { useState } from 'react'
import { clsx } from 'clsx'
import { ChevronDown, ChevronUp } from 'lucide-react'

export default function DataTable({ 
  columns, 
  data, 
  variant = 'default',
  onRowSelect,
  selectedRows = []
}) {
  const [sortConfig, setSortConfig] = useState(null)
  
  const handleSort = (key) => {
    let direction = 'asc'
    if (sortConfig?.key === key && sortConfig.direction === 'asc') {
      direction = 'desc'
    }
    setSortConfig({ key, direction })
  }

  const sortedData = React.useMemo(() => {
    if (!sortConfig) return data
    
    return [...data].sort((a, b) => {
      const aVal = a[sortConfig.key]
      const bVal = b[sortConfig.key]
      
      if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1
      if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1
      return 0
    })
  }, [data, sortConfig])

  const isRowSelected = (rowId) => selectedRows.includes(rowId)
  
  const handleRowSelect = (rowId) => {
    if (!onRowSelect) return
    
    if (isRowSelected(rowId)) {
      onRowSelect(selectedRows.filter(id => id !== rowId))
    } else {
      onRowSelect([...selectedRows, rowId])
    }
  }

  return (
    <div className="card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-border">
          <thead className="bg-gray-50">
            <tr>
              {variant === 'selectable' && (
                <th className="w-12 px-6 py-3">
                  <input
                    type="checkbox"
                    className="rounded"
                    checked={selectedRows.length === data.length && data.length > 0}
                    onChange={(e) => {
                      if (e.target.checked) {
                        onRowSelect(data.map(row => row.id))
                      } else {
                        onRowSelect([])
                      }
                    }}
                  />
                </th>
              )}
              {columns.map((column) => (
                <th
                  key={column.key}
                  className={clsx(
                    'px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider',
                    column.sortable && 'cursor-pointer hover:bg-gray-100'
                  )}
                  onClick={() => column.sortable && handleSort(column.key)}
                >
                  <div className="flex items-center gap-x-1">
                    {column.label}
                    {column.sortable && sortConfig?.key === column.key && (
                      sortConfig.direction === 'asc' ? 
                        <ChevronUp className="h-4 w-4" /> : 
                        <ChevronDown className="h-4 w-4" />
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-surface divide-y divide-border">
            {sortedData.map((row, index) => (
              <tr 
                key={row.id || index}
                className={clsx(
                  'hover:bg-gray-50 transition-colors',
                  variant === 'selectable' && isRowSelected(row.id) && 'bg-blue-50'
                )}
              >
                {variant === 'selectable' && (
                  <td className="px-6 py-4">
                    <input
                      type="checkbox"
                      className="rounded"
                      checked={isRowSelected(row.id)}
                      onChange={() => handleRowSelect(row.id)}
                    />
                  </td>
                )}
                {columns.map((column) => (
                  <td key={column.key} className="px-6 py-4 whitespace-nowrap text-sm text-text-primary">
                    {column.render ? column.render(row[column.key], row) : row[column.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}