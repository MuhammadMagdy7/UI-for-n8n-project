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

interface GroupListProps {
  groups: Group[]
  onDeleteGroup: (id: number) => void
}

export default function GroupList({ groups, onDeleteGroup }: GroupListProps) {
  const [selectedCountry, setSelectedCountry] = useState<string>('')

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

  const handleDelete = async (id: number) => {
    if (confirm('Are you sure you want to delete this group?')) {
      await onDeleteGroup(id)
    }
  }

  if (groups.length === 0) {
    return (
      <div className="bg-gradient-to-br from-white to-gray-50 p-8 rounded-xl shadow-lg border border-gray-200">
        <h2 className="text-3xl font-bold mb-4 text-gray-900 border-b border-gray-200 pb-3">Groups</h2>
        <div className="text-center py-8">
          <div className="text-6xl mb-4">📊</div>
          <p className="text-gray-600 text-lg font-medium">No groups found. Add your first group above.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-gradient-to-br from-white to-gray-50 p-8 rounded-xl shadow-lg border border-gray-200">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-gray-900 border-b border-blue-200 pb-2">
          Groups ({filteredGroups.length})
        </h2>
        
        {countries.length > 1 && (
          <div className="flex items-center gap-3">
            <label htmlFor="country-filter" className="text-sm font-bold text-gray-900">
              🌍 Filter by country:
            </label>
            <select
              id="country-filter"
              value={selectedCountry}
              onChange={(e) => setSelectedCountry(e.target.value)}
              className="px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white shadow-sm transition-colors duration-200 text-gray-900"
            >
              <option value="" className="text-gray-500">All Countries</option>
              {countries.map((country) => (
                <option key={country} value={country} className="text-gray-900">
                  {country}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>
      
      <div className="overflow-x-auto bg-white rounded-lg shadow-sm border border-gray-200">
        <table className="min-w-full table-auto">
          <thead>
            <tr className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-blue-200">
              <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">📝 Name</th>
              <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">🆔 Group ID</th>
              <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">🌍 Country</th>
              <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">📅 Created</th>
              <th className="px-6 py-4 text-center text-sm font-bold text-gray-900">⚡ Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filteredGroups.map((group, index) => (
              <tr key={group.id} className={`hover:bg-blue-50 transition-colors duration-150 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                <td className="px-6 py-4 text-sm font-bold text-gray-900 text-left">{group.name}</td>
                <td className="px-6 py-4 text-sm text-gray-800 font-mono bg-gray-100 rounded-md mx-1 px-2 py-1 inline-block text-left">{group.groupId}</td>
                <td className="px-6 py-4 text-sm text-left">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r from-blue-100 to-blue-200 text-blue-800 border border-blue-300 shadow-sm">
                    🏳️ {group.country}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-700 font-medium text-left">
                  {new Date(group.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric'
                  })}
                </td>
                <td className="px-6 py-4 text-sm text-center">
                  <button
                    onClick={() => handleDelete(group.id)}
                    className="text-red-600 hover:text-red-800 font-bold bg-red-50 hover:bg-red-100 px-4 py-2 rounded-lg border border-red-200 transition-colors duration-200 shadow-sm hover:shadow-md"
                  >
                    🗑️ Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
