import React, { useState } from "react";
import { calculateStatistics, reverseComplement, findAllReadingFrames, findORFs } from "../utils/sequenceUtils";
import { downloadFile } from "../utils/exportUtils";

export default function SequenceTools({ sequence = "" }) {
  const [activeTab, setActiveTab] = useState("statistics");
  const [minORFLength, setMinORFLength] = useState(100);

  if (!sequence || sequence.trim().length === 0) {
    return (
      <div className="bg-slate-900/50 p-6 rounded-xl border border-slate-700 text-center">
        <p className="text-slate-400">Enter a sequence to see tools and statistics</p>
      </div>
    );
  }

  const stats = calculateStatistics(sequence);
  const revComp = reverseComplement(sequence);
  const readingFrames = findAllReadingFrames(sequence);
  const orfs = findORFs(sequence, minORFLength);

  const tabs = [
    { id: "statistics", name: "Statistics"},
    { id: "reverse", name: "Reverse Complement"},
    { id: "translation", name: "Translation"},
    { id: "orfs", name: "ORF Finder"}
  ];

  // Export sequence functions
  const exportSequence = (format) => {
    const cleanName = sequence.substring(0, 20).replace(/[^a-zA-Z0-9]/g, '_');
    const timestamp = new Date().toISOString().split('T')[0];
    
    switch(format) {
      case 'fasta':
        const fasta = `>${cleanName}_${timestamp}\n${sequence}`;
        downloadFile(fasta, `${cleanName}.fasta`, 'text/plain');
        break;
      case 'txt':
        downloadFile(sequence, `${cleanName}.txt`, 'text/plain');
        break;
      default:
        break;
    }
  };

  const exportStatistics = () => {
    const statsText = `Sequence Statistics Report
Generated: ${new Date().toLocaleString()}
Sequence Length: ${stats.length} bases
GC Content: ${stats.gcContent}%
AT Content: ${stats.atContent}%
Base Composition:
  A: ${stats.composition.A}% (${stats.counts.A} bases)
  T: ${stats.composition.T}% (${stats.counts.T} bases)
  G: ${stats.composition.G}% (${stats.counts.G} bases)
  C: ${stats.composition.C}% (${stats.counts.C} bases)
GC/AT Ratio: ${(stats.gcContent / stats.atContent || 0).toFixed(2)}
`;
    const cleanName = sequence.substring(0, 20).replace(/[^a-zA-Z0-9]/g, '_');
    downloadFile(statsText, `${cleanName}_statistics.txt`, 'text/plain');
  };

  return (
    <div className="bg-gradient-to-br from-slate-800/90 via-slate-900/90 to-slate-800/90 rounded-2xl shadow-2xl border border-slate-700/50 backdrop-blur-sm overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600/20 to-purple-600/20 p-4 border-b border-slate-700">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold text-indigo-300 flex items-center gap-2">
            <span className="text-2xl"></span>
            Sequence Tools & Analysis
          </h2>
          <div className="flex gap-2">
            <button
              onClick={() => exportSequence('fasta')}
              className="px-3 py-1.5 bg-indigo-600/50 hover:bg-indigo-600 text-white text-xs rounded-lg transition-colors"
              title="Export sequence as FASTA"
            >
              FASTA
            </button>
            <button
              onClick={() => exportSequence('txt')}
              className="px-3 py-1.5 bg-indigo-600/50 hover:bg-indigo-600 text-white text-xs rounded-lg transition-colors"
              title="Export sequence as text"
            >
              TXT
            </button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 p-4 bg-slate-900/50 border-b border-slate-700">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              activeTab === tab.id
                ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/30"
                : "bg-slate-700 text-slate-300 hover:bg-slate-600"
            }`}
          >
            {tab.name}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Statistics Tab */}
        {activeTab === "statistics" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-gradient-to-br from-blue-500/20 to-blue-600/20 p-4 rounded-xl border border-blue-500/30">
                <div className="text-xs text-blue-300 mb-1">Sequence Length</div>
                <div className="text-2xl font-bold text-blue-200">{stats.length.toLocaleString()}</div>
                <div className="text-xs text-blue-400 mt-1">bases</div>
              </div>

              <div className="bg-gradient-to-br from-green-500/20 to-green-600/20 p-4 rounded-xl border border-green-500/30">
                <div className="text-xs text-green-300 mb-1">GC Content</div>
                <div className="text-2xl font-bold text-green-200">{stats.gcContent}%</div>
                <div className="text-xs text-green-400 mt-1">
                  {stats.counts.G + stats.counts.C} G+C bases
                </div>
              </div>

              <div className="bg-gradient-to-br from-orange-500/20 to-orange-600/20 p-4 rounded-xl border border-orange-500/30">
                <div className="text-xs text-orange-300 mb-1">AT Content</div>
                <div className="text-2xl font-bold text-orange-200">{stats.atContent}%</div>
                <div className="text-xs text-orange-400 mt-1">
                  {stats.counts.A + stats.counts.T} A+T bases
                </div>
              </div>

              <div className="bg-gradient-to-br from-purple-500/20 to-purple-600/20 p-4 rounded-xl border border-purple-500/30">
                <div className="text-xs text-purple-300 mb-1">GC/AT Ratio</div>
                <div className="text-2xl font-bold text-purple-200">
                  {(stats.gcContent / stats.atContent || 0).toFixed(2)}
                </div>
                <div className="text-xs text-purple-400 mt-1">ratio</div>
              </div>
            </div>

            {/* Base Composition */}
            <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-700">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-sm font-semibold text-slate-300">Base Composition</h3>
                <button
                  onClick={exportStatistics}
                  className="px-2 py-1 bg-slate-700 hover:bg-slate-600 text-white text-xs rounded transition-colors"
                  title="Export statistics"
                >
                  Export Stats
                </button>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {Object.entries(stats.composition).map(([base, percentage]) => (
                  <div key={base} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-bold text-cyan-300">{base}</span>
                      <span className="text-sm text-slate-400">{percentage}%</span>
                    </div>
                    <div className="w-full bg-slate-700 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-cyan-500 to-indigo-500 h-2 rounded-full transition-all"
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                    <div className="text-xs text-slate-500">
                      Count: {stats.counts[base].toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Sequence Info */}
            <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-700">
              <h3 className="text-sm font-semibold text-slate-300 mb-3">Sequence Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-400">Total Bases:</span>
                  <span className="text-slate-200 font-medium">{stats.length.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Adenine (A):</span>
                  <span className="text-slate-200 font-medium">{stats.counts.A.toLocaleString()} ({stats.composition.A}%)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Thymine (T):</span>
                  <span className="text-slate-200 font-medium">{stats.counts.T.toLocaleString()} ({stats.composition.T}%)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Guanine (G):</span>
                  <span className="text-slate-200 font-medium">{stats.counts.G.toLocaleString()} ({stats.composition.G}%)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Cytosine (C):</span>
                  <span className="text-slate-200 font-medium">{stats.counts.C.toLocaleString()} ({stats.composition.C}%)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">GC Skew:</span>
                  <span className="text-slate-200 font-medium">
                    {((stats.counts.G - stats.counts.C) / (stats.counts.G + stats.counts.C || 1)).toFixed(3)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Reverse Complement Tab */}
        {activeTab === "reverse" && (
          <div className="space-y-4">
            <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-700">
              <div className="text-xs text-slate-400 mb-2">Original Sequence</div>
              <div className="font-mono text-sm text-slate-200 break-all bg-slate-800/50 p-3 rounded border border-slate-600">
                {sequence.length > 100 ? `${sequence.substring(0, 100)}...` : sequence}
              </div>
              <div className="text-xs text-slate-500 mt-1">Length: {sequence.length} bases</div>
            </div>

            <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-700">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs text-slate-400">Reverse Complement</div>
                <button
                  onClick={() => navigator.clipboard.writeText(revComp)}
                  className="px-3 py-1 bg-indigo-600 hover:bg-indigo-700 text-white text-xs rounded transition-colors"
                >
                  Copy
                </button>
              </div>
              <div className="font-mono text-sm text-emerald-300 break-all bg-slate-800/50 p-3 rounded border border-emerald-500/30">
                {revComp.length > 100 ? `${revComp.substring(0, 100)}...` : revComp}
              </div>
              <div className="text-xs text-slate-500 mt-1">Length: {revComp.length} bases</div>
            </div>

            <div className="bg-indigo-900/20 p-3 rounded-lg border border-indigo-500/30">
              <div className="text-xs text-indigo-300">
                <strong>Tip:</strong> The reverse complement is essential for primer design, 
                understanding the complementary strand, and analyzing reverse reading frames.
              </div>
            </div>
          </div>
        )}

        {/* Translation Tab */}
        {activeTab === "translation" && (
          <div className="space-y-4">
            <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-700">
              <h3 className="text-sm font-semibold text-slate-300 mb-3">6 Reading Frames</h3>
              <div className="space-y-3">
                {Object.entries(readingFrames).map(([frame, protein]) => (
                  <div key={frame} className="bg-slate-800/50 p-3 rounded border border-slate-600">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-semibold text-cyan-300">
                        Frame {frame.replace('frame', '')} {frame <= '3' ? '(Forward)' : '(Reverse)'}
                      </span>
                      <span className="text-xs text-slate-400">
                        {protein.length} amino acids
                      </span>
                    </div>
                    <div className="font-mono text-xs text-slate-200 break-all">
                      {protein || <span className="text-slate-500">No valid translation</span>}
                    </div>
                    {protein && (
                      <button
                        onClick={() => navigator.clipboard.writeText(protein)}
                        className="mt-2 px-2 py-1 bg-indigo-600/50 hover:bg-indigo-600 text-white text-xs rounded transition-colors"
                      >
                        Copy
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-indigo-900/20 p-3 rounded-lg border border-indigo-500/30">
              <div className="text-xs text-indigo-300">
                <strong>Reading Frames:</strong> DNA can be read in 6 different ways (3 forward, 3 reverse).
                Each frame may produce different proteins. The longest ORF in a frame often indicates 
                the actual coding sequence.
              </div>
            </div>
          </div>
        )}

        {/* ORF Finder Tab */}
        {activeTab === "orfs" && (
          <div className="space-y-4">
            <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-700">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-slate-300">Open Reading Frames (ORFs)</h3>
                <div className="flex items-center gap-2">
                  <label className="text-xs text-slate-400">Min Length:</label>
                  <input
                    type="number"
                    value={minORFLength}
                    onChange={(e) => setMinORFLength(parseInt(e.target.value) || 100)}
                    className="w-20 px-2 py-1 bg-slate-800 border border-slate-600 rounded text-sm text-slate-200"
                    min="30"
                    step="10"
                  />
                  <span className="text-xs text-slate-400">codons</span>
                </div>
              </div>

              {orfs.length === 0 ? (
                <div className="text-center py-8 text-slate-400">
                  <div className="text-3xl mb-2">🔍</div>
                  <div>No ORFs found with minimum length of {minORFLength} codons</div>
                  <div className="text-xs text-slate-500 mt-2">Try reducing the minimum length</div>
                </div>
              ) : (
                <div className="space-y-3">
                  {orfs.map((orf, idx) => (
                    <div
                      key={idx}
                      className="bg-gradient-to-r from-slate-800/50 to-slate-700/50 p-4 rounded-lg border border-slate-600"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <span className="text-sm font-bold text-emerald-300">
                            ORF #{idx + 1} - Frame {orf.frame}
                          </span>
                          <span className="ml-2 text-xs text-slate-400">
                            {orf.length} codons ({orf.length * 3} bp)
                          </span>
                        </div>
                        <span className="text-xs text-slate-500">
                          Pos: {orf.start + 1}-{orf.stop + 1}
                        </span>
                      </div>
                      
                      <div className="mb-2">
                        <div className="text-xs text-slate-400 mb-1">DNA Sequence:</div>
                        <div className="font-mono text-xs text-cyan-300 break-all bg-slate-900/50 p-2 rounded">
                          {orf.sequence.length > 60 
                            ? `${orf.sequence.substring(0, 60)}...` 
                            : orf.sequence}
                        </div>
                      </div>
                      
                      <div>
                        <div className="text-xs text-slate-400 mb-1">Protein Sequence:</div>
                        <div className="font-mono text-xs text-indigo-300 break-all bg-slate-900/50 p-2 rounded">
                          {orf.protein}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="bg-indigo-900/20 p-3 rounded-lg border border-indigo-500/30">
              <div className="text-xs text-indigo-300">
                <strong>ORFs:</strong> Open Reading Frames are potential protein-coding regions.
                They start with ATG (start codon) and end with a stop codon (TAA, TAG, or TGA).
                Longer ORFs are more likely to be real genes.
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

