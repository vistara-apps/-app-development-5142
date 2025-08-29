import React from 'react'
import { LineChart, Line, ResponsiveContainer, Sparklines, SparklinesLine } from 'recharts'

export default function MonitoredMetric({ variant = 'numericValue', title, value, data, trend, unit = '' }) {
  const renderContent = () => {
    switch (variant) {
      case 'lineChart':
        return (
          <div className="h-32 mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <Line 
                  type="monotone" 
                  dataKey="value" 
                  stroke="hsl(240 70% 50%)" 
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )
      
      case 'sparkline':
        return (
          <div className="mt-2">
            <Sparklines data={data?.map(d => d.value) || []}>
              <SparklinesLine style={{ stroke: "hsl(240 70% 50%)", strokeWidth: 2, fill: "none" }} />
            </Sparklines>
          </div>
        )
      
      default:
        return (
          <div className="mt-2">
            <div className="flex items-baseline gap-x-2">
              <p className="text-2xl font-semibold text-text-primary">{value}{unit}</p>
              {trend && (
                <span className={`text-sm ${trend > 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {trend > 0 ? '+' : ''}{trend}%
                </span>
              )}
            </div>
          </div>
        )
    }
  }

  return (
    <div className="card p-6">
      <h3 className="text-sm font-medium text-text-secondary">{title}</h3>
      {renderContent()}
    </div>
  )
}