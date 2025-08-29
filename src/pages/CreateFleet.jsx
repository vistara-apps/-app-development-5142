import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Bot, Settings, Workflow } from 'lucide-react'

const agentTypes = [
  {
    id: 'data_processor',
    name: 'Data Processor',
    description: 'Specialized in processing and transforming large datasets',
    icon: Bot,
    capabilities: ['Data cleaning', 'Format conversion', 'Batch processing']
  },
  {
    id: 'content_analyzer',
    name: 'Content Analyzer',
    description: 'Advanced text and content analysis and summarization',
    icon: Settings,
    capabilities: ['Sentiment analysis', 'Topic extraction', 'Summarization']
  },
  {
    id: 'workflow_automator',
    name: 'Workflow Automator',
    description: 'Automates complex business workflows and processes',
    icon: Workflow,
    capabilities: ['Process automation', 'Task coordination', 'Error handling']
  }
]

export default function CreateFleet() {
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    agentType: '',
    agentCount: 10,
    configuration: {
      batchSize: 1000,
      timeout: 30,
      retryAttempts: 3
    }
  })

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleConfigChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      configuration: {
        ...prev.configuration,
        [field]: value
      }
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Here you would normally submit to your API
    console.log('Creating fleet:', formData)
    // Redirect to fleets page
    navigate('/fleets')
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-x-4">
        <button
          onClick={() => navigate('/fleets')}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="h-5 w-5 text-text-secondary" />
        </button>
        <div>
          <h1 className="text-4xl font-semibold text-text-primary">Create Agent Fleet</h1>
          <p className="mt-2 text-text-secondary">
            Deploy a new fleet of specialized AI agents
          </p>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="flex items-center gap-x-4 p-6 bg-surface border border-border rounded-lg">
        {[1, 2, 3].map((stepNumber) => (
          <div key={stepNumber} className="flex items-center">
            <div className={`
              w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium
              ${step >= stepNumber 
                ? 'bg-primary text-white' 
                : 'bg-gray-200 text-text-secondary'
              }
            `}>
              {stepNumber}
            </div>
            <span className={`ml-2 text-sm ${step >= stepNumber ? 'text-text-primary' : 'text-text-secondary'}`}>
              {stepNumber === 1 && 'Basic Info'}
              {stepNumber === 2 && 'Agent Type'}
              {stepNumber === 3 && 'Configuration'}
            </span>
            {stepNumber < 3 && (
              <div className={`w-8 h-px mx-4 ${step > stepNumber ? 'bg-primary' : 'bg-gray-200'}`} />
            )}
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Step 1: Basic Information */}
        {step === 1 && (
          <div className="card p-6 space-y-6">
            <h2 className="text-xl font-medium text-text-primary">Basic Information</h2>
            
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Fleet Name
              </label>
              <input
                type="text"
                className="input w-full"
                placeholder="e.g., Financial Data Processing Fleet"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Description
              </label>
              <textarea
                className="input w-full h-24 resize-none"
                placeholder="Describe what this fleet will be used for..."
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Number of Agents
              </label>
              <input
                type="number"
                className="input w-32"
                min="1"
                max="1000"
                value={formData.agentCount}
                onChange={(e) => handleInputChange('agentCount', parseInt(e.target.value))}
                required
              />
              <p className="text-sm text-text-secondary mt-1">
                You can scale this later if needed
              </p>
            </div>
          </div>
        )}

        {/* Step 2: Agent Type Selection */}
        {step === 2 && (
          <div className="card p-6 space-y-6">
            <h2 className="text-xl font-medium text-text-primary">Select Agent Type</h2>
            
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {agentTypes.map((type) => {
                const Icon = type.icon
                return (
                  <div
                    key={type.id}
                    className={`
                      border-2 rounded-lg p-6 cursor-pointer transition-all
                      ${formData.agentType === type.id 
                        ? 'border-primary bg-primary-50' 
                        : 'border-border hover:border-gray-300'
                      }
                    `}
                    onClick={() => handleInputChange('agentType', type.id)}
                  >
                    <div className="flex items-center gap-x-3 mb-4">
                      <Icon className="h-8 w-8 text-primary" />
                      <h3 className="font-medium text-text-primary">{type.name}</h3>
                    </div>
                    <p className="text-sm text-text-secondary mb-4">{type.description}</p>
                    <div className="space-y-1">
                      {type.capabilities.map((capability, index) => (
                        <div key={index} className="flex items-center gap-x-2">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                          <span className="text-xs text-text-secondary">{capability}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* Step 3: Configuration */}
        {step === 3 && (
          <div className="card p-6 space-y-6">
            <h2 className="text-xl font-medium text-text-primary">Agent Configuration</h2>
            
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Batch Size
                </label>
                <input
                  type="number"
                  className="input w-full"
                  value={formData.configuration.batchSize}
                  onChange={(e) => handleConfigChange('batchSize', parseInt(e.target.value))}
                />
                <p className="text-sm text-text-secondary mt-1">
                  Number of items processed per batch
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Timeout (seconds)
                </label>
                <input
                  type="number"
                  className="input w-full"
                  value={formData.configuration.timeout}
                  onChange={(e) => handleConfigChange('timeout', parseInt(e.target.value))}
                />
                <p className="text-sm text-text-secondary mt-1">
                  Maximum processing time per task
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Retry Attempts
                </label>
                <input
                  type="number"
                  className="input w-full"
                  min="0"
                  max="10"
                  value={formData.configuration.retryAttempts}
                  onChange={(e) => handleConfigChange('retryAttempts', parseInt(e.target.value))}
                />
                <p className="text-sm text-text-secondary mt-1">
                  Number of retries on failure
                </p>
              </div>
            </div>

            {/* Summary */}
            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="font-medium text-text-primary mb-2">Fleet Summary</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-text-secondary">Name:</span>
                  <span className="ml-2 text-text-primary">{formData.name}</span>
                </div>
                <div>
                  <span className="text-text-secondary">Agent Count:</span>
                  <span className="ml-2 text-text-primary">{formData.agentCount}</span>
                </div>
                <div>
                  <span className="text-text-secondary">Type:</span>
                  <span className="ml-2 text-text-primary">
                    {agentTypes.find(t => t.id === formData.agentType)?.name}
                  </span>
                </div>
                <div>
                  <span className="text-text-secondary">Batch Size:</span>
                  <span className="ml-2 text-text-primary">{formData.configuration.batchSize}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex justify-between">
          <div>
            {step > 1 && (
              <button
                type="button"
                onClick={() => setStep(step - 1)}
                className="btn-secondary"
              >
                Previous
              </button>
            )}
          </div>
          
          <div className="flex gap-x-3">
            {step < 3 ? (
              <button
                type="button"
                onClick={() => setStep(step + 1)}
                className="btn-primary"
                disabled={
                  (step === 1 && (!formData.name || !formData.description)) ||
                  (step === 2 && !formData.agentType)
                }
              >
                Next
              </button>
            ) : (
              <button
                type="submit"
                className="btn-primary"
              >
                Deploy Fleet
              </button>
            )}
          </div>
        </div>
      </form>
    </div>
  )
}