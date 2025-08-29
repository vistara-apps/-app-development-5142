import React, { useState } from 'react'
import { Plus, Search, Filter } from 'lucide-react'
import DataTable from '../components/DataTable'
import StatusBadge from '../components/StatusBadge'
import PipelineCard from '../components/PipelineCard'
import { mockPipelines } from '../data/mockData'

export default function DataPipelines() {
  const [searchTerm, setSearchTerm] = useState('')
  const [viewMode, setViewMode] = useState('cards') // 'cards' or 'table'

  const handlePipelineAction = (action, pipelineId) => {
    console.log(`Pipeline action: ${action} for pipeline ${pipelineId}`)
  }

  const columns = [
    {
      key: 'name',
      label: 'Pipeline Name',
      sortable: true,
      render: (value, row) => (
        <div>
          <p className="font-medium text-text-primary">{value}</p>
          <p className="text-sm text-text-secondary">{row.description}</p>
        </div>
      )
    },
    {
      key: 'status',
      label: 'Status',
      render: (value) => {
        const variantMap = {
          active: 'success',
          paused: 'info',
          error: 'danger'
        }
        return (
          <StatusBadge variant={variantMap[value]}>
            {value}
          </StatusBadge>
        )
      }
    },
    {
      key: 'targetFleet',
      label: 'Target Fleet',
      sortable: true
    },
    {
      key: 'lastRun',
      label: 'Last Run',
      sortable: true
    },
    {
      key: 'created',
      label: 'Created',
      sortable: true,
      render: (value) => new Date(value).toLocaleDateString()
    }
  ]

  const filteredPipelines = mockPipelines.filter(pipeline =>
    pipeline.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    pipeline.description.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-4xl font-semibold text-text-primary">Data Pipelines</h1>
          <p className="mt-2 text-text-secondary">
            Automate data ingestion and processing workflows
          </p>
        </div>
        <div className="mt-4 sm:mt-0">
          <button className="btn-primary inline-flex items-center gap-x-2">
            <Plus className="h-4 w-4" />
            Create Pipeline
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-4">
        <div className="card p-6">
          <div className="flex items-center gap-x-3">
            <div className="bg-primary-50 p-2 rounded-lg">
              <div className="w-6 h-6 bg-primary rounded-sm"></div>
            </div>
            <div>
              <p className="text-2xl font-semibold text-text-primary">
                {mockPipelines.length}
              </p>
              <p className="text-sm text-text-secondary">Total Pipelines</p>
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
                {mockPipelines.filter(p => p.status === 'active').length}
              </p>
              <p className="text-sm text-text-secondary">Active</p>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center gap-x-3">
            <div className="bg-yellow-50 p-2 rounded-lg">
              <div className="w-6 h-6 bg-yellow-500 rounded-sm"></div>
            </div>
            <div>
              <p className="text-2xl font-semibold text-text-primary">
                {mockPipelines.filter(p => p.status === 'paused').length}
              </p>
              <p className="text-sm text-text-secondary">Paused</p>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center gap-x-3">
            <div className="bg-red-50 p-2 rounded-lg">
              <div className="w-6 h-6 bg-red-500 rounded-sm"></div>
            </div>
            <div>
              <p className="text-2xl font-semibold text-text-primary">
                {mockPipelines.filter(p => p.status === 'error').length}
              </p>
              <p className="text-sm text-text-secondary">Errors</p>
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
            placeholder="Search pipelines..."
            className="input pl-10 w-full"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-x-2">
          <button className="btn-secondary inline-flex items-center gap-x-2">
            <Filter className="h-4 w-4" />
            Filters
          </button>
          <div className="flex border border-border rounded-md">
            <button
              onClick={() => setViewMode('cards')}
              className={`px-3 py-2 text-sm rounded-l-md transition-colors ${
                viewMode === 'cards' 
                  ? 'bg-primary text-white' 
                  : 'bg-surface text-text-secondary hover:text-text-primary'
              }`}
            >
              Cards
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`px-3 py-2 text-sm rounded-r-md transition-colors ${
                viewMode === 'table' 
                  ? 'bg-primary text-white' 
                  : 'bg-surface text-text-secondary hover:text-text-primary'
              }`}
            >
              Table
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      {viewMode === 'cards' ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredPipelines.map((pipeline) => (
            <PipelineCard
              key={pipeline.id}
              variant={pipeline.status}
              pipeline={pipeline}
              onAction={handlePipelineAction}
            />
          ))}
        </div>
      ) : (
        <DataTable
          columns={columns}
          data={filteredPipelines}
        />
      )}

      {filteredPipelines.length === 0 && (
        <div className="text-center py-12">
          <p className="text-text-secondary">No pipelines found matching your search.</p>
        </div>
      )}
    </div>
  )
}