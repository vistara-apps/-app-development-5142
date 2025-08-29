import React, { useState } from 'react'
import { Activity, TrendingUp, AlertTriangle, CheckCircle } from 'lucide-react'
import MonitoredMetric from '../components/MonitoredMetric'
import DataTable from '../components/DataTable'
import StatusBadge from '../components/StatusBadge'
import { mockMetrics } from '../data/mockData'

export default function Monitoring() {
  const [timeRange, setTimeRange] = useState('24h')

  // Mock recent alerts data
  const recentAlerts = [
    {
      id: '1',
      type: 'warning',
      message: 'High error rate in Financial Data Fleet',
      timestamp: '5 minutes ago',
      fleet: 'Financial Data Fleet'
    },
    {
      id: '2',
      type: 'info',
      message: 'Content Analysis Fleet scaled up automatically',
      timestamp: '1 hour ago',
      fleet: 'Content Analysis Fleet'
    },
    {
      id: '3',
      type: 'error',
      message: 'Research Pipeline connection timeout',
      timestamp: '2 hours ago',
      fleet: 'Research Fleet'
    }
  ]

  const alertColumns = [
    {
      key: 'type',
      label: 'Type',
      render: (value) => {
        const variants = {
          error: 'danger',
          warning: 'warning',
          info: 'info'
        }
        return <StatusBadge variant={variants[value]}>{value}</StatusBadge>
      }
    },
    {
      key: 'message',
      label: 'Alert Message',
      render: (value, row) => (
        <div>
          <p className="font-medium text-text-primary">{value}</p>
          <p className="text-sm text-text-secondary">{row.fleet}</p>
        </div>
      )
    },
    {
      key: 'timestamp',
      label: 'Time',
      render: (value) => <span className="text-sm text-text-secondary">{value}</span>
    }
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-4xl font-semibold text-text-primary">Monitoring</h1>
          <p className="mt-2 text-text-secondary">
            Real-time performance metrics and system health
          </p>
        </div>
        <div className="mt-4 sm:mt-0">
          <select 
            className="input"
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
          >
            <option value="1h">Last Hour</option>
            <option value="24h">Last 24 Hours</option>
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
          </select>
        </div>
      </div>

      {/* System Health Overview */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <div className="card p-6">
          <div className="flex items-center gap-x-3 mb-4">
            <CheckCircle className="h-8 w-8 text-green-500" />
            <div>
              <h3 className="font-medium text-text-primary">System Health</h3>
              <p className="text-sm text-text-secondary">Overall Status</p>
            </div>
          </div>
          <div className="flex items-center gap-x-2">
            <StatusBadge variant="success">Healthy</StatusBadge>
            <span className="text-sm text-text-secondary">99.8% uptime</span>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center gap-x-3 mb-4">
            <Activity className="h-8 w-8 text-blue-500" />
            <div>
              <h3 className="font-medium text-text-primary">Active Alerts</h3>
              <p className="text-sm text-text-secondary">Needs Attention</p>
            </div>
          </div>
          <div className="flex items-center gap-x-2">
            <span className="text-2xl font-semibold text-text-primary">3</span>
            <StatusBadge variant="warning">2 warnings</StatusBadge>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center gap-x-3 mb-4">
            <TrendingUp className="h-8 w-8 text-green-500" />
            <div>
              <h3 className="font-medium text-text-primary">Performance</h3>
              <p className="text-sm text-text-secondary">Avg Response Time</p>
            </div>
          </div>
          <div className="flex items-center gap-x-2">
            <span className="text-2xl font-semibold text-text-primary">245ms</span>
            <span className="text-sm text-green-600">-5.3%</span>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center gap-x-3 mb-4">
            <AlertTriangle className="h-8 w-8 text-yellow-500" />
            <div>
              <h3 className="font-medium text-text-primary">Error Rate</h3>
              <p className="text-sm text-text-secondary">Last 24h</p>
            </div>
          </div>
          <div className="flex items-center gap-x-2">
            <span className="text-2xl font-semibold text-text-primary">0.8%</span>
            <span className="text-sm text-red-600">+0.1%</span>
          </div>
        </div>
      </div>

      {/* Performance Metrics */}
      <div>
        <h2 className="text-2xl font-medium text-text-primary mb-6">Performance Metrics</h2>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 xl:grid-cols-3">
          <MonitoredMetric
            variant="lineChart"
            title="Success Rate Over Time"
            data={mockMetrics.agentPerformance}
          />
          <MonitoredMetric
            variant="lineChart"
            title="Processing Throughput"
            data={mockMetrics.throughput}
          />
          <MonitoredMetric
            title="Total Operations"
            value="2.4M"
            trend={15.3}
            unit=""
          />
          <MonitoredMetric
            title="Average Latency"
            value={mockMetrics.avgResponseTime}
            trend={-8.2}
            unit="ms"
          />
          <MonitoredMetric
            title="CPU Usage"
            value="67"
            trend={3.1}
            unit="%"
          />
          <MonitoredMetric
            title="Memory Usage"
            value="4.2"
            trend={-1.5}
            unit="GB"
          />
        </div>
      </div>

      {/* Fleet Performance Breakdown */}
      <div>
        <h2 className="text-2xl font-medium text-text-primary mb-6">Fleet Performance</h2>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="card p-6">
            <h3 className="font-medium text-text-primary mb-4">Financial Data Fleet</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-text-secondary">Success Rate</span>
                <span className="font-medium">98.5%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-text-secondary">Avg Response</span>
                <span className="font-medium">180ms</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-text-secondary">Active Agents</span>
                <span className="font-medium">23/25</span>
              </div>
              <StatusBadge variant="warning">High Error Rate</StatusBadge>
            </div>
          </div>

          <div className="card p-6">
            <h3 className="font-medium text-text-primary mb-4">Content Analysis Fleet</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-text-secondary">Success Rate</span>
                <span className="font-medium">99.8%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-text-secondary">Avg Response</span>
                <span className="font-medium">340ms</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-text-secondary">Active Agents</span>
                <span className="font-medium">48/50</span>
              </div>
              <StatusBadge variant="success">Healthy</StatusBadge>
            </div>
          </div>

          <div className="card p-6">
            <h3 className="font-medium text-text-primary mb-4">Research Fleet</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-text-secondary">Success Rate</span>
                <span className="font-medium">--</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-text-secondary">Avg Response</span>
                <span className="font-medium">--</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-text-secondary">Active Agents</span>
                <span className="font-medium">0/15</span>
              </div>
              <StatusBadge variant="info">Inactive</StatusBadge>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Alerts */}
      <div>
        <h2 className="text-2xl font-medium text-text-primary mb-6">Recent Alerts</h2>
        <DataTable
          columns={alertColumns}
          data={recentAlerts}
        />
      </div>
    </div>
  )
}