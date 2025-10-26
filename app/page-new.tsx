import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Google Sheets Group Manager
          </h1>
          <p className="text-xl text-gray-600 mb-12">
            Manage groups and sync them with Google Sheets
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Link
              href="/groups"
              className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow"
            >
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                  </svg>
                </div>
                <h2 className="text-2xl font-semibold text-gray-900 mb-2">Manage Groups</h2>
                <p className="text-gray-600">
                  Add, view, and delete groups. Each group has a name and unique ID.
                </p>
              </div>
            </Link>

            <Link
              href="/select"
              className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow"
            >
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <h2 className="text-2xl font-semibold text-gray-900 mb-2">Send to Sheets</h2>
                <p className="text-gray-600">
                  Select multiple groups and sync their IDs to Google Sheets.
                </p>
              </div>
            </Link>
          </div>

          <div className="mt-16 text-center">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Getting Started</h3>
            <div className="bg-white p-6 rounded-lg shadow-md max-w-2xl mx-auto text-left">
              <ol className="list-decimal list-inside space-y-2 text-gray-700">
                <li>Configure your Google Sheets API credentials in the <code className="bg-gray-100 px-1 rounded">.env</code> file</li>
                <li>Add your Google Sheet ID to the environment variables</li>
                <li>Create groups with names and unique IDs</li>
                <li>Select groups and send their IDs to Google Sheets</li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
