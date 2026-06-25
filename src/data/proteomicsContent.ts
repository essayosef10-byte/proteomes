export interface Topic {
  id: string;
  title: string;
  icon: string;
  content: Section[];
}

export interface Section {
  heading?: string;
  text?: string;
  bullets?: string[];
  numbered?: string[];
  subSections?: { heading: string; text: string }[];
}

export const topics: Topic[] = [
  {
    id: "central-dogma",
    title: "Central Dogma",
    icon: "Dna",
    content: [
      {
        heading: "Central Dogma of Molecular Biology",
        text: "The flow of information from DNA to RNA to proteins is one of the fundamental principles of molecular biology. It is so important that it is usually called the 'central dogma'. The central dogma of molecular biology deals with the flow of genetic information within a biological system. It is often stated as 'DNA makes RNA, and RNA makes protein', although this is not its original meaning. It was first stated by Francis Crick in 1957, then published in 1958."
      },
      {
        heading: "The Information Flow",
        text: "The Central Dogma states that once 'information' has passed into protein it cannot get out again. In more detail, the transfer of information from nucleic acid to nucleic acid, or from nucleic acid to protein may be possible, but transfer from protein to protein, or from protein to nucleic acid is impossible."
      },
      {
        heading: "DNA → RNA → Protein",
        text: "Your DNA, or deoxyribonucleic acid, contains the genes that determine who you are. DNA contains instructions for all the proteins your body makes. Proteins, in turn, determine the structure and function of all your cells. What determines a protein's structure? It begins with the sequence of amino acids that make up the protein. Instructions for making proteins with the correct sequence of amino acids are encoded in DNA.",
        bullets: [
          "DNA is found in chromosomes. In eukaryotic cells, chromosomes always remain in the nucleus, but proteins are made at ribosomes in the cytoplasm.",
          "RNA (ribonucleic acid) is a small molecule that can squeeze through pores in the nuclear membrane.",
          "RNA carries the information from DNA in the nucleus to a ribosome in the cytoplasm and then helps assemble the protein.",
          "Discovering this sequence of events was a major milestone in molecular biology."
        ]
      },
      {
        heading: "Simplified Flow",
        numbered: [
          "DNA can be copied to DNA (DNA replication): this process occurs during cell divisions and allows to pass the genetic information from a mother to a daughter cell.",
          "DNA can be copied to RNA (RNA transcription): this is the first step of the gene expression process. mRNA molecules are responsible for the transfer of the genetic information from the nucleus (where the information is stored) to the cytoplasm (where protein synthesis occurs).",
          "RNA can be used as a template to synthetize proteins (protein translation): this is the final step of the gene expression process. The ribosome, a specialized complex that 'reads' the sequence of mRNA nucleotides, interacts with the mRNA. Each sequence of three nucleotides, called a codon, typically codes for one specific amino acid. The protein is assembled one amino acid at a time by tRNA. Protein assembly continues until the ribosome encounters a 'stop' codon."
        ]
      }
    ]
  },
  {
    id: "dna",
    title: "DNA Structure",
    icon: "Dna",
    content: [
      {
        heading: "The DNA (Deoxyribonucleic acid)",
        text: "DNA is the molecule in which all organisms store their genetic information. Think of DNA as the instructions manual for an organism. It can be found in the nucleus of all cells of an organism, compacted into structures known as chromosomes."
      },
      {
        heading: "DNA Structure",
        bullets: [
          "It is a polymer composed by two complementary chains of monomeric units (nucleotides) that form a double helix.",
          "Four types of nucleotides can be found in a DNA sequence: Adenine (A), Thymine (T), Cytosine (C), Guanine (G).",
          "The information carried by DNA molecules is organized in different blocks known as genes.",
          "A gene is a portion of DNA that represents the basic unit of biological inheritance (the process that allows the passing of a trait from parents to offspring)."
        ]
      }
    ]
  },
  {
    id: "rna",
    title: "RNA & Synthesis",
    icon: "Rna",
    content: [
      {
        heading: "The RNA (Ribonucleic acid)",
        text: "To be transferred from genes to proteins, the genetic information is transmitted to an intermediary molecule: the RNA (Ribonucleic acid). The RNA is a polymer composed by a single chain of nucleotides. Four types of nucleotides can be found in a RNA sequence: Adenine (A), Uracil (U), Cytosine (C), Guanine (G)."
      },
      {
        heading: "Three Types of RNA",
        bullets: [
          "Messenger RNA (mRNA): containing the genetic information encoding for the amino acid sequence of a protein.",
          "Transfer RNA (tRNA): matching different amino acids to the corresponding mRNA sequences.",
          "Ribosomal RNA (rRNA): making up the ribosomes (the organelles in which protein synthesis occurs)."
        ]
      },
      {
        heading: "Protein Synthesis Process",
        text: "The ribosome, a specialized complex that 'reads' the sequence of mRNA nucleotides, interacts with the mRNA. Each sequence of three nucleotides, called a codon, typically codes for one specific amino acid. The protein is assembled one amino acid at a time by tRNA. Protein assembly continues until the ribosome encounters a 'stop' codon (a sequence of three nucleotides that does not code for an amino acid)."
      }
    ]
  },
  {
    id: "protein-structure",
    title: "Protein Structure",
    icon: "Layers",
    content: [
      {
        heading: "Protein Structure Levels",
        text: "There are four levels relevant to the folding of any protein:",
        numbered: [
          "Primary structure: The protein's linear amino acid sequence, with amino acids connected through peptide bonds.",
          "Secondary structure: The amino acid chain's folding: α-helix, β-sheet.",
          "Tertiary structure: The three-dimensional structure of the protein.",
          "Quaternary structure: The structure of several protein molecules/subunits in one complex."
        ]
      },
      {
        heading: "Protein Functions",
        text: "Proteins are polymeric macromolecules responsible for a vast array of functions, including catalyzing metabolic reactions, responding to stimuli, providing structure to cells and organisms, and transporting molecules from one location to another.",
        bullets: [
          "Proteins are composed by a linear chain of amino acids (whose sequence is defined by the nucleotide sequence of the corresponding gene).",
          "20 different amino acids have been described in the sequence of proteins.",
          "The various structures and conformations formed by amino acids and proteins are given specific terms.",
          "Proteins are translated from mRNAs that are transcribed from the genome.",
          "Although the genome encodes potential cellular functions and states, the study of proteins is necessary to truly understand biology."
        ]
      }
    ]
  },
  {
    id: "what-is-proteomics",
    title: "What is Proteomics?",
    icon: "Microscope",
    content: [
      {
        heading: "Definition of Proteome",
        bullets: [
          "Proteome is a complete set of proteins produced by a given cell or organism under a defined set of conditions.",
          "Proteome is a complex and dynamic entity that can be defined in terms of the sequence, structure, abundance, localization, modification, interaction, and biochemical function of its components, providing a rich and varied source of data.",
          "Genome: the complement of genes that defines a biological system.",
          "Proteome: the complement of proteins encoded by a genome.",
          "Current definition of a proteome: the complement of proteins that defines a biological system, compartment, such as the mitochondrial proteome."
        ]
      },
      {
        heading: "What is Proteomics?",
        text: "PROTEOMICS = study of patterns of protein expression or modification in a biological system.",
        bullets: [
          "Proteomics involves the applications of technologies for the identification and quantification of overall proteins present content of a cell, tissue or an organism.",
          "It supplements the other 'omics' technologies such as genomic and transcriptomics to expound the identity of proteins of an organism, and to cognize the structure and functions of a particular protein.",
          "Proteomics-based technologies are utilized in various capacities for different research settings such as detection of various diagnostic markers, candidates for vaccine production, understanding pathogenicity mechanisms, alteration of expression patterns in response to different signals and interpretation of functional protein pathways in different diseases.",
          "Proteomics is practically intricate because it includes the analysis and categorization of overall protein signatures of a genome.",
          "The proteome is highly dynamic because of complex regulatory systems that control the expression levels of proteins.",
          "Proteomics is the large scale study of protein structure and function from biological systems."
        ]
      },
      {
        heading: "Introduction and Scope of Proteomics",
        text: "The word 'proteome' represents the complete protein pool of an organism encoded by the genome. In broader term, Proteomics is defined as the total protein content of a cell or that of an organism. Proteomics helps in understanding of alteration in protein expression during different stages of life cycle or under stress condition. Likewise, Proteomics helps in understanding the structure and function of different proteins as well as protein-protein interactions of an organism. A minor defect in either protein structure, its function or alternation in expression pattern can be easily detected using proteomics studies. This is important with regards to drug development and understanding various biological processes, as proteins are the most favorable targets for various drugs."
      },
      {
        heading: "Why is Proteomics Necessary?",
        bullets: [
          "With the accumulation of vast amounts of DNA sequences in databases, researchers are realizing that merely having complete sequences of genomes is not sufficient to elucidate biological function.",
          "A cell is normally dependent upon a multitude of metabolic and regulatory pathways for its survival. There is no strict linear relationship between genes and the protein complement or 'proteome' of a cell.",
          "Proteomics is complementary to genomics because it focuses on the gene products, which are the active agents in cells.",
          "For this reason, proteomics directly contributes to drug development as almost all drugs are directed against proteins."
        ]
      },
      {
        heading: "Key Facts About the Proteome",
        bullets: [
          "The aim of proteomics is not only to identify all the proteins in a cell but also to create a complete three-dimensional (3-D) map of the cell indicating where proteins are located.",
          "The proteome is larger than the genome due to alternative splicing and protein modification.",
          "All protein-protein interactions must be known.",
          "One protein or peptide may have multiple functions depending on context.",
          "Regulation of protein function, modification, location, detection and quantitation are essential.",
          "The concentration of all proteins changes by 10 orders of magnitude within the cell. Currently there are no easy methods for determining the concentrations over this large of a concentration range.",
          "The proteome of a cell will reflect the immediate environment in which it is studied.",
          "In response to internal or external cues, proteins can be modified by posttranslational modifications, undergo translocations within the cell, or be synthesized or degraded.",
          "Examination of the proteome of a cell is like taking a 'snapshot' of the protein environment at any given time.",
          "Considering all the possibilities, it is likely that any given genome can potentially give rise to an infinite number of proteomes."
        ]
      },
      {
        heading: "Sub-Proteome",
        text: "Sub-proteome denotes a collection of proteins that are part of a proteome and share a common characteristic. For example, proteins that reside on the cell membrane of a cell could be a subproteome of cell surface proteins."
      }
    ]
  },
  {
    id: "types-of-proteomics",
    title: "Types of Proteomics",
    icon: "GitBranch",
    content: [
      {
        heading: "1) Structural Proteomics",
        bullets: [
          "High throughput X-ray Crystallography/Modelling.",
          "High throughput NMR Spectroscopy/Modelling.",
          "Proteomics studies whose goal is to map out the structure of protein complexes or the proteins present in a specific cellular organelle are known as 'cell map' or structural proteomics.",
          "Structural proteomics attempts to identify all the proteins within a protein complex or organelle, determine where they are located, and characterize all protein-protein interactions."
        ]
      },
      {
        heading: "Why Structural Proteomics?",
        bullets: [
          "Structure determines Function",
          "Structure reveals Mechanism",
          "Structure-based Drug Design",
          "Solving the Protein Folding Problem"
        ]
      },
      {
        heading: "Applications of Structural Proteomics",
        bullets: [
          "Biomedical Research: Characterizing proteins for understanding disease and identifying therapeutic intervention points.",
          "Systems Biology: Deciphering complex biological processes like circadian rhythms, photosynthesis, and metabolic pathways.",
          "Biotechnology: Optimizing expression systems and ensuring correct protein folding for recombinant proteins."
        ]
      },
      {
        heading: "Modern Techniques",
        bullets: [
          "Mass Spectrometry (MS): Powerful for large complexes, disordered proteins, and studying proteins in native-like, complex cellular environments.",
          "Computational Homology modeling and deep learning (AI) assist in predicting structures and interpreting experimental data.",
          "Integration: Combines data from various methods (X-ray, NMR, MS, Cryo-EM) for a more complete picture."
        ]
      },
      {
        heading: "2) Expressional or Analytical Proteomics",
        bullets: [
          "Electrophoresis, Protein Chips, DNA Chips, 2D-HPLC, Mass Spectrometry, Microsequencing.",
          "To separate, identify and quantify protein expression levels using high throughput technologies.",
          "Expectation of 100's to 1000's of proteins to be analyzed.",
          "Requires advanced technologies and plenty of bioinformatics support.",
          "The quantitative study of protein expression between samples that differ by some variable is known as expression proteomics.",
          "Information from this approach can identify novel proteins in signal transduction or identify disease specific proteins."
        ]
      },
      {
        heading: "Why Expression Proteomics?",
        bullets: [
          "Concerned with the display, measurement and analysis of global changes in protein expression.",
          "Monitors global changes arising from application of drugs, pathogens or toxins.",
          "Monitors changes arising from developmental, environmental or disease perturbations.",
          "Applications in medical diagnostics and therapeutic drug monitoring."
        ]
      },
      {
        heading: "3) Functional or Interaction Proteomics",
        bullets: [
          "HT Functional Assays, Ligand Chips.",
          "Yeast 2-hybrid, Deletion Analysis, Motif Analysis.",
          "Functional proteomics is a broad term for many specific, directed proteomics approaches.",
          "In some cases, specific subproteomes are isolated by affinity chromatography for further analysis.",
          "Examples: protein signaling, disease mechanisms or protein-drug interactions."
        ]
      },
      {
        heading: "Why Functional Proteomics?",
        bullets: [
          "Concerned with the identification and classification of protein functions, activities, locations and interactions at a global level.",
          "To compare organisms at a global level so as to extract phylogenetic information.",
          "To understand the network of interactions that take place in a cell at a molecular level.",
          "To predict the phenotypic response of a cell or organism to perturbations or mutations."
        ]
      },
      {
        heading: "Example Applications",
        bullets: [
          "Investigating how RNA viruses hijack host proteins.",
          "Mapping lipid-protein interactions to understand signaling.",
          "Assessing individual responses to diets.",
          "Functional proteomics answers 'What does this protein do and how does it do it in a living system?', providing crucial context that genomics often misses."
        ]
      }
    ]
  },
  {
    id: "protein-expression",
    title: "Protein Expression",
    icon: "Activity",
    content: [
      {
        heading: "Protein Expression Analysis",
        text: "The analysis of mRNA expression by various methods has become increasingly popular. These methods include serial analysis of gene expression (SAGE) and DNA microarray technology. However, the analysis of mRNA is not a direct reflection of the protein content in the cell. Consequently, many studies have now shown a poor correlation between mRNA and protein expression levels."
      },
      {
        heading: "Protein Function",
        numbered: [
          "According to one study, no function can be assigned to about one-third of the sequences in organisms for which the genomes have been sequenced.",
          "The complete identification of all proteins in a genome will aid the field of structural genomics in which the ultimate goal is to obtain 3-D structures for all proteins in a proteome."
        ]
      },
      {
        heading: "Protein Modifications",
        text: "One of the most important applications of proteomics will be the characterization of posttranslational protein modifications. Proteins are known to be modified post translationally in response to a variety of intracellular and extracellular signals. For example, protein phosphorylation is an important signaling mechanism and dysregulation of protein kinases or phosphatases can result in oncogenesis."
      },
      {
        heading: "Protein Localization",
        text: "One of the most important regulatory mechanisms known is protein localization.",
        bullets: [
          "Cytosol",
          "Cytoplasmic Membrane",
          "Endoplasmic reticulum",
          "Extracellular environment"
        ]
      },
      {
        heading: "Protein-Protein Interactions",
        text: "The understanding of protein-protein interactions is crucial. The process of cell growth, programmed cell death, and the decision to proceed through the cell cycle are all regulated by signal transduction through protein complexes. Proteomics aims to develop a complete 3-D map of all protein interactions in the cell. One step toward this goal was recently completed for the microorganism Helicobacter pylori.",
        bullets: [
          "Protein-protein Interactions (PPIs) are defined as physical interaction between two or more proteins that occur within a cell as well as between cells.",
          "PPIs are parts of PPI networks that control the flow of information both within and between biological processes.",
          "Interleukin-2 and alpha subunit of Interleukins receptor interact to form a complex which in turn is responsible for performing a specific biological function."
        ]
      },
      {
        heading: "Protein-Protein Interaction Network",
        bullets: [
          "Molecular processes are sequences of events mediated by proteins that act in a cooperative manner.",
          "This cooperation requires that proteins interact and form protein complexes.",
          "Protein-protein interaction network: Nodes = proteins, Edges = interactions."
        ]
      },
      {
        heading: "How do we know that a pair of proteins interact?",
        bullets: [
          "The two proteins have been crystallized together.",
          "High throughput interaction screening methods:",
          "Yeast two hybrid experiments (Y2H)",
          "Protein complex purification (PCP)",
          "Problem with high throughput method: significant amount of false positives and false negatives."
        ]
      },
      {
        heading: "Yeast Two-Hybrid System (Y2H)",
        text: "Principle of the Two-hybrid system: Two chimeras, one containing the DNA-binding domain (DB) and one that contains an activation domain (AD), are co-transfected into an appropriate host strain. If the fusion partners interact, the DB and AD are brought into proximity and can activate transcription of reporter genes (here LacZ)."
      }
    ]
  },
  {
    id: "post-transcriptional",
    title: "Post-Transcriptional",
    icon: "FileText",
    content: [
      {
        heading: "Post Transcriptional Modifications",
        text: "Post-transcriptional modifications mainly include the processing of heterogeneous RNA, which is generated as the product of transcription and converted to its mature form. This includes the 5' capping, splicing and 3' polyadenylation."
      },
      {
        heading: "5' Capping",
        text: "In the 5' processing step, the 5' end of the primary transcript is capped with 7-methylguanosine and requires the aid of enzymes such as phosphatase and guanosyl transferase. This capping protects the primary transcript from the attack of Ribonuclease enzymes, which exhibit specificity for the 3'-5' phosphodiester bonds."
      },
      {
        heading: "Splicing",
        text: "In splicing, the intervening non-coding sequences (introns) are spliced out and the exons (coding sequences) are joined together to provide a continuous stretch of coding nucleotide sequence. In many cases, this process occurs concomitantly with transcription itself and makes use of a complex Spliceosome Assembly and small nuclear RNA to bring about splicing."
      },
      {
        heading: "Alternative Splicing",
        text: "The process by which a given pre-mRNA transcript is spliced differentially and hence is responsible for giving rise to different protein products is known as 'Alternative Splicing'."
      },
      {
        heading: "3' Polyadenylation",
        text: "The 3' processing involves the cleavage of the 3'-end and addition of approximately 250 adenine residues, rendering a poly A tail at the 3'-end of the pre-mRNA. Polyadenylation usually occurs at a site where a polyadenylation signal sequence (5'-AAUAAA-3') is recognized near the pre-mRNA. This tail addition is also responsible for protecting the RNA transcript from the attack of Ribonuclease enzyme. The RNA thus generated after these steps of processing is termed as the mature RNA."
      },
      {
        heading: "Key Points",
        bullets: [
          "Primary transcript made by RNA polymerase normally undergo further alteration, called post transcriptional processing or modification.",
          "Prokaryotes: mRNA transcribed directly from DNA template and used immediately in protein synthesis.",
          "Eukaryotes: primary transcript (hnRNA) must be processed to produce the mRNA (active form).",
          "It occurs in nucleus of cell."
        ]
      }
    ]
  },
  {
    id: "post-translational",
    title: "Post-Translational",
    icon: "Settings",
    content: [
      {
        heading: "Post Translational Modifications (PTMs)",
        text: "The polypeptide chain made up of several amino acid residues gets released at the end of the translation process and undergoes appropriate folding to attain its secondary and tertiary structures. If the protein is made up of multiple subunits, these come together to form the native protein structure. Many proteins undergo chemical modifications at some of their amino acid residues after translation. These are carried out by enzyme catalyzed reactions and are essential for normal functioning of the protein. The protein that has undergone the required PTMs and is ready to function is the modified protein in its native, stable state conformation."
      },
      {
        heading: "a) Phosphorylation",
        text: "The addition of a phosphate group, usually to serine, threonine or tyrosine residues of the protein. Protein phosphorylation and dephosphorylation is one of the most important control mechanisms for the inter-conversion of proteins between their functional and non-functional states."
      },
      {
        heading: "b) Glycosylation",
        text: "The enzymatic addition of saccharides to specific amino acid residues resulting in the formation of glycoproteins. Sugars like glucose and mannose are commonly added to either nitrogen atoms of aspargine, arginine or to hydroxyl oxygen atoms of serine, threonine, tyrosine etc."
      },
      {
        heading: "c) Methylation",
        text: "Addition of a methyl group, usually at lysine or arginine residues."
      },
      {
        heading: "d) Hydroxylation",
        text: "Addition of a hydroxyl (-OH) group by the hydroxylase enzymes. Proline is usually the principal residue that is hydroxylated resulting in hydroxyproline, an essential and abundant component of connective tissues like collagen."
      },
      {
        heading: "Summary",
        text: "The protein obtained by translation undergoes folding and various PTMs such as phosphorylation, alkylation, glycosylation, hydroxylation etc. to give the final functional protein. This adds to the complexity of each protein since the functional protein product does not directly correspond to its gene sequence."
      }
    ]
  },
  {
    id: "techniques",
    title: "Techniques",
    icon: "FlaskConical",
    content: [
      {
        heading: "Proteomics Techniques Requirements",
        bullets: [
          "High resolution: ruling out one dimensional techniques.",
          "High throughput: (if possible, to resolve all the proteins in one experiment and to be easy to automate).",
          "Be compatible with downstream analysis of mass spectrometry."
        ]
      },
      {
        heading: "Two Strategies for Protein Separation",
        numbered: [
          "Two-Dimensional Gel Electrophoresis (2DGE)",
          "Multi-Dimensional Liquid Chromatography (MDLC)"
        ]
      },
      {
        heading: "Separating the Proteome",
        bullets: [
          "The protein genome is separated by several different methods.",
          "Many researchers are first separating portions of the genome, such as isolating organelles, and then analyzing that portion.",
          "This is because often proteins of interest, regulatory proteins are in low abundance.",
          "The most commonly used method is 2-dimensional gel electrophoresis.",
          "Consists of using isoelectric focusing with SDS polyacrylamide gel electrophoresis.",
          "This separate proteins based on isoelectric point.",
          "The isoelectric point is the pH at which the protein has no net charge."
        ]
      },
      {
        heading: "Isoelectric Focusing (IEF)",
        bullets: [
          "pH gradients may be large 2-10 or small 6-7.",
          "Typically this is done with an immobilized pH gradient gel strip or with a tube gel containing a low concentration of polyacrylamide.",
          "Ampholytes are added to create a pH gradient in an electric field and the proteins are loaded.",
          "The IEF gel is placed in an electrophoresis system for up to 24 hours and the proteins form tight bands at their isoelectric point.",
          "The IEF gels are now ready for the second method."
        ]
      },
      {
        heading: "SDS Polyacrylamide Gel Electrophoresis",
        bullets: [
          "The second dimension separates the proteins based on size.",
          "There are two parts, the stacking gel which concentrates the sample and the running gel that is used to separate the proteins.",
          "The IEF gel is soaked in a solution containing chemical to denature the proteins including sodium dodecyl sulfate a detergent which gives the proteins a net negative charge.",
          "This means that all proteins will move in one direction.",
          "The IEF gel is then put in the one long well in the stacking gel, sealed in place with agarose, and the proteins subjected to an electric field to separate.",
          "The larger proteins are found at the top and the smaller ones are found at the bottom of the gel."
        ]
      },
      {
        heading: "2-Dimensional Gel Electrophoresis",
        bullets: [
          "In a 2D gel the proteins appear as spots on the gel rather than bands. These spots can then be further processed or used for mass spectrometry directly.",
          "Further processing usually includes spot excision, trypsin digestion, and mass spectrometry.",
          "Analysis may also include differential 2D gel electrophoresis.",
          "In this case a control and sample are separately labeled with a fluorescent molecule.",
          "The samples are mixed and electrophoresed in the same gels.",
          "A laser scanner is used to identify each spot and a program puts the two images together."
        ]
      },
      {
        heading: "Multi-Dimensional Liquid Chromatography (MDLC)",
        bullets: [
          "Whole proteome is analyzed at once.",
          "Proteome is digested with protease (trypsin).",
          "Digested proteome is injected to HPLC with 2 columns in series (mixed bed ion exchange and reverse phase).",
          "Peptides are eluted from ion exchange onto reverse phase and then separated on reverse phase column.",
          "Peptides then enter ESI-MS-MS."
        ]
      },
      {
        heading: "Mass Spectrometry",
        bullets: [
          "Separates ions based on mass to charge ratio.",
          "Charges are placed on the protein or the peptide by ionization.",
          "Two most common types of ionization are:",
          "Matrix-Assisted Laser Desorption Ionization (MALDI): MALDI causes fragmentation of the protein during ionization. Can be used to get more information about the fragments. Easier to do than ESI.",
          "Electrospray ionization (ESI): ESI can give whole protein masses as well as complex masses. If the proteins is first separated by reverse phase HPLC before injection only the subunits masses will be known."
        ]
      },
      {
        heading: "Protein Microarrays",
        text: "Some researchers have successfully bound proteins to substrates (typically highly engineered slides that have, for example, nanowells or microfluidic channels). One can then screen proteins for various properties, such as the tendency to bind to other molecules - these are functional protein microarrays. Protein microarrays were used to screen yeast proteins for binding activity to calmodulin (a protein that is part of many cellular processes due to its ability to bind to calcium ions)."
      },
      {
        heading: "Shotgun Proteomics",
        text: "In shotgun proteomics one first digests the sample containing proteins so as to generate a set of fragments. Typically, trypsin is used for this, and upon digesting a protein with trypsin generally 30-50 different peptides will be created. One then uses a mass spectrometer to examine the spectrum of a sample.",
        bullets: [
          "Many have explored the use MALDI-TOF and SELDI-TOF for analysis of the trypsin digested samples.",
          "Others have pursued the use of LC-MS/MS for analysis of the resulting mixture."
        ]
      }
    ]
  },
  {
    id: "advantages-disadvantages",
    title: "Pros & Cons",
    icon: "Scale",
    content: [
      {
        heading: "Advantages of Proteomics",
      },
      {
        heading: "1. Comprehensive Understanding of Protein Function",
        text: "Proteomics allows for a global overview of protein expression, modifications, location, and interactions in cells, tissues, or entire organisms. It provides a comprehensive understanding of protein function at a level that cannot be achieved by studying one protein at a time."
      },
      {
        heading: "2. Potential for Novel Biomarker Discovery",
        text: "Proteomics holds considerable potential for discovering novel biomarkers that can be used for disease diagnosis, prognosis, and treatment monitoring. Proteomics can detect changes in protein expression or modification patterns that may indicate disease states."
      },
      {
        heading: "3. Insight into Pathway Analysis",
        text: "Proteomic studies often result in the identification of hundreds or thousands of proteins. Advanced bioinformatics tools can utilize this data to infer active biological pathways, revealing the underlying molecular mechanisms of a particular phenotype."
      },
      {
        heading: "Disadvantages of Proteomics",
      },
      {
        heading: "1. Technical Challenges",
        text: "Proteomics involves complex workflows that can be technically challenging. These include protein extraction, separation, identification, and quantification. Each step can introduce variability and bias, potentially affecting the data's reliability."
      },
      {
        heading: "2. High Equipment and Operational Costs",
        text: "Proteomic experiments often require sophisticated equipment such as mass spectrometers, which can be expensive to purchase and maintain. Additionally, proteomic analyses usually require a significant amount of time and resources."
      },
      {
        heading: "3. Difficulty in Verifying Results",
        text: "The complexity and breadth of proteomic data can make it difficult to validate results. Researchers often need to confirm findings using other biochemical or cell biology techniques, which can be time-consuming and costly."
      },
      {
        heading: "The Future of Proteomics",
        text: "The ongoing development of technologies and methodologies in proteomics, along with the integration of other omics disciplines like genomics, transcriptomics, and metabolomics, promises to overcome some of these limitations, further enhancing our understanding of biology and disease. Despite its complexities, the field of proteomics has a bright future, poised to uncover new insights and breakthroughs in science and medicine."
      }
    ]
  },
  {
    id: "biomarkers",
    title: "Biomarkers",
    icon: "Target",
    content: [
      {
        heading: "What are Biomarkers?",
        text: "A biomarker (biological marker) is an objective, measurable indicator of a normal biological process, a disease, or a response to treatment, found in body fluids (blood, urine) or tissues, helping doctors diagnose, monitor disease, or predict treatment effectiveness, distinct from patient-reported symptoms. Examples range from simple blood pressure to complex genetic markers, providing insights into cellular or organismal health."
      },
      {
        heading: "Common Uses of Biomarkers",
        bullets: [
          "Diagnosis: Detecting the presence of a disease early.",
          "Prognosis: Predicting disease risk or outcome.",
          "Monitoring: Tracking disease progression or treatment response.",
          "Drug Development: Assessing how well a drug works."
        ]
      },
      {
        heading: "Genetic Biomarkers",
        bullets: [
          "Cancer is a genetic disease initiated by a specific gene alternation, such as oncogenes and tumour suppressors that regulate cell proliferation, survival, and other functions.",
          "Gain/loss of gene function is responsible for oncogenic transformation.",
          "Several proto-oncogenes get converted into oncogenes with as little as a point mutation on a chromosome, thereby altering the amount of its product i.e., protein.",
          "Several non-random mutations, and translocations/rearrangement within the regulatory region of the gene are also known to be associated with particular types of malignancy.",
          "Tumor-suppressor genes are thought to play a role in specific tumor e.g., in breast tumor p53, Rb, DCC, Brush-1, BRCA-1, BRCA-2."
        ]
      },
      {
        heading: "Epigenetics",
        text: "Epigenetics is the study of how cells control gene activity without changing the DNA sequence. 'Epi-' means on or above in Greek, and 'epigenetic' describes factors beyond the genetic code. Epigenetic changes are modifications to DNA that regulate whether genes are turned on or off. These modifications are attached to DNA and do not change the sequence of DNA building blocks. Within the complete set of DNA in a cell (genome), all of the modifications that regulate the activity (expression) of the genes is known as the epigenome."
      },
      {
        heading: "Applications of Genetic Biomarkers",
        bullets: [
          "Risk assessment",
          "Diagnosis",
          "Prognosis and treatment predictions",
          "Developing drug targets",
          "Pharmacodynamics and pharmacokinetics"
        ]
      },
      {
        heading: "Proteomic Importance",
        text: "Proteomics is crucial because it studies the entire protein set (proteome) to understand cell function, health, and disease beyond the static gene map, revealing dynamic protein changes in real-time, which is vital for developing precision medicine, early disease diagnostics (like cancer, Alzheimer's), new drug targets, better vaccines, identifying pathogens, and improving food safety and nutrition by analyzing protein activity and interactions.",
        subSections: [
          {
            heading: "Disease Understanding & Biomarker Discovery",
            text: "Proteins drive cellular functions, so studying them reveals disease mechanisms (e.g., Alzheimer's tau protein changes, cancer subtypes) and identifies protein patterns (biomarkers) for earlier, more accurate diagnosis and prognosis than single markers."
          },
          {
            heading: "Precision Medicine",
            text: "By mapping individual protein expression, proteomics helps tailor treatments, like designing drugs that target specific immune-activating proteins, making medicine more personalized."
          },
          {
            heading: "Drug Development & Vaccines",
            text: "It helps find new therapeutic targets and evaluate drug effectiveness, and identifies key proteins from pathogens for vaccine development."
          },
          {
            heading: "Pathogen Identification",
            text: "Advanced proteomics quickly identifies infectious agents, aiding rapid diagnosis and understanding how microbes cause disease."
          },
          {
            heading: "Food Science & Nutrition",
            text: "It ensures food safety, detects adulteration (e.g., soy in meat), verifies product quality (e.g., honey), and analyzes nutrient metabolism for personalized dietary needs."
          },
          {
            heading: "Cellular & Developmental Biology",
            text: "It provides insights into complex processes like immune responses, tissue regeneration, and how cells function and change over time, even at the single-cell level."
          }
        ]
      }
    ]
  },
  {
    id: "quiz",
    title: "Quiz",
    icon: "HelpCircle",
    content: [
      {
        heading: "Proteomics Quiz - Test Your Knowledge",
        text: "Answer these 10 questions to test your understanding of proteomics concepts."
      }
    ]
  }
];

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "What does the proteomic analysis consist of?",
    options: ["A) Separation", "B) Identification", "C) Quantification", "D) All of the above"],
    correctAnswer: 3
  },
  {
    id: 2,
    question: "What are the types of proteomics?",
    options: ["A) Expression Proteomics", "B) Structural Proteomics", "C) Functional Proteomics", "D) All of the above"],
    correctAnswer: 3
  },
  {
    id: 3,
    question: "What are the applications of proteomics?",
    options: ["A) Protein Expression", "B) Protein Localization", "C) Protein Structure Determination", "D) All of the above"],
    correctAnswer: 3
  },
  {
    id: 4,
    question: "Proteomics relies mainly on mass spectrometry.",
    options: ["A) True", "B) False"],
    correctAnswer: 0
  },
  {
    id: 5,
    question: "The collection of proteins that can be produced by a given species is:",
    options: [
      "A) Considered that species' genetic complement.",
      "B) Correlated with the size of the organism.",
      "C) Called the proteome.",
      "D) All of these.",
      "E) None of these"
    ],
    correctAnswer: 2
  },
  {
    id: 6,
    question: "A single microarray may have a surface area of less than three square inches, yet may contain unique spots of tens of thousands of gene sequences.",
    options: ["A) True", "B) False"],
    correctAnswer: 0
  },
  {
    id: 7,
    question: "A cluster analysis is the study of groups of genes that seem to be regulated together.",
    options: ["A) True", "B) False"],
    correctAnswer: 0
  },
  {
    id: 8,
    question: "In two dimensional gel electrophoresis:",
    options: [
      "A) Different forms of the same protein will tend to migrate at the same position.",
      "B) Up to about a hundred different proteins can be distinguished from each other.",
      "C) Proteins with similar functions will be located near each other.",
      "D) All of these.",
      "E) None of these."
    ],
    correctAnswer: 0
  },
  {
    id: 9,
    question: "You have cloned a new gene from your favorite species of experimental organism. Which technique would provide information about the function of this gene?",
    options: [
      "A) Comparison of regulatory sequences to other DNA sequences in this organism.",
      "B) Comparison of regulatory sequences to DNA sequences from other organisms.",
      "C) Comparison of the gene sequence to other DNA sequences in this organism.",
      "D) Comparison of the gene sequence to DNA sequences from other organisms.",
      "E) None of these."
    ],
    correctAnswer: 3
  },
  {
    id: 10,
    question: "Which technique offers peptide mass and sequence analysis in proteomics?",
    options: ["a) PCR", "b) Mass spectrometry", "c) Electrophoresis", "d) Western blot"],
    correctAnswer: 1
  }
];
