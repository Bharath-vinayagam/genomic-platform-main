import React, { useState, useMemo } from "react";
import { patternDescriptions, getCategoryColor, getSignificanceColor } from "../patternDescriptions";
import { tests } from "../dnaTests";
import { 
  exportResultsToCSV, 
  exportResultsToJSON, 
  exportResultsToText,
  exportResultsToExcel 
} from "../utils/exportUtils";

export default function ResultsPanel({ 
  summary = [], 
  fileName = "(file)", 
  detailedMatches = {},
  sequence = ""
}) {
  const [filter, setFilter] = useState("all"); // all, significant, category
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [expandedCard, setExpandedCard] = useState(null);
  const [showOnlyMatches, setShowOnlyMatches] = useState(true);

  // Get unique categories
  const categories = useMemo(() => {
    const cats = new Set();
    summary.forEach(s => {
      const test = tests.find(t => t.name === s.name);
      if (test) cats.add(test.category);
    });
    return Array.from(cats).sort();
  }, [summary]);

  // Filter results
  const filteredResults = useMemo(() => {
    let filtered = summary;

    // Show only matches or all
    if (showOnlyMatches) {
      filtered = filtered.filter(s => s.count > 0);
    }

    // Filter by significance
    if (filter === "significant") {
      filtered = filtered.filter(s => {
        const desc = patternDescriptions[s.name];
        return desc && (desc.significance === "Critical" || desc.significance === "High");
      });
    }

    // Filter by category
    if (selectedCategory !== "all") {
      filtered = filtered.filter(s => {
        const test = tests.find(t => t.name === s.name);
        return test && test.category === selectedCategory;
      });
    }

    return filtered.sort((a, b) => {
      // Sort by significance first, then by count
      const aDesc = patternDescriptions[a.name];
      const bDesc = patternDescriptions[b.name];
      const significanceOrder = { "Critical": 0, "High": 1, "Medium": 2, "Low": 3 };
      const aSig = aDesc ? significanceOrder[aDesc.significance] || 4 : 4;
      const bSig = bDesc ? significanceOrder[bDesc.significance] || 4 : 4;
      if (aSig !== bSig) return aSig - bSig;
      return b.count - a.count;
    });
  }, [summary, filter, selectedCategory, showOnlyMatches]);

  // Parse match positions
  const getMatchPositions = (testName) => {
    if (!detailedMatches[testName]) return [];
    return detailedMatches[testName].map(match => {
      const [text, index] = match.split("@");
      return { text, position: parseInt(index) };
    });
  };

  const getTotalMatches = () => {
    return summary.reduce((sum, s) => sum + s.count, 0);
  };

  return (
    <div className="relative p-6 rounded-2xl bg-gradient-to-br from-slate-800/90 via-slate-900/90 to-slate-800/90 shadow-2xl border border-slate-700/50 backdrop-blur-sm">
      {/* DNA Helix Decoration */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent"></div>
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div>
          <div className="text-xs text-slate-400 mb-1 flex items-center gap-2">
            <span className="text-indigo-400"></span> File Name
          </div>
          <div className="font-bold text-lg text-indigo-300 flex items-center gap-2">
            <span className="text-2xl"></span>
            {fileName}
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 items-end">
          <div className="flex gap-4">
            <div className="text-right">
              <div className="text-xs text-slate-400 mb-1">Total Tests</div>
              <div className="font-bold text-cyan-300 text-lg">{summary.length}</div>
            </div>
            <div className="text-right">
              <div className="text-xs text-slate-400 mb-1">Total Matches</div>
              <div className="font-bold text-emerald-300 text-lg">{getTotalMatches()}</div>
            </div>
          </div>
          
          {/* Export Buttons */}
          <div className="flex gap-2 flex-wrap">
            <div className="relative group">
              <button
                onClick={() => exportResultsToCSV(summary, detailedMatches, sequence, fileName)}
                className="px-3 py-1.5 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white text-xs font-medium rounded-lg transition-all shadow-lg shadow-green-500/20 flex items-center gap-1"
                title="Export to CSV"
              >
                CSV
              </button>
            </div>
            <button
              onClick={() => exportResultsToJSON(summary, detailedMatches, sequence, fileName)}
              className="px-3 py-1.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white text-xs font-medium rounded-lg transition-all shadow-lg shadow-blue-500/20 flex items-center gap-1"
              title="Export to JSON"
            >
              JSON
            </button>
            <button
              onClick={() => exportResultsToText(summary, detailedMatches, sequence, fileName)}
              className="px-3 py-1.5 bg-gradient-to-r from-slate-600 to-slate-700 hover:from-slate-700 hover:to-slate-800 text-white text-xs font-medium rounded-lg transition-all shadow-lg shadow-slate-500/20 flex items-center gap-1"
              title="Export to Text"
            >
              TXT
            </button>
            <button
              onClick={() => exportResultsToExcel(summary, detailedMatches, sequence, fileName)}
              className="px-3 py-1.5 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white text-xs font-medium rounded-lg transition-all shadow-lg shadow-orange-500/20 flex items-center gap-1"
              title="Export to Excel (CSV)"
            >
              Excel
            </button>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="mb-6 space-y-3">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setShowOnlyMatches(!showOnlyMatches)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
              showOnlyMatches
                ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/30"
                : "bg-slate-700 text-slate-300 hover:bg-slate-600"
            }`}
          >
            {showOnlyMatches ? "✓ Showing Matches Only" : "Show All Tests"}
          </button>
          <button
            onClick={() => setFilter(filter === "significant" ? "all" : "significant")}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
              filter === "significant"
                ? "bg-orange-600 text-white shadow-lg shadow-orange-500/30"
                : "bg-slate-700 text-slate-300 hover:bg-slate-600"
            }`}
          >
            {filter === "significant" ? "✓ Significant Only" : "Show Significant"}
          </button>
        </div>
        
        {/* Category Filter */}
        {categories.length > 0 && (
          <div className="flex flex-wrap gap-2">
            <span className="text-xs text-slate-400 self-center">Category:</span>
            <button
              onClick={() => setSelectedCategory("all")}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                selectedCategory === "all"
                  ? "bg-purple-600 text-white"
                  : "bg-slate-700 text-slate-300 hover:bg-slate-600"
              }`}
            >
              All ({categories.length})
            </button>
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  selectedCategory === cat
                    ? "bg-purple-600 text-white"
                    : "bg-slate-700 text-slate-300 hover:bg-slate-600"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Results Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredResults.length === 0 ? (
          <div className="col-span-full text-center text-slate-400 py-12">
            <div className="text-4xl mb-2"></div>
            <div>No matches found with current filters</div>
          </div>
        ) : (
          filteredResults.map((s, idx) => {
            const desc = patternDescriptions[s.name] || {};
            const test = tests.find(t => t.name === s.name);
            const matches = getMatchPositions(s.name);
            const isExpanded = expandedCard === idx;

            return (
            <div
              key={idx}
                className={`group relative bg-gradient-to-br ${test ? getCategoryColor(test.category) : "from-slate-700/50 to-slate-800/50"} p-4 rounded-xl border ${
                  test ? getCategoryColor(test.category).split(" ")[2] : "border-slate-600"
                } hover:shadow-xl hover:shadow-indigo-500/10 transition-all duration-300 cursor-pointer ${
                  s.count > 0 ? "hover:scale-[1.02]" : "opacity-60"
                }`}
                onClick={() => setExpandedCard(isExpanded ? null : idx)}
              >
                {/* Card Header */}
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-lg">{desc.icon || "🧬"}</span>
                      <h3 className="font-bold text-cyan-300 text-sm leading-tight">
                        {s.name}
                      </h3>
                    </div>
                    {desc.significance && (
                      <span className={`inline-block px-2 py-0.5 rounded text-xs border ${getSignificanceColor(desc.significance)}`}>
                        {desc.significance}
                      </span>
                    )}
                  </div>
                  <div className="text-right ml-2">
                    <div className={`text-2xl font-bold ${
                      s.count > 0 ? "text-emerald-400" : "text-slate-500"
                    }`}>
                      {s.count}
                    </div>
                    <div className="text-xs text-slate-400">matches</div>
                  </div>
                </div>

                {/* Description (collapsed) */}
                {!isExpanded && desc.description && (
                  <p className="text-xs text-slate-400 mt-2 line-clamp-2">
                    {desc.description}
                  </p>
                )}

                {/* Expanded Details */}
                {isExpanded && (
                  <div className="mt-3 pt-3 border-t border-slate-600/50 space-y-3">
                    {desc.description && (
                      <p className="text-xs text-slate-300 leading-relaxed">
                        {desc.description}
                      </p>
                    )}
                    
                    {/* Match Positions */}
                    {matches.length > 0 && (
                      <div>
                        <div className="text-xs font-semibold text-cyan-300 mb-2">
                          Match Positions:
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {matches.slice(0, 10).map((match, i) => (
                            <div
                              key={i}
                              className="px-2 py-1 bg-slate-800/50 rounded text-xs font-mono border border-emerald-500/30"
                              title={`Sequence: ${match.text} at position ${match.position}`}
                            >
                              <span className="text-emerald-400">#{match.position}</span>
                              <span className="text-slate-400 mx-1">:</span>
                              <span className="text-indigo-300">{match.text}</span>
                            </div>
                          ))}
                          {matches.length > 10 && (
                            <div className="px-2 py-1 bg-slate-800/50 rounded text-xs text-slate-400">
                              +{matches.length - 10} more
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    {test && (
                      <div className="text-xs text-slate-400">
                        Category: <span className="text-purple-300">{test.category}</span>
                      </div>
                    )}
                  </div>
                )}

                {/* Expand/Collapse Indicator */}
                <div className="absolute bottom-2 right-2 text-xs text-slate-500 group-hover:text-slate-400">
                  {isExpanded ? "▲" : "▼"} {isExpanded ? "Less" : "More"}
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Sequence Visualization (if sequence provided) */}
      {sequence && filteredResults.some(s => s.count > 0) && (
        <div className="mt-6 p-4 bg-slate-900/50 rounded-lg border border-slate-700">
          <div className="text-xs font-semibold text-slate-300 mb-2">Sequence Preview:</div>
          <div className="font-mono text-xs text-slate-400 break-all">
            {sequence.length > 100 ? `${sequence.substring(0, 100)}...` : sequence}
          </div>
          <div className="text-xs text-slate-500 mt-1">Length: {sequence.length} bases</div>
        </div>
      )}
    </div>
  );
}
