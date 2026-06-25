import { ClayCard } from './ClayCard';
import { motion } from 'framer-motion';
import { SpeechButton } from './SpeechButton';

export function CentralDogmaViz() {
  return (
    <ClayCard className="mb-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-slate-800">Central Dogma Flow</h3>
        <SpeechButton text="DNA makes RNA, and RNA makes protein. This is the central dogma of molecular biology, first stated by Francis Crick in 1957. DNA replication copies DNA to DNA during cell division. Transcription copies DNA to RNA. Translation uses RNA as a template to synthesize proteins." />
      </div>
      <div className="flex flex-col md:flex-row items-center justify-center gap-4 py-6">
        {/* DNA */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', delay: 0.1 }}
          className="relative"
        >
          <div 
            className="w-28 h-28 rounded-3xl bg-gradient-to-br from-blue-400 to-indigo-600 flex flex-col items-center justify-center text-white"
            style={{ boxShadow: '8px 8px 20px rgba(0,0,0,0.2), inset 3px 3px 6px rgba(255,255,255,0.3)' }}
          >
            <span className="text-2xl font-bold">DNA</span>
            <span className="text-xs opacity-80 mt-1">Deoxyribonucleic</span>
          </div>
        </motion.div>

        {/* Arrow - Replication */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col items-center"
        >
          <div className="text-xs text-slate-500 mb-1 font-medium">Replication</div>
          <div className="w-16 md:w-20 h-1 bg-gradient-to-r from-blue-400 to-blue-500 rounded-full relative">
            <div className="absolute right-0 -top-1 w-3 h-3 border-t-2 border-r-2 border-blue-500 rotate-45" />
          </div>
        </motion.div>

        {/* DNA Copy */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', delay: 0.2 }}
        >
          <div 
            className="w-28 h-28 rounded-3xl bg-gradient-to-br from-blue-500 to-indigo-700 flex flex-col items-center justify-center text-white"
            style={{ boxShadow: '8px 8px 20px rgba(0,0,0,0.2), inset 3px 3px 6px rgba(255,255,255,0.3)' }}
          >
            <span className="text-2xl font-bold">DNA</span>
            <span className="text-xs opacity-80 mt-1">Copy</span>
          </div>
        </motion.div>

        {/* Vertical connector for transcription */}
        <div className="hidden md:block w-4" />
      </div>

      {/* Transcription to Translation flow */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-4">
        {/* DNA */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', delay: 0.4 }}
        >
          <div 
            className="w-28 h-28 rounded-3xl bg-gradient-to-br from-blue-400 to-indigo-600 flex flex-col items-center justify-center text-white"
            style={{ boxShadow: '8px 8px 20px rgba(0,0,0,0.2), inset 3px 3px 6px rgba(255,255,255,0.3)' }}
          >
            <span className="text-2xl font-bold">DNA</span>
          </div>
        </motion.div>

        {/* Arrow - Transcription */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6 }}
          className="flex flex-col items-center"
        >
          <div className="text-xs text-slate-500 mb-1 font-medium">Transcription</div>
          <div className="w-16 md:w-20 h-1 bg-gradient-to-r from-blue-400 to-green-500 rounded-full relative">
            <div className="absolute right-0 -top-1 w-3 h-3 border-t-2 border-r-2 border-green-500 rotate-45" />
          </div>
        </motion.div>

        {/* RNA */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', delay: 0.5 }}
        >
          <div 
            className="w-28 h-28 rounded-3xl bg-gradient-to-br from-green-400 to-emerald-600 flex flex-col items-center justify-center text-white"
            style={{ boxShadow: '8px 8px 20px rgba(0,0,0,0.2), inset 3px 3px 6px rgba(255,255,255,0.3)' }}
          >
            <span className="text-2xl font-bold">RNA</span>
            <span className="text-xs opacity-80 mt-1">Ribonucleic</span>
          </div>
        </motion.div>

        {/* Arrow - Translation */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.8 }}
          className="flex flex-col items-center"
        >
          <div className="text-xs text-slate-500 mb-1 font-medium">Translation</div>
          <div className="w-16 md:w-20 h-1 bg-gradient-to-r from-green-500 to-amber-500 rounded-full relative">
            <div className="absolute right-0 -top-1 w-3 h-3 border-t-2 border-r-2 border-amber-500 rotate-45" />
          </div>
        </motion.div>

        {/* Protein */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', delay: 0.7 }}
        >
          <div 
            className="w-28 h-28 rounded-3xl bg-gradient-to-br from-amber-400 to-orange-600 flex flex-col items-center justify-center text-white"
            style={{ boxShadow: '8px 8px 20px rgba(0,0,0,0.2), inset 3px 3px 6px rgba(255,255,255,0.3)' }}
          >
            <span className="text-2xl font-bold">Protein</span>
            <span className="text-xs opacity-80 mt-1">Amino Acids</span>
          </div>
        </motion.div>
      </div>
    </ClayCard>
  );
}

export function ProteinStructureViz() {
  const levels = [
    { name: 'Primary', desc: 'Linear amino acid sequence', color: 'from-rose-400 to-pink-500', height: 'h-8' },
    { name: 'Secondary', desc: 'α-helix, β-sheet folding', color: 'from-purple-400 to-violet-500', height: 'h-12' },
    { name: 'Tertiary', desc: '3D structure', color: 'from-blue-400 to-indigo-500', height: 'h-20' },
    { name: 'Quaternary', desc: 'Multiple subunits', color: 'from-teal-400 to-emerald-500', height: 'h-28' },
  ];

  return (
    <ClayCard className="mb-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-slate-800">Protein Structure Levels</h3>
        <SpeechButton text="There are four levels of protein structure. Primary structure is the linear amino acid sequence. Secondary structure includes alpha helix and beta sheet folding. Tertiary structure is the three-dimensional structure. Quaternary structure is the structure of several protein subunits in one complex." />
      </div>
      <div className="space-y-4">
        {levels.map((level, index) => (
          <motion.div
            key={level.name}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.15 }}
            className="flex items-center gap-4"
          >
            <div 
              className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${level.color} flex items-center justify-center text-white font-bold text-lg flex-shrink-0`}
              style={{ boxShadow: '6px 6px 12px rgba(0,0,0,0.15), inset 2px 2px 4px rgba(255,255,255,0.3)' }}
            >
              {index + 1}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-1">
                <h4 className="font-bold text-slate-700">{level.name}</h4>
                <span className="text-xs text-slate-500">{level.desc}</span>
              </div>
              <div 
                className={`${level.height} rounded-xl bg-gradient-to-r ${level.color} opacity-70`}
                style={{ boxShadow: 'inset 2px 2px 4px rgba(0,0,0,0.1)' }}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </ClayCard>
  );
}

export function ProteomicsTypesViz() {
  const types = [
    { 
      name: 'Structural', 
      color: 'from-blue-400 to-cyan-500',
      items: ['X-ray Crystallography', 'NMR Spectroscopy', 'Cell Map', 'Protein Complexes']
    },
    { 
      name: 'Expressional', 
      color: 'from-purple-400 to-violet-500',
      items: ['Electrophoresis', 'Protein Chips', 'Mass Spectrometry', 'Microsequencing']
    },
    { 
      name: 'Functional', 
      color: 'from-green-400 to-emerald-500',
      items: ['Yeast 2-Hybrid', 'Functional Assays', 'Ligand Chips', 'Motif Analysis']
    },
  ];

  return (
    <ClayCard className="mb-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-slate-800">Three Types of Proteomics</h3>
        <SpeechButton text="There are three main types of proteomics. Structural proteomics uses high throughput X-ray crystallography and NMR spectroscopy to map protein structures. Expressional or analytical proteomics uses electrophoresis, protein chips, and mass spectrometry to study protein expression levels. Functional or interaction proteomics uses yeast two hybrid systems and functional assays to understand protein interactions and functions." />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {types.map((type, index) => (
          <motion.div
            key={type.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.15 }}
            className="rounded-2xl p-4 bg-gradient-to-b from-white to-slate-50"
            style={{ boxShadow: '6px 6px 12px rgba(0,0,0,0.06), -3px -3px 8px rgba(255,255,255,0.8)' }}
          >
            <div 
              className={`w-full h-12 rounded-xl bg-gradient-to-r ${type.color} flex items-center justify-center mb-4`}
              style={{ boxShadow: '4px 4px 8px rgba(0,0,0,0.1), inset 1px 1px 3px rgba(255,255,255,0.3)' }}
            >
              <span className="text-white font-bold">{type.name}</span>
            </div>
            <ul className="space-y-2">
              {type.items.map((item, i) => (
                <li key={i} className="text-sm text-slate-600 flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full bg-gradient-to-r ${type.color}`} />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </ClayCard>
  );
}

export function PTMsViz() {
  const ptms = [
    { name: 'Phosphorylation', desc: 'Add phosphate to Ser, Thr, Tyr', color: 'from-amber-400 to-orange-500' },
    { name: 'Glycosylation', desc: 'Add sugars to Asn, Ser, Thr', color: 'from-pink-400 to-rose-500' },
    { name: 'Methylation', desc: 'Add methyl to Lys, Arg', color: 'from-teal-400 to-cyan-500' },
    { name: 'Hydroxylation', desc: 'Add OH to Proline', color: 'from-violet-400 to-purple-500' },
  ];

  return (
    <ClayCard className="mb-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-slate-800">Post-Translational Modifications</h3>
        <SpeechButton text="Post-translational modifications include phosphorylation, which adds a phosphate group to serine, threonine or tyrosine. Glycosylation adds sugars to asparagine, serine, or threonine. Methylation adds a methyl group to lysine or arginine. Hydroxylation adds a hydroxyl group to proline." />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {ptms.map((ptm, index) => (
          <motion.div
            key={ptm.name}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className="rounded-2xl p-4"
            style={{
              boxShadow: '6px 6px 12px rgba(0,0,0,0.06), -3px -3px 8px rgba(255,255,255,0.8), inset 1px 1px 2px rgba(255,255,255,0.9)',
            }}
          >
            <div className="flex items-center gap-3 mb-2">
              <div 
                className={`w-10 h-10 rounded-xl bg-gradient-to-br ${ptm.color} flex items-center justify-center text-white text-sm font-bold`}
                style={{ boxShadow: '3px 3px 6px rgba(0,0,0,0.1)' }}
              >
                {ptm.name[0]}
              </div>
              <h4 className="font-bold text-slate-700">{ptm.name}</h4>
            </div>
            <p className="text-sm text-slate-500">{ptm.desc}</p>
          </motion.div>
        ))}
      </div>
    </ClayCard>
  );
}

export function TechniquesViz() {
  const techniques = [
    { name: '2D Gel Electrophoresis', step: '1', color: 'from-blue-400 to-indigo-500' },
    { name: 'IEF (pH Gradient)', step: '2', color: 'from-indigo-400 to-violet-500' },
    { name: 'SDS-PAGE (Size)', step: '3', color: 'from-violet-400 to-purple-500' },
    { name: 'Mass Spectrometry', step: '4', color: 'from-purple-400 to-pink-500' },
    { name: 'Protein Identification', step: '5', color: 'from-pink-400 to-rose-500' },
  ];

  return (
    <ClayCard className="mb-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-slate-800">Proteomics Workflow</h3>
        <SpeechButton text="The proteomics workflow involves several steps. First, two-dimensional gel electrophoresis separates proteins. Isoelectric focusing separates by pH gradient. SDS-PAGE separates by size. Mass spectrometry identifies proteins. Finally, protein identification is achieved through database matching." />
      </div>
      <div className="flex flex-col gap-3">
        {techniques.map((tech, index) => (
          <motion.div
            key={tech.name}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex items-center gap-4"
          >
            <div 
              className={`w-10 h-10 rounded-full bg-gradient-to-br ${tech.color} flex items-center justify-center text-white font-bold`}
              style={{ boxShadow: '4px 4px 8px rgba(0,0,0,0.12)' }}
            >
              {tech.step}
            </div>
            <div 
              className="flex-1 h-12 rounded-xl flex items-center px-4 bg-white"
              style={{ boxShadow: 'inset 3px 3px 6px rgba(0,0,0,0.06), inset -2px -2px 4px rgba(255,255,255,0.8)' }}
            >
              <span className="font-medium text-slate-700">{tech.name}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </ClayCard>
  );
}
