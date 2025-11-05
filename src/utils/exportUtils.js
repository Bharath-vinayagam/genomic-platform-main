// Export utilities for DNA analysis results

/**
 * Export results to CSV format
 */
export function exportToCSV(summary, detailedMatches, sequence, fileName = "dna-analysis") {
  let csv = "DNA Analysis Report\n";
  csv += `File Name,${fileName}\n`;
  csv += `Sequence Length,${sequence.length}\n`;
  csv += `Analysis Date,${new Date().toLocaleString()}\n\n`;
  
  csv += "Pattern Name,Matches,Positions\n";
  
  Object.entries(summary).forEach(([name, data]) => {
    const matches = detailedMatches[name] || [];
    const positions = matches.map(m => {
      const [text, index] = m.split("@");
      return `${text}@${index}`;
    }).join("; ");
    
    csv += `"${name}",${data.count},"${positions}"\n`;
  });
  
  return csv;
}

/**
 * Export results to JSON format
 */
export function exportToJSON(summary, detailedMatches, sequence, fileName = "dna-analysis") {
  const data = {
    fileName,
    sequenceLength: sequence.length,
    analysisDate: new Date().toISOString(),
    sequence: sequence,
    results: summary.map(s => ({
      name: s.name,
      count: s.count,
      matches: (detailedMatches[s.name] || []).map(m => {
        const [text, index] = m.split("@");
        return { sequence: text, position: parseInt(index) };
      })
    }))
  };
  
  return JSON.stringify(data, null, 2);
}

/**
 * Export results to plain text format
 */
export function exportToText(summary, detailedMatches, sequence, fileName = "dna-analysis") {
  let text = "=".repeat(60) + "\n";
  text += "DNA SEQUENCE ANALYSIS REPORT\n";
  text += "=".repeat(60) + "\n\n";
  
  text += `File Name: ${fileName}\n`;
  text += `Sequence Length: ${sequence.length} bases\n`;
  text += `Analysis Date: ${new Date().toLocaleString()}\n`;
  text += `Total Patterns Tested: ${summary.length}\n`;
  text += `Total Matches Found: ${summary.reduce((sum, s) => sum + s.count, 0)}\n\n`;
  
  text += "-".repeat(60) + "\n";
  text += "SEQUENCE\n";
  text += "-".repeat(60) + "\n";
  text += sequence + "\n\n";
  
  text += "-".repeat(60) + "\n";
  text += "ANALYSIS RESULTS\n";
  text += "-".repeat(60) + "\n\n";
  
  // Group by matches found
  const withMatches = summary.filter(s => s.count > 0).sort((a, b) => b.count - a.count);
  const withoutMatches = summary.filter(s => s.count === 0);
  
  if (withMatches.length > 0) {
    text += "PATTERNS WITH MATCHES:\n";
    text += "-".repeat(60) + "\n";
    withMatches.forEach(s => {
      text += `\n${s.name}:\n`;
      text += `  Matches: ${s.count}\n`;
      const matches = detailedMatches[s.name] || [];
      if (matches.length > 0) {
        text += `  Positions:\n`;
        matches.slice(0, 20).forEach(m => {
          const [text_seq, index] = m.split("@");
          text += `    - ${text_seq} at position ${index}\n`;
        });
        if (matches.length > 20) {
          text += `    ... and ${matches.length - 20} more\n`;
        }
      }
    });
    text += "\n";
  }
  
  if (withoutMatches.length > 0) {
    text += "\nPATTERNS WITH NO MATCHES:\n";
    text += "-".repeat(60) + "\n";
    withoutMatches.forEach(s => {
      text += `  - ${s.name}\n`;
    });
  }
  
  text += "\n" + "=".repeat(60) + "\n";
  text += "End of Report\n";
  text += "=".repeat(60) + "\n";
  
  return text;
}

/**
 * Download file helper
 */
export function downloadFile(content, filename, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Export to CSV
 */
export function exportResultsToCSV(summary, detailedMatches, sequence, fileName) {
  const csv = exportToCSV(summary, detailedMatches, sequence, fileName);
  downloadFile(csv, `${fileName}-analysis.csv`, 'text/csv');
}

/**
 * Export to JSON
 */
export function exportResultsToJSON(summary, detailedMatches, sequence, fileName) {
  const json = exportToJSON(summary, detailedMatches, sequence, fileName);
  downloadFile(json, `${fileName}-analysis.json`, 'application/json');
}

/**
 * Export to Text
 */
export function exportResultsToText(summary, detailedMatches, sequence, fileName) {
  const text = exportToText(summary, detailedMatches, sequence, fileName);
  downloadFile(text, `${fileName}-analysis.txt`, 'text/plain');
}

/**
 * Export to Excel (using CSV format compatible with Excel)
 */
export function exportResultsToExcel(summary, detailedMatches, sequence, fileName) {
  // Excel can open CSV files, so we'll use CSV format with .xlsx extension indicator
  // For proper Excel, would need a library like xlsx
  const csv = exportToCSV(summary, detailedMatches, sequence, fileName);
  downloadFile(csv, `${fileName}-analysis.csv`, 'application/vnd.ms-excel');
}

