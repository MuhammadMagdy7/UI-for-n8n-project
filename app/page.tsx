import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent mb-6">
            Google Sheets Group Manager
          </h1>
          <p className="text-xl text-gray-600 mb-16 max-w-3xl mx-auto">
            Manage groups and sync them with Google Sheets efficiently and easily
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Link
              href="/groups"
              className="bg-white p-8 rounded-xl shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group"
            >
              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:from-blue-200 group-hover:to-blue-300 transition-all duration-300">
                  <svg className="w-10 h-10 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors duration-300">Manage Groups</h2>
                <p className="text-gray-600 leading-relaxed">
                  Add, view, and delete groups. Each group has a name and unique ID.
                </p>
              </div>
            </Link>

            <Link
              href="/select"
              className="bg-white p-8 rounded-xl shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group"
            >
              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-green-100 to-green-200 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:from-green-200 group-hover:to-green-300 transition-all duration-300">
                  <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-green-600 transition-colors duration-300">Send to Sheets</h2>
                <p className="text-gray-600 leading-relaxed">
                  Select multiple groups and sync their IDs with Google Sheets.
                </p>
              </div>
            </Link>
          </div>

          <div className="mt-20">
            <h3 className="text-2xl font-bold text-gray-900 mb-8">Getting Started</h3>
            <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-200 max-w-3xl mx-auto text-left">
              <ol className="list-decimal list-inside space-y-4 text-gray-700 text-lg">
                <li className="flex items-start">
                  <span className="inline-block w-8 h-8 bg-blue-100 text-blue-600 rounded-full text-sm font-bold flex items-center justify-center mr-4 mt-1 flex-shrink-0">1</span>
                  <span>Configure your Google Sheets API credentials in the <code className="bg-gray-100 px-2 py-1 rounded text-sm font-mono">.env</code> file</span>
                </li>
                <li className="flex items-start">
                  <span className="inline-block w-8 h-8 bg-blue-100 text-blue-600 rounded-full text-sm font-bold flex items-center justify-center mr-4 mt-1 flex-shrink-0">2</span>
                  <span>Add your Google Sheet ID to the environment variables</span>
                </li>
                <li className="flex items-start">
                  <span className="inline-block w-8 h-8 bg-blue-100 text-blue-600 rounded-full text-sm font-bold flex items-center justify-center mr-4 mt-1 flex-shrink-0">3</span>
                  <span>Create groups with names and unique IDs</span>
                </li>
                <li className="flex items-start">
                  <span className="inline-block w-8 h-8 bg-blue-100 text-blue-600 rounded-full text-sm font-bold flex items-center justify-center mr-4 mt-1 flex-shrink-0">4</span>
                  <span>Select groups and send their IDs to Google Sheets</span>
                </li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
