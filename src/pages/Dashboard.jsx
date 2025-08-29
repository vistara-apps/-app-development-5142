import React from 'react'
import { Link } from 'react-router-dom'
import { Plus, TrendingUp, Activity, Users, Workflow } from 'lucide-react'
import MonitoredMetric from '../components/MonitoredMetric'
import AgentCard from '../components/AgentCard'
import PipelineCard from '../components/PipelineCard'
import { mockMetrics, mockAgents, mockPipelines } from '../data/mockData'

export default function Dashboard() {
  const handleAgentAction = (action, agentId) => {
    console.log(`Agent action: ${action} for agent ${agentId}`)
  }

  const handlePipelineAction = (action, pipelineId) => {
    console.log(`Pipeline action: ${action} for pipeline ${pipelineId}`)
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-4xl font-semibold text-text-primary">Dashboard</h1>
          <p className="mt-2 text-text-secondary">
            Monitor and manage your AI agent infrastructure
          </p>
        </div>
        <div className="mt-4 sm:mt-0">
          <Link to="/fleets/create" className="btn-primary inline-flex items-center gap-x-2">
            <Plus className="h-4 w-4" />
            Create Fleet
          </Link>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <MonitoredMetric
          title="Total Agents"
          value={mockMetrics.totalAgents.toLocaleString()}
          trend={8.2}
        />
        <MonitoredMetric
          title="Active Agents"
          value={mockMetrics.activeAgents.toLocaleString()}
          trend={12.5}
        />
        <MonitoredMetric
          title="Success Rate"
          value={mockMetrics.successRate}
          unit="%"
          trend={2.1}
        />
        <MonitoredMetric
          title="Avg Response Time"
          value={mockMetrics.avgResponseTime}
          unit="ms"
          trend={-5.3}
        />
      </div>

      {/* Performance Charts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <MonitoredMetric
          variant="lineChart"
          title="Agent Performance Over Time"
          data={mockMetrics.agentPerformance}
        />
        <MonitoredMetric
          variant="lineChart"
          title="Processing Throughput"
          data={mockMetrics.throughput}
        />
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Recent Agents */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-medium text-text-primary">Recent Agents</h2>
            <Link to="/fleets" className="text-primary hover:text-primary-600 text-sm font-medium">
              View all
            </Link>
          </div>
          <div className="space-y-4">
            {mockAgents.slice(0, 3).map((agent) => (
              <AgentCard
                key={agent.id}
                variant={agent.status}
                agent={agent}
                onAction={handleAgentAction}
              />
            ))}
          </div>
        </div>

        {/* Recent Pipelines */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-medium text-text-primary">Recent Pipelines</h2>
            <Link to="/pipelines" className="text-primary hover:text-primary-600 text-sm font-medium">
              View all
            </Link>
          </div>
          <div className="space-y-4">
            {mockPipelines.slice(0, 3).map((pipeline) => (
              <PipelineCard
                key={pipeline.id}
                variant={pipeline.status}
                pipeline={pipeline}
                onAction={handlePipelineAction}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card p-6">
        <h2 className="text-xl font-medium text-text-primary mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Link
            to="/fleets/create"
            className="flex items-center gap-x-3 p-4 border border-border rounded-lg hover:bg-gray-50 transition-colors"
          >
            <Users className="h-8 w-8 text-primary" />
            <div>
              <p className="font-medium text-text-primary">Create Fleet</p>
              <p className="text-sm text-text-secondary">Deploy new agent fleet</p>
            </div>
          </Link>
          <Link
            to="/pipelines"
            className="flex items-center gap-x-3 p-4 border border-border rounded-lg hover:bg-gray-50 transition-colors"
          >
            <Workflow className="h-8 w-8 text-primary" />
            <div>
              <p className="font-medium text-text-primary">Setup Pipeline</p>
              <p className="text-sm text-text-secondary">Configure data pipeline</p>
            </div>
          </Link>
          <Link
            to="/monitoring"
            className="flex items-center gap-x-3 p-4 border border-border rounded-lg hover:bg-gray-50 transition-colors"
          >
            <Activity className="h-8 w-8 text-primary" />
            <div>
              <p className="font-medium text-text-primary">View Monitoring</p>
              <p className="text-sm text-text-secondary">Check performance metrics</p>
            </div>
          </Link>
          <button className="flex items-center gap-x-3 p-4 border border-border rounded-lg hover:bg-gray-50 transition-colors">
            <TrendingUp className="h-8 w-8 text-primary" />
            <div>
              <p className="font-medium text-text-primary">Upgrade Plan</p>
              <p className="text-sm text-text-secondary">Scale your operations</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  )
}