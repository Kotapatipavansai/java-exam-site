import { useState } from 'react'
import Head from 'next/head'
import Image from 'next/image'

// ========================================
// CONFIGURATION - Edit these values
// ========================================
const CONFIG = {
  rollNumber: '238W1A12A0',
  studentName: 'KOTAPATI PAVAN SAI',
  passportPhotoPath: '/photos/passport.jpg',
  totalWeeks: 12,
}

export default function Home() {
  const [selectedWeek, setSelectedWeek] = useState(1)
  const weeks = Array.from({ length: CONFIG.totalWeeks }, (_, i) => i + 1)
  const pdfPath = `/pdfs/week${selectedWeek}.pdf`

  const handleWeekClick = (weekNumber) => {
    setSelectedWeek(weekNumber)
  }

  const handleWeekKeyDown = (e, weekNumber) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      setSelectedWeek(weekNumber)
    }
  }

  return (
    <>
      <Head>
        <title>{`Advanced Java Lab Record - ${CONFIG.studentName}`}</title>
        <meta name="description" content="Java exam weekly assignments PDF viewer" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="min-h-screen bg-gray-50">
        {/* Header Section */}
        <header className="bg-white shadow-sm border-b border-gray-200 print:shadow-none">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              {/* Student Info */}
              <div className="flex-1">
                <h1 className="text-2xl font-bold text-gray-900 mb-1">
                  Advanced Java Programming Lab Record
                </h1>
                <div className="text-sm text-gray-600 space-y-1">
                  <p>
                    <span className="font-semibold">Roll Number:</span>{' '}
                    <span className="text-gray-900">{CONFIG.rollNumber}</span>
                  </p>
                  <p>
                    <span className="font-semibold">Name:</span>{' '}
                    <span className="text-gray-900">{CONFIG.studentName}</span>
                  </p>
                </div>
              </div>

              {/* Passport Photo */}
              <div className="flex-shrink-0">
                <div className="w-24 h-32 border-2 border-gray-300 rounded overflow-hidden bg-gray-100" style={{width: 96, height: 128}}>
  <img
    src={CONFIG.passportPhotoPath}
    alt={`${CONFIG.studentName} passport photo`}
    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
  />
</div>

              </div>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Left Sidebar - Week List */}
            <aside className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 print:shadow-none">
                <h2 className="text-lg font-semibold text-gray-900 mb-4 pb-2 border-b border-gray-200">
                  Weekly Assignments
                </h2>
                <nav aria-label="Weekly assignments navigation">
                  <ul className="space-y-2">
                    {weeks.map((week) => {
                      const isActive = selectedWeek === week
                      return (
                        <li key={week}>
                          <button
                            onClick={() => handleWeekClick(week)}
                            onKeyDown={(e) => handleWeekKeyDown(e, week)}
                            aria-current={isActive ? 'page' : undefined}
                            className={`
                              w-full text-left px-4 py-3 rounded-md transition-colors
                              focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
                              ${
                                isActive
                                  ? 'bg-blue-600 text-white font-semibold shadow-sm'
                                  : 'bg-gray-50 text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                              }
                            `}
                          >
                            Week {week}
                          </button>
                        </li>
                      )
                    })}
                  </ul>
                </nav>
              </div>
            </aside>

            {/* Right Content - PDF Viewer */}
            <section className="lg:col-span-3">
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 print:shadow-none">
                <div className="mb-4 flex items-center justify-between">
                  <h2 className="text-xl font-semibold text-gray-900">
                    Week {selectedWeek} Assignment
                  </h2>

                  {/* Fixed download anchor */}
                  <a
                    href={pdfPath}
                    download={`week${selectedWeek}.pdf`}
                    className="inline-flex items-center px-4 py-2 bg-green-600 text-white font-medium rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-colors print:hidden"
                    aria-label={`Download Week ${selectedWeek} PDF`}
                  >
                    <svg
                      className="w-5 h-5 mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      />
                    </svg>
                    Download PDF
                  </a>
                </div>

                {/* PDF Viewer */}
                <div className="border border-gray-300 rounded-lg overflow-hidden bg-gray-100">
                  <iframe
                    src={pdfPath}
                    title={`Week ${selectedWeek} PDF Viewer`}
                    className="w-full h-[70vh] min-h-[500px]"
                    style={{ border: 'none' }}
                  />

                  {/* Fallback message if PDF doesn't display */}
                  <div className="p-4 text-center text-gray-600 text-sm">
                    <p className="mb-2">
                      If the PDF doesn't display above, you can{' '}
                      <a
                        href={pdfPath}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:text-blue-800 underline font-medium"
                      >
                        open it in a new tab
                      </a>{' '}
                      or use the Download button.
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </main>

        {/* Footer */}
        <footer className="mt-8 py-4 text-center text-sm text-gray-500 print:hidden">
          <p>Java Programming Exam - Weekly Assignment Viewer</p>
        </footer>
      </div>
    </>
  )
}
