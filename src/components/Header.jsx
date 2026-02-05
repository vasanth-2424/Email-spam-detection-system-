import { Mail, ScanSearch, History } from 'lucide-react'

export default function Header({ activeTab, onTabChange }) {
  return (
    <header className="bg-white border-b border-slate-200/80 shadow-soft sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Left: Logo + App name */}
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-md">
              <Mail className="w-5 h-5" strokeWidth={2.5} />
            </div>
            <div>
              <h1 className="text-lg font-semibold text-slate-800 tracking-tight">
                Spam Detection
              </h1>
              <p className="text-xs text-slate-500 -mt-0.5">Analysis Engine</p>
            </div>
          </div>

          {/* Right: Tabs */}
          <nav className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
            <button
              onClick={() => onTabChange('scanner')}
              className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                activeTab === 'scanner'
                  ? 'bg-white text-indigo-600 shadow-sm'
                  : 'text-slate-600 hover:text-slate-800 hover:bg-slate-200/60'
              }`}
            >
              <ScanSearch className="w-4 h-4" />
              Scanner
            </button>
            <button
              onClick={() => onTabChange('history')}
              className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                activeTab === 'history'
                  ? 'bg-white text-indigo-600 shadow-sm'
                  : 'text-slate-600 hover:text-slate-800 hover:bg-slate-200/60'
              }`}
            >
              <History className="w-4 h-4" />
              History
            </button>
          </nav>
        </div>
      </div>
    </header>
  )
}
