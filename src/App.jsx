import { useState } from 'react';
import { extractTextFromPDF } from './lib/pdfParser';
import { analyzeResume } from './lib/gemini';
import { METRIC_CONFIG } from '../constants';
import { Upload, FileText, Loader2, BrainCircuit, KeyRound, CheckCircle2, ChevronRight, XCircle, AlertCircle, TrendingUp, Presentation, AlertTriangle } from 'lucide-react';

function CircularProgress({ score }) {
  const percentage = (score / 10) * 100;
  const strokeDasharray = `${percentage}, 100`;

  let color = "text-emerald-500";
  if (score < 5) color = "text-red-500";
  else if (score < 8) color = "text-yellow-500";

  return (
    <div className="relative w-40 h-40 mx-auto">
      <svg className="w-full h-full" viewBox="0 0 36 36">
        <path
          className="text-gray-700/50"
          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
        />
        <path
          className={`${color} transition-all duration-1000 ease-out`}
          strokeDasharray={strokeDasharray}
          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-4xl font-bold text-white">{score}</span>
        <span className="text-xs text-white/60">/ 10</span>
      </div>
    </div>
  );
}

function App() {
  const [file, setFile] = useState(null);
  const [apiKey, setApiKey] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState('');

  const handleFileChange = (e) => {
    if (e.target.files[0]) {
      setFile(e.target.files[0]);
      setError('');
    }
  };

  const handleAnalyze = async () => {
    if (!file) {
      setError('Please select a PDF file first.');
      return;
    }

    setLoading(true);
    setError('');
    setResults(null);

    try {
      // 1. Convert PDF to a base64 string so we can send it as a file directly
      const base64Data = await extractTextFromPDF(file);

      // 2. Analyze directly natively with AI (Gemini can read PDF files natively)
      const aiAnalysis = await analyzeResume(base64Data, apiKey);

      if (aiAnalysis.error) {
        throw new Error(aiAnalysis.error);
      }

      setResults({
        ...aiAnalysis,
        fileName: file.name
      });

    } catch (err) {
      setError(err.message || 'An unexpected error occurred during analysis.');
    } finally {
      setLoading(false);
    }
  };

  const scoreNumber = results?.overallScore ? parseFloat(results.overallScore.split('/')[0]) : 0;

  return (
    <div className="min-h-screen bg-neutral-950 font-sans text-neutral-200 selection:bg-emerald-500/30">
      {/* Background blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-emerald-500/10 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-500/10 blur-[120px]" />
      </div>

      <div className="relative max-w-6xl mx-auto p-4 sm:p-8 pt-12 sm:pt-20">
        <header className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center justify-center p-3 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-indigo-500/20 border border-white/5 mb-4">
            <BrainCircuit className="w-8 h-8 text-emerald-400" />
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white">
            Resume <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-indigo-400">Credit Score</span>
          </h1>
          <p className="text-lg text-neutral-400 max-w-2xl mx-auto">
            Upload your resume and get an instant AI-powered analysis. Uncover hidden strengths, fix critical flaws, and beat the ATS.
          </p>
        </header>

        {!results && (
          <div className="max-w-2xl mx-auto">
            <div className="bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-10 backdrop-blur-xl shadow-2xl relative overflow-hidden">
              <div className="space-y-8">
                {/* File Upload Area */}
                <div className="space-y-3">
                  <label className="text-sm font-medium text-neutral-300">Upload PDF</label>
                  <label className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-white/20 rounded-2xl cursor-pointer hover:bg-white/5 hover:border-emerald-500/50 transition-all duration-300 group">
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                      <div className="p-4 rounded-full bg-white/5 group-hover:bg-emerald-500/10 group-hover:scale-110 transition-all duration-300 mb-3">
                        <Upload className="w-8 h-8 text-neutral-400 group-hover:text-emerald-400" />
                      </div>
                      <p className="mb-2 text-sm text-neutral-400">
                        <span className="font-semibold text-white">Click to upload</span> or drag and drop
                      </p>
                      <p className="text-xs text-neutral-500">Only PDF files are supported</p>
                    </div>
                    <input type="file" className="hidden" accept=".pdf" onChange={handleFileChange} />
                  </label>
                  {file && (
                    <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/10">
                      <FileText className="w-5 h-5 text-emerald-400" />
                      <span className="text-sm font-medium text-white truncate">{file.name}</span>
                      <button onClick={() => setFile(null)} className="ml-auto text-neutral-400 hover:text-white">
                        <XCircle className="w-5 h-5" />
                      </button>
                    </div>
                  )}
                </div>

                {/* API Key Area */}
                <div className="space-y-3">
                  <label className="text-sm font-medium text-neutral-300 flex items-center justify-between">
                    <span>Gemini API Key</span>
                    <span className="text-xs text-emerald-400/80 tracking-wide">OPTIONAL IF IN .ENV</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                      <KeyRound className="w-5 h-5 text-neutral-500" />
                    </div>
                    <input
                      type="password"
                      className="w-full bg-black/40 border border-white/10 text-white text-sm rounded-xl focus:ring-emerald-500 focus:border-emerald-500 block pl-11 p-3.5 transition-all placeholder-neutral-600 outline-none focus:bg-black/60"
                      placeholder="AIzaSy..."
                      value={apiKey}
                      onChange={(e) => setApiKey(e.target.value)}
                    />
                  </div>
                  <p className="text-xs text-neutral-500">
                    Don't have one? Get a <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noopener noreferrer" className="text-emerald-400 hover:text-emerald-300 underline underline-offset-2">Free Gemini API Key here</a>.
                  </p>
                </div>

                {error && (
                  <div className="flex items-start gap-3 p-4 bg-red-500/10 border border-red-500/20 rounded-xl">
                    <AlertTriangle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                    <p className="text-sm text-red-200">{error}</p>
                  </div>
                )}

                <button
                  onClick={handleAnalyze}
                  disabled={loading || !file}
                  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-semibold rounded-xl p-4 transition-all duration-300 shadow-lg shadow-emerald-500/25 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-emerald-500/40 active:scale-[0.98]"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Analyzing via AI... This takes ~10s</span>
                    </>
                  ) : (
                    <>
                      <BrainCircuit className="w-5 h-5" />
                      <span>Generate Resume Score</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="mt-8 text-center text-sm text-neutral-500">
              <p>Your data never leaves your browser directly except when communicating securely with the Gemini API to analyze the document. We store nothing.</p>
            </div>
          </div>
        )}

        {results && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700 ease-out">
            <div className="flex items-center gap-4 border-b border-white/10 pb-6">
              <button
                onClick={() => setResults(null)}
                className="p-2 hover:bg-white/10 rounded-lg text-neutral-400 hover:text-white transition-colors"
                title="Restart"
              >
                <XCircle className="w-6 h-6" />
              </button>
              <div>
                <h2 className="text-2xl font-bold text-white">
                  {results.candidateName && results.candidateName !== 'Not Found'
                    ? results.candidateName
                    : 'Analysis Results'}
                </h2>
                <div className="flex items-center gap-2 text-sm text-neutral-400 mt-1">
                  <span className="truncate max-w-[200px]">{results.fileName}</span>
                  {results.location && results.location !== 'Not Found' && (
                    <>
                      <span className="w-1 h-1 rounded-full bg-neutral-600 inline-block" />
                      <span>{results.location}</span>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Top Stats Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Score Card */}
              <div className="bg-white/5 border border-white/10 rounded-3xl p-8 flex flex-col items-center justify-center text-center space-y-6 backdrop-blur-md">
                <h3 className="text-lg font-medium text-neutral-300">Resume Credit Score</h3>
                <CircularProgress score={scoreNumber} />
                <p className="text-sm text-neutral-400 px-4 leading-relaxed">
                  {results.summary}
                </p>
              </div>

              {/* Metrics Grid */}
              <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {METRIC_CONFIG.map(metric => {
                  const val = results.performanceMetrics?.[metric.key] || 0;
                  return (
                    <div key={metric.key} className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:bg-white/10 transition-colors group">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{metric.icon}</span>
                          <span className="font-medium text-white">{metric.label}</span>
                        </div>
                        <span className="text-lg font-bold bg-white/10 px-2 py-0.5 rounded-lg">{val}/10</span>
                      </div>
                      <div className="h-2 w-full bg-black/50 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full bg-gradient-to-r ${metric.colorClass}`}
                          style={{ width: `${(val / 10) * 100}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Strengths & Improvements */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white/5 border border-emerald-500/20 rounded-3xl overflow-hidden backdrop-blur-md flex flex-col h-full">
                <div className="bg-emerald-500/10 p-5 flex items-center gap-3 border-b border-emerald-500/10 shrink-0">
                  <div className="p-2 bg-emerald-500/20 rounded-lg">
                    <TrendingUp className="w-5 h-5 text-emerald-400" />
                  </div>
                  <h3 className="font-semibold text-emerald-100 text-lg">Key Strengths</h3>
                </div>
                <div className="p-6 grow">
                  <ul className="space-y-4">
                    {results.strengths?.map((point, i) => (
                      <li key={i} className="flex gap-4">
                        <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                        <span className="text-neutral-300 leading-relaxed text-sm">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="bg-white/5 border border-rose-500/20 rounded-3xl overflow-hidden backdrop-blur-md flex flex-col h-full">
                <div className="bg-rose-500/10 p-5 flex items-center gap-3 border-b border-rose-500/10 shrink-0">
                  <div className="p-2 bg-rose-500/20 rounded-lg">
                    <AlertCircle className="w-5 h-5 text-rose-400" />
                  </div>
                  <h3 className="font-semibold text-rose-100 text-lg">Areas to Improve</h3>
                </div>
                <div className="p-6 grow">
                  <ul className="space-y-4">
                    {results.improvements?.map((point, i) => (
                      <li key={i} className="flex gap-4">
                        <ChevronRight className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                        <span className="text-neutral-300 leading-relaxed text-sm">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Action Items & ATS */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden backdrop-blur-md">
                <div className="p-6 pb-4 border-b border-white/5">
                  <div className="flex items-center gap-3">
                    <Presentation className="w-6 h-6 text-indigo-400" />
                    <h3 className="font-semibold text-white text-lg">Action Items</h3>
                  </div>
                </div>
                <div className="p-6">
                  <ul className="space-y-4 mb-6">
                    {results.actionItems?.map((point, i) => (
                      <li key={i} className="flex gap-4">
                        <div className="w-6 h-6 rounded bg-indigo-500/20 flex items-center justify-center shrink-0 text-indigo-400 text-xs font-bold border border-indigo-500/20">
                          {i + 1}
                        </div>
                        <span className="text-neutral-300 leading-relaxed text-sm">{point}</span>
                      </li>
                    ))}
                  </ul>

                  {results.proTips && results.proTips.length > 0 && (
                    <div className="col-span-1 border border-white/10 rounded-2xl bg-black/20 p-5 mt-6 border-l-4 border-l-indigo-500 shadow-inner">
                      <h4 className="text-indigo-400 font-semibold mb-3 flex items-center gap-2 text-sm uppercase tracking-wider">
                        <BrainCircuit className="w-4 h-4" /> Pro Tips
                      </h4>
                      <ul className="space-y-2">
                        {results.proTips.map((tip, i) => (
                          <li key={i} className="text-sm text-neutral-400 italic">" {tip} "</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>


            </div>

            <div className="bg-white/5 rounded-3xl p-6 border border-white/10 text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 blur-[80px] rounded-full pointer-events-none" />
              <p className="text-sm text-neutral-400 mb-2">Relevant Keywords Extracted</p>
              <div className="flex flex-wrap justify-center gap-2">
                {results.keywords?.map((kw, i) => (
                  <span key={i} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-sm text-emerald-300 font-medium">
                    {kw}
                  </span>
                ))}
              </div>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}

export default App;

