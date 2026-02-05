import { AlertTriangle, ScanSearch, ShieldCheck, Send } from 'lucide-react'

export default function MailScannerCard({
  value,
  onChange,
  onScan,
  onClear,
  isScanning,
}) {
  return (
    <div className="bg-white rounded-2xl shadow-soft border border-slate-200/60 overflow-hidden transition-shadow hover:shadow-soft-lg">
      <div className="p-6 border-b border-slate-100">
        <h3 className="text-lg font-semibold text-slate-800">
          Mail Content Scanner
        </h3>
        <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mt-1">
          Input your text below
        </p>
      </div>
      <div className="p-6">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Paste the email content here..."
          className="w-full h-48 px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition-all resize-none"
          disabled={isScanning}
        />
        <div className="mt-4 flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-4 text-slate-500">
            <span className="text-sm font-medium">Heuristic Analysis Ready</span>
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-500" />
              <ScanSearch className="w-4 h-4 text-indigo-500" />
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={onClear}
              type="button"
              className="px-4 py-2.5 rounded-lg text-sm font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-300 transition-colors"
            >
              Clear
            </button>
            <button
              onClick={onScan}
              type="button"
              disabled={isScanning}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium text-white bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 shadow-md hover:shadow-lg transition-all disabled:opacity-70 disabled:cursor-not-allowed"
            >
              <Send className="w-4 h-4" />
              Scan Message
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
