'use client'

import { useState } from 'react'

interface Group {
  id: number
  name: string
  groupId: string
  country: string
  createdAt: string
  updatedAt: string
}

interface AddGroupFormProps {
  onGroupAdded: (group: Group) => void
}

export default function AddGroupForm({ onGroupAdded }: AddGroupFormProps) {
  const [name, setName] = useState('')
  const [groupId, setGroupId] = useState('')
  const [country, setCountry] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [isCustomCountry, setIsCustomCountry] = useState(false)
  const [customCountry, setCustomCountry] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const countries = [
    // أوروبا
    { code: 'UK', name: 'United Kingdom' },
    { code: 'DE', name: 'Germany' },
    { code: 'FR', name: 'France' },
    { code: 'IT', name: 'Italy' },
    { code: 'ES', name: 'Spain' },
    { code: 'NL', name: 'Netherlands' },
    { code: 'BE', name: 'Belgium' },
    { code: 'AT', name: 'Austria' },
    { code: 'CH', name: 'Switzerland' },
    { code: 'SE', name: 'Sweden' },
    { code: 'NO', name: 'Norway' },
    { code: 'DK', name: 'Denmark' },
    { code: 'FI', name: 'Finland' },
    { code: 'PL', name: 'Poland' },
    { code: 'CZ', name: 'Czech Republic' },
    { code: 'PT', name: 'Portugal' },
    { code: 'GR', name: 'Greece' },
    { code: 'HU', name: 'Hungary' },
    { code: 'RO', name: 'Romania' },
    { code: 'BG', name: 'Bulgaria' },
    { code: 'HR', name: 'Croatia' },
    { code: 'SK', name: 'Slovakia' },
    { code: 'SI', name: 'Slovenia' },
    { code: 'LT', name: 'Lithuania' },
    { code: 'LV', name: 'Latvia' },
    { code: 'EE', name: 'Estonia' },
    { code: 'IE', name: 'Ireland' },
    { code: 'LU', name: 'Luxembourg' },
    { code: 'MT', name: 'Malta' },
    { code: 'CY', name: 'Cyprus' },
    
    // أمريكا الشمالية
    { code: 'US', name: 'United States' },
    { code: 'CA', name: 'Canada' },
    { code: 'MX', name: 'Mexico' },
    
    // دول أخرى مهمة
    { code: 'AU', name: 'Australia' },
    { code: 'NZ', name: 'New Zealand' },
    { code: 'JP', name: 'Japan' },
    { code: 'KR', name: 'South Korea' },
    { code: 'SG', name: 'Singapore' },
    { code: 'AE', name: 'United Arab Emirates' },
    { code: 'SA', name: 'Saudi Arabia' },
    { code: 'EG', name: 'Egypt' },
    { code: 'TR', name: 'Turkey' },
    { code: 'IL', name: 'Israel' },
    { code: 'IN', name: 'India' },
    { code: 'CN', name: 'China' },
    { code: 'BR', name: 'Brazil' },
    { code: 'AR', name: 'Argentina' },
    { code: 'ZA', name: 'South Africa' },
  ]

  // فلترة الدول حسب البحث
  const filteredCountries = countries.filter(country =>
    country.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    country.code.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    // تحديد كود البلد المناسب
    const finalCountry = isCustomCountry ? customCountry.toUpperCase() : country

    if (!finalCountry) {
      setError('Please select or enter a country')
      setIsLoading(false)
      return
    }

    // إضافة @g.us إلى نهاية رقم المجموعة إذا لم يكن موجوداً
    let finalGroupId = groupId.trim()
    if (!finalGroupId.endsWith('@g.us')) {
      finalGroupId = finalGroupId + '@g.us'
    }

    try {
      const response = await fetch('/api/groups', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, groupId: finalGroupId, country: finalCountry }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to add group')
      }

      onGroupAdded(data)
      setName('')
      setGroupId('')
      setCountry('')
      setCustomCountry('')
      setSearchTerm('')
      setIsCustomCountry(false)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add group')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-gradient-to-br from-white to-blue-50 p-8 rounded-xl shadow-lg border border-blue-100">
      <h2 className="text-3xl font-bold mb-6 text-gray-900 border-b border-blue-200 pb-3">Add New Group</h2>
      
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

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <label htmlFor="name" className="block text-sm font-bold text-gray-900 mb-2">
            Group Name
          </label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200 bg-white shadow-sm text-gray-900 placeholder-gray-500"
            placeholder="Enter group name"
            required
          />
        </div>

        <div>
          <label htmlFor="groupId" className="block text-sm font-bold text-gray-900 mb-2">
            Group ID
          </label>
          <input
            type="text"
            id="groupId"
            value={groupId}
            onChange={(e) => setGroupId(e.target.value)}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200 bg-white shadow-sm text-gray-900 placeholder-gray-500"
            placeholder="Enter group ID (e.g., 1234567890)"
            required
          />
          <p className="text-xs text-gray-600 mt-1">
            💡 "@g.us" will be added automatically
          </p>
        </div>

        <div>
          <label htmlFor="country" className="block text-sm font-bold text-gray-900 mb-2">
            Country
          </label>
          
          <div className="space-y-3">
            {/* Toggle between predefined and custom country */}
            <div className="flex items-center space-x-6 bg-gray-50 p-3 rounded-lg">
              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  checked={!isCustomCountry}
                  onChange={() => setIsCustomCountry(false)}
                  className="mr-2 w-4 h-4 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-sm font-bold text-gray-900">Choose from list</span>
              </label>
              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  checked={isCustomCountry}
                  onChange={() => setIsCustomCountry(true)}
                  className="mr-2 w-4 h-4 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-sm font-bold text-gray-900">Add new country</span>
              </label>
            </div>

            {!isCustomCountry ? (
              <div className="space-y-3">
                {/* Search input */}
                <input
                  type="text"
                  placeholder="🔍 Search countries..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200 bg-white shadow-sm text-sm text-gray-900 placeholder-gray-500"
                />
                
                {/* Country dropdown */}
                <select
                  id="country"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200 bg-white shadow-sm text-gray-900"
                  required={!isCustomCountry}
                >
                  <option value="" className="text-gray-500">Select a country</option>
                  {filteredCountries.map((c) => (
                    <option key={c.code} value={c.code} className="text-gray-900">
                      {c.code} - {c.name}
                    </option>
                  ))}
                </select>
                
                {searchTerm && filteredCountries.length === 0 && (
                  <p className="text-sm text-amber-600 bg-amber-50 p-2 rounded-lg border border-amber-200">
                    ⚠️ No countries found. Try the "Add new country" option.
                  </p>
                )}
              </div>
            ) : (
              <div>
                <input
                  type="text"
                  placeholder="Enter country code (e.g., XX)"
                  value={customCountry}
                  onChange={(e) => setCustomCountry(e.target.value.toUpperCase())}
                  maxLength={3}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200 bg-white shadow-sm text-gray-900 placeholder-gray-500"
                  required={isCustomCountry}
                />
                <p className="text-xs text-gray-700 mt-2 bg-blue-50 p-2 rounded border border-blue-200">
                  💡 Enter a 2-3 letter country code (e.g., XX for your country)
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="mt-6 w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-600 hover:to-blue-700 disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
      >
        {isLoading ? (
          <div className="flex items-center justify-center">
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Adding...
          </div>
        ) : (
          '✨ Add Group'
        )}
      </button>
    </form>
  )
}
