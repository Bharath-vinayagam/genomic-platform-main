// Pattern descriptions and explanations for DNA tests
export const patternDescriptions = {
  // Promoter & Regulatory Regions
  "TATA Box": {
    description: "Core promoter element that helps initiate transcription. Found upstream of many genes.",
    significance: "High - Essential for gene expression",
    icon: "🎯"
  },
  "CAAT Box": {
    description: "Promoter element that enhances transcription efficiency. Typically found 70-80 base pairs upstream.",
    significance: "High - Important for transcription",
    icon: "📌"
  },
  "GC Box": {
    description: "Promoter element rich in G and C bases. Recognized by transcription factor Sp1.",
    significance: "High - Regulatory element",
    icon: "🔷"
  },
  "BRE (TFIIB Recognition Element)": {
    description: "Promoter element that binds transcription factor TFIIB, helping position RNA polymerase.",
    significance: "High - Transcription initiation",
    icon: "🔬"
  },
  "Inr (Initiator Element)": {
    description: "Promoter element located at the transcription start site. Can initiate transcription without TATA box.",
    significance: "High - Transcription start",
    icon: "🚀"
  },
  "CpG Island": {
    description: "Regions rich in CG dinucleotides. Often associated with gene promoters and important for gene regulation.",
    significance: "High - Epigenetic regulation",
    icon: "🏝️"
  },
  "Enhancer-like": {
    description: "Regulatory sequences that can enhance gene expression from a distance.",
    significance: "High - Gene regulation",
    icon: "⚡"
  },
  "Silencer Element": {
    description: "Regulatory sequences that repress gene expression.",
    significance: "Medium - Gene regulation",
    icon: "🔇"
  },
  "Hormone Response Element (HRE)": {
    description: "DNA sequences that bind hormone receptors to regulate gene expression in response to hormones.",
    significance: "High - Hormonal regulation",
    icon: "💊"
  },
  "NF-κB Binding Site": {
    description: "Binding site for NF-κB transcription factor, involved in immune response and inflammation.",
    significance: "High - Immune regulation",
    icon: "🛡️"
  },
  "CRE (cAMP Response Element)": {
    description: "Regulatory element that responds to cyclic AMP (cAMP) signaling.",
    significance: "High - Signal transduction",
    icon: "📡"
  },
  "Sp1 Binding Site": {
    description: "Binding site for Sp1 transcription factor, common in many promoters.",
    significance: "Medium - Transcription factor",
    icon: "🔗"
  },
  
  // Splicing Elements
  "Splice Donor Site": {
    description: "5' end of an intron (GT). Marks where intron removal begins during RNA splicing.",
    significance: "High - RNA processing",
    icon: "✂️"
  },
  "Splice Acceptor Site": {
    description: "3' end of an intron (AG). Marks where intron removal ends during RNA splicing.",
    significance: "High - RNA processing",
    icon: "🔗"
  },
  "Branch Point (A)": {
    description: "Adenine nucleotide in intron that forms the lariat structure during splicing.",
    significance: "High - Splicing mechanism",
    icon: "🌳"
  },
  "Polypyrimidine Tract": {
    description: "Rich in pyrimidines (C and T) near the 3' splice site. Important for spliceosome assembly.",
    significance: "Medium - Splicing efficiency",
    icon: "📊"
  },
  
  // Transcription & Translation
  "Poly-A Tail": {
    description: "Long stretch of adenine nucleotides added to mRNA 3' end. Stabilizes mRNA and aids translation.",
    significance: "High - mRNA stability",
    icon: "📎"
  },
  "Poly-T Tail": {
    description: "Long stretch of thymine nucleotides. Often found in DNA templates for poly-A tail addition.",
    significance: "Medium - Transcription termination",
    icon: "📎"
  },
  "Transcription Terminator (TTTTT)": {
    description: "Signal that terminates transcription in prokaryotes.",
    significance: "High - Transcription control",
    icon: "🛑"
  },
  "Polyadenylation Signal (AATAAA)": {
    description: "Signal for adding poly-A tail to mRNA. Essential for mRNA processing and stability.",
    significance: "High - mRNA processing",
    icon: "📬"
  },
  "Kozak Sequence": {
    description: "Optimal sequence around the start codon (ATG) that enhances translation initiation in eukaryotes.",
    significance: "High - Translation efficiency",
    icon: "🎯"
  },
  "Start Codon (ATG)": {
    description: "Translation initiation codon. Codes for methionine and marks where protein synthesis begins.",
    significance: "Critical - Protein synthesis",
    icon: "▶️"
  },
  "Stop Codon (TAA)": {
    description: "Translation termination codon. Signals the ribosome to stop protein synthesis.",
    significance: "Critical - Protein termination",
    icon: "⏹️"
  },
  "Stop Codon (TAG)": {
    description: "Translation termination codon. Signals the ribosome to stop protein synthesis.",
    significance: "Critical - Protein termination",
    icon: "⏹️"
  },
  "Stop Codon (TGA)": {
    description: "Translation termination codon. Also codes for selenocysteine in some contexts.",
    significance: "Critical - Protein termination",
    icon: "⏹️"
  },
  "Shine-Dalgarno Sequence": {
    description: "Ribosome binding site in prokaryotes. Helps position ribosome at start codon.",
    significance: "High - Prokaryotic translation",
    icon: "📍"
  },
  
  // Repeats & Microsatellites
  "Microsatellite (CA)n": {
    description: "Short tandem repeats of CA dinucleotides. Used in genetic fingerprinting and population studies.",
    significance: "Medium - Genetic markers",
    icon: "🔁"
  },
  "Microsatellite (AT)n": {
    description: "Short tandem repeats of AT dinucleotides. Common in genomes, used as genetic markers.",
    significance: "Medium - Genetic markers",
    icon: "🔁"
  },
  "Microsatellite (GATA)n": {
    description: "Short tandem repeats of GATA tetranucleotides. Used in genetic studies.",
    significance: "Medium - Genetic markers",
    icon: "🔁"
  },
  "Simple AT-run": {
    description: "Long stretch of adenine nucleotides. Often found in regulatory regions.",
    significance: "Low - Common sequence",
    icon: "📏"
  },
  "Simple GC-run": {
    description: "Long stretch of guanine nucleotides. Can form unusual DNA structures.",
    significance: "Low - Structural feature",
    icon: "📏"
  },
  "Dinucleotide Repeat (GT)n": {
    description: "Short tandem repeats of GT. Can cause genetic instability when expanded.",
    significance: "Medium - Genetic instability",
    icon: "🔁"
  },
  "Trinucleotide Repeat (CAG)n": {
    description: "Repeats of CAG. Expansion causes several neurodegenerative diseases (Huntington's, etc.).",
    significance: "High - Disease association",
    icon: "⚠️"
  },
  "Trinucleotide Repeat (CGG)n": {
    description: "Repeats of CGG. Expansion can cause Fragile X syndrome.",
    significance: "High - Disease association",
    icon: "⚠️"
  },
  "Tetranucleotide Repeat (GATA)n": {
    description: "Short tandem repeats of GATA. Used as genetic markers.",
    significance: "Medium - Genetic markers",
    icon: "🔁"
  },
  
  // Structural Features
  "Telomere Repeat": {
    description: "TTAGGG repeats at chromosome ends. Protect chromosomes from degradation.",
    significance: "High - Chromosome protection",
    icon: "🧬"
  },
  "Centromeric Alpha": {
    description: "Repeats found in centromeres. Important for chromosome segregation during cell division.",
    significance: "High - Chromosome structure",
    icon: "🎯"
  },
  "Z-DNA Prone Sequence (CG Repeats)": {
    description: "Alternating CG sequences that can form left-handed Z-DNA structure under certain conditions.",
    significance: "Medium - Structural variation",
    icon: "🌀"
  },
  "Palindrome (4bp)": {
    description: "Sequence that reads the same forwards and backwards. Can form hairpin structures.",
    significance: "Low - Structural feature",
    icon: "🪞"
  },
  "Cruciform Potential": {
    description: "Inverted repeats that can form cruciform (cross-like) structures.",
    significance: "Medium - Structural variation",
    icon: "➕"
  },
  
  // Recombination & Mutation
  "Recombination Hotspot (CCNCC)": {
    description: "Sites where genetic recombination occurs more frequently.",
    significance: "High - Genetic diversity",
    icon: "🔥"
  },
  "Chi Site (E. coli)": {
    description: "Recognition site for RecBCD enzyme in E. coli. Important for DNA repair and recombination.",
    significance: "High - DNA repair",
    icon: "🔧"
  },
  "DNA Fragile Site": {
    description: "Genomic regions prone to breakage under replication stress.",
    significance: "High - Genetic instability",
    icon: "💥"
  },
  
  // Protein Motifs
  "Zinc Finger Motif": {
    description: "DNA-binding protein domain. Common in transcription factors.",
    significance: "Medium - Protein-DNA interaction",
    icon: "👆"
  },
  "Homeobox Motif": {
    description: "DNA-binding domain in homeobox proteins. Important in development.",
    significance: "High - Development",
    icon: "🏠"
  },
  "Leucine Zipper (LZ)": {
    description: "Protein dimerization motif. Common in transcription factors.",
    significance: "Medium - Protein interaction",
    icon: "🤝"
  },
  "Helix-Turn-Helix": {
    description: "DNA-binding protein motif. Found in many transcription factors.",
    significance: "Medium - DNA binding",
    icon: "🧩"
  },
  "Signal Peptide-like (15-20bp)": {
    description: "Sequence that could encode a signal peptide for protein secretion.",
    significance: "Low - General pattern",
    icon: "📤"
  },
  "ATP Binding Motif (Walker A)": {
    description: "Conserved sequence in proteins that bind ATP. Essential for ATPase activity.",
    significance: "High - Energy metabolism",
    icon: "⚡"
  },
  "ATP Binding Motif (Walker B)": {
    description: "Conserved sequence in ATP-binding proteins. Works with Walker A motif.",
    significance: "High - Energy metabolism",
    icon: "⚡"
  },
  
  // Composition
  "High GC Region": {
    description: "Region with high guanine and cytosine content. Often associated with gene-rich areas.",
    significance: "Medium - Genomic composition",
    icon: "📈"
  },
  "Low GC Region": {
    description: "Region with low GC content. Often associated with gene-poor areas or heterochromatin.",
    significance: "Medium - Genomic composition",
    icon: "📉"
  },
  "CpG Cluster": {
    description: "Multiple CpG dinucleotides in close proximity. Often associated with promoters.",
    significance: "High - Gene regulation",
    icon: "🔗"
  },
  "AT-Rich Island": {
    description: "Region rich in adenine and thymine. Often found in regulatory regions.",
    significance: "Medium - Regulatory element",
    icon: "🏝️"
  },
  
  // RNA
  "miRNA Seed (6bp)": {
    description: "6-base sequence that could serve as a microRNA binding site. Note: Many false positives.",
    significance: "Low - General pattern",
    icon: "🔍"
  },
  "tRNA Anticodon Loop (TΨC)": {
    description: "Sequence pattern found in tRNA molecules. Important for protein translation.",
    significance: "Medium - Translation",
    icon: "🔤"
  },
  "rRNA Promoter Region": {
    description: "Promoter sequence for ribosomal RNA genes. Essential for ribosome production.",
    significance: "High - Ribosome synthesis",
    icon: "🏭"
  },
  
  // Restriction Enzymes
  "EcoRI Site": {
    description: "Recognition site for EcoRI restriction enzyme. Used in molecular cloning (GAATTC).",
    significance: "Medium - Molecular tools",
    icon: "✂️"
  },
  "BamHI Site": {
    description: "Recognition site for BamHI restriction enzyme. Used in molecular cloning (GGATCC).",
    significance: "Medium - Molecular tools",
    icon: "✂️"
  },
  "HindIII Site": {
    description: "Recognition site for HindIII restriction enzyme. Used in molecular cloning (AAGCTT).",
    significance: "Medium - Molecular tools",
    icon: "✂️"
  },
  "NotI Site": {
    description: "Recognition site for NotI restriction enzyme. Rare 8bp cutter (GCGGCCGC).",
    significance: "Medium - Molecular tools",
    icon: "✂️"
  },
  "PstI Site": {
    description: "Recognition site for PstI restriction enzyme. Used in molecular cloning (CTGCAG).",
    significance: "Medium - Molecular tools",
    icon: "✂️"
  },
  "XhoI Site": {
    description: "Recognition site for XhoI restriction enzyme. Used in molecular cloning (CTCGAG).",
    significance: "Medium - Molecular tools",
    icon: "✂️"
  },
  "KpnI Site": {
    description: "Recognition site for KpnI restriction enzyme. Used in molecular cloning (GGTACC).",
    significance: "Medium - Molecular tools",
    icon: "✂️"
  },
  "NdeI Site": {
    description: "Recognition site for NdeI restriction enzyme. Used in molecular cloning (CATATG).",
    significance: "Medium - Molecular tools",
    icon: "✂️"
  },
  
  // Miscellaneous
  "Triplex DNA Motif": {
    description: "Sequence that could form triple-stranded DNA structures under certain conditions.",
    significance: "Low - Structural variation",
    icon: "🔺"
  },
  "Hairpin Structure": {
    description: "Inverted repeat that can form a hairpin loop structure in single-stranded DNA/RNA.",
    significance: "Medium - Secondary structure",
    icon: "📎"
  },
  "DNA Replication Origin (DUE)": {
    description: "DNA unwinding element. Site where DNA replication begins.",
    significance: "High - DNA replication",
    icon: "🎬"
  },
  "Replication Fork Barrier": {
    description: "Sequence that can pause or stop DNA replication fork progression.",
    significance: "High - Replication control",
    icon: "🛑"
  },
  "Potential Hairpin Loop": {
    description: "Sequence with potential to form hairpin secondary structures.",
    significance: "Low - Secondary structure",
    icon: "📎"
  }
};

