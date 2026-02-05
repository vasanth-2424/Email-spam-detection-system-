import { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import MailScannerCard from './components/MailScannerCard'
import ScannerInsightsCard from './components/ScannerInsightsCard'

function mockAnalyze(text) {
  // Simple heuristic: certain keywords or very short text = spam
  const lower = text.toLowerCase().trim()
  const spamKeywords = ['winner', 'congratulations', 'urgent', 'click here', 'free money', 'lottery', 'viagra', 'act now']
  const hasSpamKeyword = spamKeywords.some((k) => lower.includes(k))
  const isVeryShort = lower.split(/\s+/).filter(Boolean).length < 5
  const verdict = hasSpamKeyword || (isVeryShort && lower.length < 30) ? 'spam' : 'safe'
  const confidence = verdict === 'spam' ? 75 + Math.floor(Math.random() * 20) : 85 + Math.floor(Math.random() * 12)
  const riskLevel = verdict === 'spam' ? (confidence > 90 ? 'High' : 'Medium') : 'Low'
  return { verdict, confidence, riskLevel }
}

export default function App() {
  const [activeTab, setActiveTab] = useState('scanner')
  const [input, setInput] = useState('')
  const [result, setResult] = useState(null)
  const [isScanning, setIsScanning] = useState(false)
  const [warning, setWarning] = useState(null)

  const handleScan = () => {
    setWarning(null)
    const trimmed = input.trim()
    if (!trimmed) {
      setWarning('Please enter or paste email content before scanning.')
      return
    }
    setIsScanning(true)
    setResult(null)
    setTimeout(() => {
      setResult(mockAnalyze(trimmed))
      setIsScanning(false)
    }, 1200)
  }

  const handleClear = () => {
    setInput('')
    setResult(null)
    setWarning(null)
  }

  return (
    <div className="min-h-screen bg-slate-100/80 font-sans">
      <Header activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <Hero />
        {activeTab === 'scanner' && (
          <>
            {warning && (
              <div className="mb-4 p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-sm font-medium flex items-center gap-2">
                <span className="flex-shrink-0 w-5 h-5 rounded-full bg-amber-200 flex items-center justify-center text-amber-700 text-xs">
                  !
                </span>
                {warning}
              </div>
            )}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <MailScannerCard
                value={input}
                onChange={setInput}
                onScan={handleScan}
                onClear={handleClear}
                isScanning={isScanning}
              />
              <ScannerInsightsCard result={result} isScanning={isScanning} />
            </div>
          </>
        )}
        {activeTab === 'history' && (
          <div className="bg-white rounded-2xl shadow-soft border border-slate-200/60 p-12 text-center">
            <p className="text-slate-500">Scan history will appear here.</p>
            <p className="text-slate-400 text-sm mt-1">No backend connected yet.</p>
          </div>
        )}
      </main>
    </div>
  )
}
