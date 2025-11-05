// src/components/UserDashboard.jsx
import React, { useState, useEffect } from "react";
import { signOut, getCurrentUser } from "../services/authService";
import { saveResult, listResultsByUser } from "../services/dbService";
import ResultsPanel from "./ResultsPanel";
import SequenceTools from "./SequenceTools";
import { tests, runAllTests } from "../dnaTests";
import { reverseComplement } from "../utils/sequenceUtils";

export default function UserDashboard() {
  const [sequence, setSequence] = useState("");
  const [analyzing, setAnalyzing] = useState(false);
  const [results, setResults] = useState([]);
  const [tab, setTab] = useState("results");
  const [user, setUser] = useState(null);
  const [localResult, setLocalResult] = useState(null);
  const [localDetailedMatches, setLocalDetailedMatches] = useState({});
  const [localSequence, setLocalSequence] = useState("");
  const [fileName, setFileName] = useState("");
  const [showAllResults, setShowAllResults] = useState(false);
  const [allResults, setAllResults] = useState([]); // Store all results

  // 🔥 Get current user from Cognito
  useEffect(() => {
    const loadUser = async () => {
      const result = await getCurrentUser();
      if (result.success) {
        setUser({
          email: result.user.attributes?.email || result.user.username,
          username: result.user.username
        });
      }
    };
    loadUser();
  }, []);

  // 🔥 Load results from DynamoDB when user changes
  useEffect(() => {
    if (!user) return;
    (async () => {
      const data = await listResultsByUser(user.email);
      
      // Deduplicate results by createdAt AND sequence (to catch true duplicates)
      const uniqueResults = data.filter((result, index, self) =>
        index === self.findIndex((r) => 
          r.createdAt === result.createdAt && 
          r.sequence === result.sequence
        )
      );
      
      // Sort by createdAt descending (newest first)
      uniqueResults.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
      
      // Store all results
      setAllResults(uniqueResults);
      // Show only the latest by default
      setResults(uniqueResults.slice(0, 1));
    })();
  }, [user]);

  // ⚡ Parse FASTA file
  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setFileName(file.name);
    const text = await file.text();
    // Extract sequence (remove FASTA header and newlines)
    const parsedSequence = text
      .split("\n")
      .filter((line) => !line.startsWith(">"))
      .join("")
      .trim()
      .toUpperCase();

    if (!parsedSequence.match(/^[ATGC]+$/i)) {
      alert("Invalid FASTA sequence (should only contain A, T, G, C)");
      return;
    }

    setSequence(parsedSequence);
    setTab("analyze");
  };

  // ⚡ Analyze DNA instantly
  const handleAnalyze = async () => {
    if (!sequence.trim()) return alert("Please enter or upload a DNA sequence!");
    setAnalyzing(true);

    try {
      const cleanSequence = sequence.trim().toUpperCase().replace(/\s+/g, "");
      const analysis = runAllTests(cleanSequence);
      const summary = Object.keys(analysis).map((key) => ({
        name: key,
        count: analysis[key].length,
      }));

      // Save to DynamoDB
      await saveResult(user.email, {
        fileName: fileName || "Direct Input Sequence",
        summary,
        detailedMatches: analysis,
        sequence: cleanSequence,
      });

      // Clear local result immediately to prevent duplicate display
      setLocalResult(null);
      setLocalDetailedMatches({});
      setLocalSequence("");

      // Reload results from DynamoDB (includes the newly saved one)
      // Small delay helps with DynamoDB eventual consistency
      await new Promise(resolve => setTimeout(resolve, 200));
      const updatedResults = await listResultsByUser(user.email);
      
      // Deduplicate results by createdAt AND sequence (to catch true duplicates)
      const uniqueResults = updatedResults.filter((result, index, self) =>
        index === self.findIndex((r) => 
          r.createdAt === result.createdAt && 
          r.sequence === result.sequence
        )
      );
      
      // Sort by createdAt descending (newest first)
      uniqueResults.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
      
      console.log(`Loaded ${uniqueResults.length} unique results from DynamoDB (after save)`);
      // Store all results
      setAllResults(uniqueResults);
      // Show only the most recent result (the one we just analyzed)
      setResults(uniqueResults.slice(0, 1));
      // Reset show all toggle to show only latest
      setShowAllResults(false);

      setSequence("");
      setFileName("");
      setTab("results");
    } catch (err) {
      console.error("Analysis error:", err);
      alert(`Error analyzing sequence: ${err.message || err.toString()}\n\nCheck browser console for details.`);
    } finally {
      setAnalyzing(false);
    }
  };

  const handleLogout = async () => {
    await signOut();
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-100 flex flex-col">
      {/* Navbar */}
      <nav className="flex items-center justify-between bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 px-6 py-4 border-b border-slate-700/50 shadow-lg backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <div className="text-3xl animate-pulse"></div>
          <div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-300 via-cyan-300 to-indigo-300 bg-clip-text text-transparent">
              Genomic Dashboard
            </h1>
            <p className="text-xs text-slate-400">DNA Pattern Analysis Platform</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setTab("results")}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              tab === "results"
                ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/30"
                : "bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white"
            }`}
          >
            My Results
          </button>
          <button
            onClick={() => setTab("analyze")}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              tab === "analyze"
                ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/30"
                : "bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white"
            }`}
          >
            Analyze DNA
          </button>
          <button
            onClick={handleLogout}
            className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg text-white font-medium transition-all shadow-lg shadow-red-500/20"
          >
            Logout
          </button>
        </div>
      </nav>

      {/* Main */}
      <div className="flex-1 p-6">
        {/* Results Tab */}
        {tab === "results" && (
          <div className="space-y-6">
            {/* Toggle Button - Show All Results / Show Latest Only */}
            {allResults.length > 1 && (
              <div className="flex justify-end mb-4">
                <button
                  onClick={() => {
                    setShowAllResults(!showAllResults);
                    setResults(showAllResults ? allResults.slice(0, 1) : allResults);
                  }}
                  className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-all text-sm font-medium"
                >
                  {showAllResults ? "Show Latest Only" : `Show All Results (${allResults.length})`}
                </button>
              </div>
            )}
            
            {/* Sequence Tools - Show when we have a sequence (from local or most recent result) */}
            {(localSequence || (results.length > 0 && results[0].sequence)) && (
              <SequenceTools sequence={localSequence || results[0].sequence} />
            )}
            
            {/* Show local result only if it's not already in results (safety check for duplicates) */}
            {localResult && results.length > 0 && !results.some(r => {
              // Check if this result matches by fileName and sequence (most reliable)
              const matchesFileName = r.fileName === localResult.fileName;
              const matchesSequence = r.sequence === localSequence;
              return matchesFileName && matchesSequence;
            }) && (
              <ResultsPanel
                key="local"
                fileName={localResult.fileName}
                summary={localResult.summary}
                detailedMatches={localDetailedMatches}
                sequence={localSequence}
              />
            )}
            
            {results.length === 0 && !localResult ? (
              <div className="text-center text-slate-400 py-20">
                <div className="text-6xl mb-4 animate-pulse">🧬</div>
                <div className="text-lg font-semibold mb-2">No results yet</div>
                <div className="text-sm">Analyze a DNA sequence to see results here</div>
              </div>
            ) : (
              results.map((r) => (
                <ResultsPanel 
                  key={`${r.user}-${r.createdAt}`} 
                  fileName={r.fileName} 
                  summary={r.summary}
                  detailedMatches={r.detailedMatches || {}}
                  sequence={r.sequence || ""}
                />
              ))
            )}
          </div>
        )}

        {/* Analyze Tab */}
        {tab === "analyze" && (
          <div className="max-w-4xl mx-auto mt-6">
            <div className="bg-gradient-to-br from-slate-900/90 via-slate-800/90 to-slate-900/90 p-8 rounded-2xl shadow-2xl border border-slate-700/50 backdrop-blur-sm">
              {/* Header */}
              <div className="text-center mb-8">
                <div className="text-5xl mb-3 animate-pulse">🧬</div>
                <h2 className="text-2xl font-bold bg-gradient-to-r from-indigo-300 via-cyan-300 to-indigo-300 bg-clip-text text-transparent mb-2">
                  DNA Sequence Analyzer
                </h2>
                <p className="text-slate-400 text-sm">
                  Paste your DNA sequence or upload a FASTA file to analyze 70+ genomic patterns
                </p>
              </div>

              {/* File Upload */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Upload FASTA File (Optional)
                </label>
                <div className="relative">
                  <input
                    type="file"
                    accept=".fasta,.fa,.txt"
                    onChange={handleFileUpload}
                    className="block w-full text-sm text-slate-300 bg-slate-800/50 border-2 border-dashed border-slate-600 rounded-lg p-4 cursor-pointer hover:border-indigo-500 transition-colors file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-indigo-600 file:text-white hover:file:bg-indigo-700"
                  />
                  {fileName && (
                    <div className="mt-2 text-xs text-emerald-400 flex items-center gap-2">
                      <span>✓</span>
                      <span>Loaded: {fileName}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Sequence Input */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  DNA Sequence Input
                </label>
                <textarea
                  rows={8}
                  value={sequence}
                  onChange={(e) => setSequence(e.target.value.toUpperCase())}
                  placeholder="Enter your DNA sequence here (A, T, G, C only)...&#10;Example: ATGCGTACGTAGCTAGCTAGCTGACT"
                  className="block w-full text-sm font-mono text-slate-200 bg-slate-800/50 border-2 border-slate-700 rounded-lg p-4 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none resize-none transition-all"
                />
                <div className="mt-2 flex justify-between items-center text-xs text-slate-500">
                  <span>Sequence length: {sequence.replace(/\s/g, "").length} bases</span>
                  <span className="text-emerald-400">✓ Only A, T, G, C characters allowed</span>
                </div>
                
                {/* Quick Actions */}
                {sequence.trim() && (
                  <div className="mt-3 flex gap-2 flex-wrap">
                    <button
                      onClick={() => setSequence(reverseComplement(sequence))}
                      className="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 text-slate-200 text-xs rounded-lg transition-colors"
                      title="Get reverse complement"
                    >
                      Reverse Complement
                    </button>
                    <button
                      onClick={() => setSequence("")}
                      className="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 text-slate-200 text-xs rounded-lg transition-colors"
                    >
                      Clear
                    </button>
                  </div>
                )}
              </div>

              {/* Analyze Button */}
              <button
                onClick={handleAnalyze}
                disabled={analyzing || !sequence.trim()}
                className={`w-full py-4 rounded-lg font-bold text-lg transition-all shadow-lg ${
                  analyzing
                    ? "bg-indigo-400 cursor-wait"
                    : sequence.trim()
                    ? "bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white shadow-indigo-500/30"
                    : "bg-slate-700 text-slate-500 cursor-not-allowed"
                }`}
              >
                {analyzing ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="animate-spin">⚡</span>
                    Analyzing DNA Sequence...
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    <span></span>
                    Run DNA Analysis ({tests.length} Tests)
                  </span>
                )}
              </button>

              {analyzing && (
                <div className="mt-4 text-center">
                  <div className="inline-block px-4 py-2 bg-indigo-900/30 rounded-lg border border-indigo-500/30">
                    <div className="text-sm text-indigo-300 font-medium mb-1">
                      Running {tests.length} genomic pattern tests...
                    </div>
                    <div className="text-xs text-slate-400">
                      Searching for promoters, codons, repeats, and more
                    </div>
                  </div>
                </div>
              )}

              {/* Info Box */}
              <div className="mt-6 p-4 bg-slate-800/30 rounded-lg border border-slate-700/50">
                <div className="text-xs text-slate-400">
                  <strong className="text-slate-300">💡 Tip:</strong> The analysis will search for coding sequences, 
                  regulatory elements, structural features, restriction sites, and more. Results will show exact 
                  positions and detailed explanations for each match.
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Export/Print Buttons (only on results tab) */}
        {tab === "results" && (localResult || results.length > 0) && (
          <div className="flex justify-end gap-3 mt-6 flex-wrap">
            <button
              onClick={() => window.print()}
              className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-6 py-3 rounded-lg shadow-lg shadow-indigo-500/30 font-medium transition-all"
            >
              Print Report
            </button>
          </div>
        )}

      </div>
    
    </div>
  );
}
// src/components/UserDashboard.jsx
// src/components/UserDashboard.jsx