// Get category color
export function getCategoryColor(category) {
  const colors = {
    "Promoter": "from-purple-500/20 to-purple-600/20 border-purple-500/30",
    "Regulatory": "from-blue-500/20 to-blue-600/20 border-blue-500/30",
    "Splicing": "from-cyan-500/20 to-cyan-600/20 border-cyan-500/30",
    "Coding": "from-green-500/20 to-green-600/20 border-green-500/30",
    "Translation": "from-emerald-500/20 to-emerald-600/20 border-emerald-500/30",
    "Repeat": "from-yellow-500/20 to-yellow-600/20 border-yellow-500/30",
    "Structural": "from-orange-500/20 to-orange-600/20 border-orange-500/30",
    "Structure": "from-orange-500/20 to-orange-600/20 border-orange-500/30",
    "Recombination": "from-red-500/20 to-red-600/20 border-red-500/30",
    "Protein": "from-pink-500/20 to-pink-600/20 border-pink-500/30",
    "Composition": "from-indigo-500/20 to-indigo-600/20 border-indigo-500/30",
    "Regulatory RNA": "from-teal-500/20 to-teal-600/20 border-teal-500/30",
    "RNA": "from-teal-500/20 to-teal-600/20 border-teal-500/30",
    "Restriction": "from-amber-500/20 to-amber-600/20 border-amber-500/30",
    "Replication": "from-rose-500/20 to-rose-600/20 border-rose-500/30",
    "Epigenetic": "from-violet-500/20 to-violet-600/20 border-violet-500/30",
    "Transcript": "from-sky-500/20 to-sky-600/20 border-sky-500/30",
    "Prokaryotic Translation": "from-emerald-500/20 to-emerald-600/20 border-emerald-500/30",
    "Secondary Structure": "from-fuchsia-500/20 to-fuchsia-600/20 border-fuchsia-500/30"
  };
  return colors[category] || "from-slate-500/20 to-slate-600/20 border-slate-500/30";
}

// Get significance badge color
export function getSignificanceColor(significance) {
  const colors = {
    "Critical": "bg-red-500/20 text-red-300 border-red-500/50",
    "High": "bg-orange-500/20 text-orange-300 border-orange-500/50",
    "Medium": "bg-yellow-500/20 text-yellow-300 border-yellow-500/50",
    "Low": "bg-slate-500/20 text-slate-300 border-slate-500/50"
  };
  return colors[significance] || "bg-slate-500/20 text-slate-300 border-slate-500/50";
}

