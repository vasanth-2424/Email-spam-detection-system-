import { Info, ShieldCheck, AlertTriangle } from 'lucide-react'

export default function ScannerInsightsCard({ result, isScanning }) {
  const isEmpty = !result && !isScanning
  const isSpam = result?.verdict === 'spam'
  const isSafe = result?.verdict === 'safe'

  return (
    <div className="bg-white rounded-2xl shadow-soft border border-slate-200/60 overflow-hidden transition-shadow hover:shadow-soft-lg h-full flex flex-col">
      <div className="p-6 border-b border-slate-100">
        <h3 className="text-lg font-semibold text-slate-800">
          Scanner Insights
        </h3>
      </div>
      <div className="p-6 flex-1 flex flex-col items-center justify-center min-h-[280px]">
        {isScanning && (
          <div className="flex flex-col items-center gap-4 text-slate-500">
            <div className="w-12 h-12 rounded-full border-2 border-indigo-200 border-t-indigo-500 animate-spin" />
            <p className="text-sm font-medium">Analyzing...</p>
          </div>
        )}

        {isEmpty && !isScanning && (
          <>
            <div className="w-14 h-14 rounded-full bg-slate-100 flex items-center justify-center mb-4">
              <Info className="w-7 h-7 text-slate-400" />
            </div>
            <p className="text-slate-500 text-center">Waiting for input...</p>
            <p className="text-slate-400 text-sm mt-1 text-center max-w-[200px]">
              Paste email content and click Scan Message to see results
            </p>
          </>
        )}

        {result && !isScanning && (
          <div className="w-full space-y-5">
            <div className="flex flex-col items-center gap-2">
              <div
                className={`w-14 h-14 rounded-full flex items-center justify-center ${
                  isSpam ? 'bg-red-100' : 'bg-emerald-100'
                }`}
              >
                {isSpam ? (
                  <AlertTriangle className="w-7 h-7 text-red-600" />
                ) : (
                  <ShieldCheck className="w-7 h-7 text-emerald-600" />
                )}
              </div>
              <span
                className={`text-xl font-semibold ${
                  isSpam ? 'text-red-600' : 'text-emerald-600'
                }`}
              >
                {isSpam ? 'Spam' : 'Safe'}
              </span>
            </div>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between items-center py-2 px-3 rounded-lg bg-slate-50">
                <span className="text-slate-600">Risk Level</span>
                <span
                  className={`font-medium ${
                    result.riskLevel === 'High'
                      ? 'text-red-600'
                      : result.riskLevel === 'Medium'
                        ? 'text-amber-600'
                        : 'text-emerald-600'
                  }`}
                >
                  {result.riskLevel}
                </span>
              </div>
              <div className="flex justify-between items-center py-2 px-3 rounded-lg bg-slate-50">
                <span className="text-slate-600">Confidence</span>
                <span className="font-semibold text-indigo-600">
                  {result.confidence}%
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
