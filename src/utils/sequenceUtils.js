// Sequence utility functions

/**
 * Calculate sequence statistics
 */
export function calculateStatistics(sequence) {
  if (!sequence || sequence.length === 0) {
    return {
      length: 0,
      gcContent: 0,
      atContent: 0,
      composition: { A: 0, T: 0, G: 0, C: 0 }
    };
  }

  const seq = sequence.toUpperCase().replace(/[^ATGC]/g, '');
  const length = seq.length;
  
  if (length === 0) {
    return {
      length: 0,
      gcContent: 0,
      atContent: 0,
      composition: { A: 0, T: 0, G: 0, C: 0 }
    };
  }

  const aCount = (seq.match(/A/g) || []).length;
  const tCount = (seq.match(/T/g) || []).length;
  const gCount = (seq.match(/G/g) || []).length;
  const cCount = (seq.match(/C/g) || []).length;
  
  const gcCount = gCount + cCount;
  const gcContent = (gcCount / length) * 100;
  const atContent = 100 - gcContent;

  return {
    length,
    gcContent: parseFloat(gcContent.toFixed(2)),
    atContent: parseFloat(atContent.toFixed(2)),
    composition: {
      A: parseFloat(((aCount / length) * 100).toFixed(2)),
      T: parseFloat(((tCount / length) * 100).toFixed(2)),
      G: parseFloat(((gCount / length) * 100).toFixed(2)),
      C: parseFloat(((cCount / length) * 100).toFixed(2))
    },
    counts: {
      A: aCount,
      T: tCount,
      G: gCount,
      C: cCount
    }
  };
}

/**
 * Generate reverse complement of DNA sequence
 */
export function reverseComplement(sequence) {
  if (!sequence) return '';
  
  const complement = {
    'A': 'T', 'T': 'A',
    'G': 'C', 'C': 'G',
    'N': 'N', 'R': 'Y', 'Y': 'R',
    'S': 'S', 'W': 'W', 'K': 'M', 'M': 'K',
    'B': 'V', 'V': 'B', 'D': 'H', 'H': 'D'
  };
  
  return sequence
    .toUpperCase()
    .split('')
    .reverse()
    .map(base => complement[base] || base)
    .join('');
}

/**
 * Genetic code table
 */
const geneticCode = {
  'TTT': 'F', 'TTC': 'F', 'TTA': 'L', 'TTG': 'L',
  'TCT': 'S', 'TCC': 'S', 'TCA': 'S', 'TCG': 'S',
  'TAT': 'Y', 'TAC': 'Y', 'TAA': '*', 'TAG': '*',
  'TGT': 'C', 'TGC': 'C', 'TGA': '*', 'TGG': 'W',
  
  'CTT': 'L', 'CTC': 'L', 'CTA': 'L', 'CTG': 'L',
  'CCT': 'P', 'CCC': 'P', 'CCA': 'P', 'CCG': 'P',
  'CAT': 'H', 'CAC': 'H', 'CAA': 'Q', 'CAG': 'Q',
  'CGT': 'R', 'CGC': 'R', 'CGA': 'R', 'CGG': 'R',
  
  'ATT': 'I', 'ATC': 'I', 'ATA': 'I', 'ATG': 'M',
  'ACT': 'T', 'ACC': 'T', 'ACA': 'T', 'ACG': 'T',
  'AAT': 'N', 'AAC': 'N', 'AAA': 'K', 'AAG': 'K',
  'AGT': 'S', 'AGC': 'S', 'AGA': 'R', 'AGG': 'R',
  
  'GTT': 'V', 'GTC': 'V', 'GTA': 'V', 'GTG': 'V',
  'GCT': 'A', 'GCC': 'A', 'GCA': 'A', 'GCG': 'A',
  'GAT': 'D', 'GAC': 'D', 'GAA': 'E', 'GAG': 'E',
  'GGT': 'G', 'GGC': 'G', 'GGA': 'G', 'GGG': 'G'
};

/**
 * Translate DNA sequence to protein
 */
export function translateDNA(sequence, frame = 0) {
  if (!sequence || sequence.length < 3) return '';
  
  const seq = sequence.toUpperCase().replace(/[^ATGC]/g, '');
  let protein = '';
  
  for (let i = frame; i < seq.length - 2; i += 3) {
    const codon = seq.substring(i, i + 3);
    protein += geneticCode[codon] || 'X';
  }
  
  return protein;
}

/**
 * Find all 6 reading frames
 */
export function findAllReadingFrames(sequence) {
  if (!sequence || sequence.length < 3) {
    return {
      frame1: '', frame2: '', frame3: '',
      frame4: '', frame5: '', frame6: ''
    };
  }
  
  const reverseSeq = reverseComplement(sequence);
  
  return {
    frame1: translateDNA(sequence, 0),
    frame2: translateDNA(sequence, 1),
    frame3: translateDNA(sequence, 2),
    frame4: translateDNA(reverseSeq, 0),
    frame5: translateDNA(reverseSeq, 1),
    frame6: translateDNA(reverseSeq, 2)
  };
}

/**
 * Find Open Reading Frames (ORFs)
 */
export function findORFs(sequence, minLength = 100) {
  if (!sequence || sequence.length < minLength * 3) return [];
  
  const orfs = [];
  const reverseSeq = reverseComplement(sequence);
  
  // Check all 6 frames
  for (let frame = 0; frame < 6; frame++) {
    const seq = frame < 3 ? sequence : reverseSeq;
    const offset = frame % 3;
    
    let startPos = -1;
    for (let i = offset; i < seq.length - 2; i += 3) {
      const codon = seq.substring(i, i + 3);
      
      if (codon === 'ATG' && startPos === -1) {
        startPos = i;
      } else if (['TAA', 'TAG', 'TGA'].includes(codon) && startPos !== -1) {
        const length = (i - startPos) / 3;
        if (length >= minLength) {
          orfs.push({
            frame: frame + 1,
            start: startPos,
            stop: i + 2,
            length: length,
            sequence: seq.substring(startPos, i + 3),
            protein: translateDNA(seq.substring(startPos, i + 3), 0)
          });
        }
        startPos = -1;
      }
    }
    
    // Handle ORF that extends to end of sequence
    if (startPos !== -1) {
      const length = (seq.length - startPos) / 3;
      if (length >= minLength) {
        orfs.push({
          frame: frame + 1,
          start: startPos,
          stop: seq.length - 1,
          length: length,
          sequence: seq.substring(startPos),
          protein: translateDNA(seq.substring(startPos), 0)
        });
      }
    }
  }
  
  return orfs.sort((a, b) => b.length - a.length);
}

/**
 * Calculate melting temperature (simplified)
 */
export function calculateMeltingTemperature(sequence) {
  if (!sequence || sequence.length < 14) return null;
  
  const seq = sequence.toUpperCase().replace(/[^ATGC]/g, '');
  const gcCount = (seq.match(/[GC]/g) || []).length;
  const atCount = seq.length - gcCount;
  
  // Simple formula: Tm = 4(G+C) + 2(A+T) for sequences < 14bp
  // For longer sequences: Tm = 64.9 + 41*(G+C-16.4)/(A+T+G+C)
  if (seq.length < 14) {
    return (4 * gcCount) + (2 * atCount);
  } else {
    return 64.9 + (41 * (gcCount - 16.4) / seq.length);
  }
}

