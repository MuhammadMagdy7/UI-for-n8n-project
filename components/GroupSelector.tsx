'use client'

import { useState, useMemo } from 'react'

interface Group {
  id: number
  name: string
  groupId: string
  country: string
  createdAt: string
  updatedAt: string
}

interface GroupSelectorProps {
  groups: Group[]
}

export default function GroupSelector({ groups }: GroupSelectorProps) {
  const [selectedGroups, setSelectedGroups] = useState<number[]>([])
  const [selectedCountry, setSelectedCountry] = useState<string>('')
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  // Get unique countries from groups
  const countries = useMemo(() => {
    const uniqueCountries = Array.from(new Set(groups.map(g => g.country)))
    return uniqueCountries.sort()
  }, [groups])

  // Filter groups by selected country
  const filteredGroups = useMemo(() => {
    if (!selectedCountry) return groups
    return groups.filter(group => group.country === selectedCountry)
  }, [groups, selectedCountry])

  const handleGroupToggle = (groupId: number) => {
    setSelectedGroups(prev => 
      prev.includes(groupId) 
        ? prev.filter(id => id !== groupId)
        : [...prev, groupId]
    )
  }

  const handleSelectAll = () => {
    if (selectedGroups.length === filteredGroups.length) {
      setSelectedGroups([])
    } else {
      setSelectedGroups(filteredGroups.map(g => g.id))
    }
  }

  const handleSendToSheets = async () => {
    if (selectedGroups.length === 0) {
      setError('Please select at least one group')
      return
    }

    setIsLoading(true)
    setError('')
    setMessage('')

    try {
      const selectedGroupData = groups.filter(g => selectedGroups.includes(g.id))
      const groupsData = selectedGroupData.map(g => ({
        groupId: g.groupId,
        name: g.name,
        country: g.country
      }))

      const response = await fetch('/api/update-sheet', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ groups: groupsData }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to update sheet')
      }

      setMessage(data.message)
      setSelectedGroups([])
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update sheet')
    } finally {
      setIsLoading(false)
    }
  }

  if (groups.length === 0) {
    return (
      <div className="bg-gradient-to-br from-white to-green-50 p-8 rounded-xl shadow-lg border border-green-200">
        <h2 className="text-3xl font-bold mb-4 text-gray-900 border-b border-green-200 pb-3">Select Groups for Google Sheets</h2>
        <div className="text-center py-8">
          <div className="text-6xl mb-4">📋</div>
          <p className="text-gray-600 text-lg font-medium">No groups available. Please add some groups first.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-gradient-to-br from-white to-green-50 p-8 rounded-xl shadow-lg border border-green-200">
      <h2 className="text-3xl font-bold mb-6 text-gray-900 border-b border-green-200 pb-3">📊 Select Groups for Google Sheets</h2>
      
      {error && (
        <div className="bg-red-50 border-l-4 border-red-400 text-red-700 px-4 py-3 rounded-r-lg mb-6 shadow-sm">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium">{error}</p>
            </div>
          </div>
        </div>
      )}

      {message && (
        <div className="bg-green-50 border-l-4 border-green-400 text-green-700 px-4 py-3 rounded-r-lg mb-6 shadow-sm">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-green-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium">{message}</p>
            </div>
          </div>
        </div>
      )}

      {/* Country Filter */}
      {countries.length > 1 && (
        <div className="mb-6 bg-blue-50 p-4 rounded-lg border border-blue-200">
          <label htmlFor="country-select" className="block text-sm font-bold text-gray-900 mb-3">
            🌍 Filter by Country:
          </label>
          <select
            id="country-select"
            value={selectedCountry}
            onChange={(e) => {
              setSelectedCountry(e.target.value)
              setSelectedGroups([]) // Clear selection when changing filter
            }}
            className="px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white shadow-sm transition-colors duration-200 text-gray-900"
          >
            <option value="" className="text-gray-500">All Countries ({groups.length} groups)</option>
            {countries.map((country) => (
              <option key={country} value={country} className="text-gray-900">
                {country} ({groups.filter(g => g.country === country).length} groups)
              </option>
            ))}
          </select>
        </div>
      )}

      <div className="mb-6 flex items-center justify-between bg-gray-50 p-4 rounded-lg border border-gray-200">
        <label className="flex items-center cursor-pointer">
          <input
            type="checkbox"
            checked={selectedGroups.length === filteredGroups.length && filteredGroups.length > 0}
            onChange={handleSelectAll}
            className="mr-3 h-5 w-5 text-blue-600 focus:ring-blue-500 rounded border-2 border-gray-300"
          />
          <span className="text-sm font-bold text-gray-900">
            ✅ Select All ({selectedGroups.length}/{filteredGroups.length}
            {selectedCountry && ` in ${selectedCountry}`})
          </span>
        </label>

        <button
          onClick={handleSendToSheets}
          disabled={isLoading || selectedGroups.length === 0}
          className="bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-green-600 hover:to-green-700 disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
        >
          {isLoading ? (
            <div className="flex items-center">
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Sending...
            </div>
          ) : (
            '📊 Send to Google Sheets'
          )}
        </button>
      </div>

      <div className="max-h-80 overflow-y-auto border-2 border-gray-200 rounded-lg bg-white shadow-sm">
        {filteredGroups.map((group, index) => (
          <label
            key={group.id}
            className={`flex items-center p-4 border-b border-gray-100 last:border-b-0 hover:bg-blue-50 cursor-pointer transition-colors duration-150 ${
              selectedGroups.includes(group.id) ? 'bg-blue-50 border-l-4 border-l-blue-500' : ''
            } ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}
          >
            <input
              type="checkbox"
              checked={selectedGroups.includes(group.id)}
              onChange={() => handleGroupToggle(group.id)}
              className="mr-4 h-5 w-5 text-blue-600 focus:ring-blue-500 rounded border-2 border-gray-300"
            />
            <div className="flex-1">
              <div className="font-bold text-gray-900 text-lg">{group.name}</div>
              <div className="text-sm text-gray-800 font-mono bg-gray-100 rounded-md px-2 py-1 inline-block mt-1">{group.groupId}</div>
              <div className="mt-2">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r from-blue-100 to-blue-200 text-blue-800 border border-blue-300 shadow-sm">
                  🏳️ {group.country}
                </span>
              </div>
            </div>
          </label>
        ))}
      </div>

      {selectedGroups.length > 0 && (
        <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
          <div className="flex items-center">
            <svg className="h-5 w-5 text-green-400 mr-2" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
            <span className="text-sm text-green-700 font-medium">
              📊 Selected groups will be sent to Google Sheets with columns: group_id, name, country
            </span>
          </div>
        </div>
      )}
    </div>
  )
}
