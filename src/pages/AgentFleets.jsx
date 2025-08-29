import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Search, Filter } from 'lucide-react'
import DataTable from '../components/DataTable'
import StatusBadge from '../components/StatusBadge'
import { mockFleets } from '../data/mockData'

export default function AgentFleets() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedFleets, setSelectedFleets] = useState([])

  const columns = [
    {
      key: 'name',
      label: 'Fleet Name',
      sortable: true,
      render: (value, row) => (
        <div>
          <p className="font-medium text-text-primary">{value}</p>
          <p className="text-sm text-text-secondary">{row.description}</p>
        </div>
      )
    },
    {
      key: 'agentCount',
      label: 'Total Agents',
      sortable: true
    },
    {
      key: 'activeAgents',
      label: 'Active Agents',
      sortable: true,
      render: (value, row) => (
        <div>
          <p className="font-medium">{value}</p>
          <p className="text-xs text-text-secondary">
            {Math.round((value / row.agentCount) * 100)}% active
          </p>
        </div>
      )
    },
    {
      key: 'status',
      label: 'Status',
      render: (value) => (
        <StatusBadge variant={value === 'active' ? 'success' : 'info'}>
          {value}
        </StatusBadge>
      )
    },
    {
      key: 'created',
      label: 'Created',
      sortable: true,
      render: (value) => new Date(value).toLocaleDateString()
    }
  ]

  const filteredFleets = mockFleets.filter(fleet =>
    fleet.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    fleet.description.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-4xl font-semibold text-text-primary">Agent Fleets</h1>
          <p className="mt-2 text-text-secondary">
            Manage and deploy your AI agent fleets
          </p>
        </div>
        <div className="mt-4 sm:mt-0">
          <Link to="/fleets/create" className="btn-primary inline-flex items-center gap-x-2">
            <Plus className="h-4 w-4" />
            Create Fleet
          </Link>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        <div className="card p-6">
          <div className="flex items-center gap-x-3">
            <div className="bg-primary-50 p-2 rounded-lg">
              <div className="w-6 h-6 bg-primary rounded-sm"></div>
            </div>
            <div>
              <p className="text-2xl font-semibold text-text-primary">
                {mockFleets.length}
              </p>
              <p className="text-sm text-text-secondary">Total Fleets</p>
            </div>
          </div>
        </div>
        
        <div className="card p-6">
          <div className="flex items-center gap-x-3">
            <div className="bg-green-50 p-2 rounded-lg">
              <div className="w-6 h-6 bg-green-500 rounded-sm"></div>
            </div>
            <div>
              <p className="text-2xl font-semibold text-text-primary">
                {mockFleets.filter(f => f.status === 'active').length}
              </p>
              <p className="text-sm text-text-secondary">Active Fleets</p>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center gap-x-3">
            <div className="bg-blue-50 p-2 rounded-lg">
              <div className="w-6 h-6 bg-blue-500 rounded-sm"></div>
            </div>
            <div>
              <p className="text-2xl font-semibold text-text-primary">
                {mockFleets.reduce((sum, fleet) => sum + fleet.agentCount, 0)}
              </p>
              <p className="text-sm text-text-secondary">Total Agents</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-text-secondary" />
          <input
            type="text"
            placeholder="Search fleets..."
            className="input pl-10 w-full"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button className="btn-secondary inline-flex items-center gap-x-2">
          <Filter className="h-4 w-4" />
          Filters
        </button>
      </div>

      {/* Bulk Actions */}
      {selectedFleets.length > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-blue-800">
              {selectedFleets.length} fleet{selectedFleets.length > 1 ? 's' : ''} selected
            </p>
            <div className="flex gap-x-2">
              <button className="btn-secondary text-sm">Start Selected</button>
              <button className="btn-secondary text-sm">Stop Selected</button>
              <button className="btn-secondary text-sm text-red-600">Delete Selected</button>
            </div>
          </div>
        </div>
      )}

      {/* Fleets Table */}
      <DataTable
        variant="selectable"
        columns={columns}
        data={filteredFleets}
        selectedRows={selectedFleets}
        onRowSelect={setSelectedFleets}
      />
    </div>
  )
}