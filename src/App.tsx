import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Dna, Layers, Microscope, GitBranch, Activity, 
  FileText, Settings, FlaskConical, Scale, Target, HelpCircle,
  BookOpen, Volume2, ChevronRight, GraduationCap, DnaIcon, AlignLeft
} from 'lucide-react';
import { topics } from '@/data/proteomicsContent';
import { ContentSection } from '@/components/ContentSection';
import { QuizSection } from '@/components/QuizSection';
import { ClayTab } from '@/components/ClayCard';
import { SpeechButton } from '@/components/SpeechButton';
import { 
  CentralDogmaViz, ProteinStructureViz, ProteomicsTypesViz, 
  PTMsViz, TechniquesViz 
} from '@/components/Visualizations';
import './App.css';

const iconMap: Record<string, React.ElementType> = {
  Dna, Rna: AlignLeft, Layers, Microscope, GitBranch, Activity,
  FileText, Settings, FlaskConical, Scale, Target, HelpCircle,
};

function App() {
  const [activeTab, setActiveTab] = useState('central-dogma');
  const tabsRef = useRef<HTMLDivElement>(null);

  const activeTopic = topics.find(t => t.id === activeTab);

  // Scroll tabs into view on mobile
  useEffect(() => {
    if (tabsRef.current) {
      const activeButton = tabsRef.current.querySelector(`[data-tab="${activeTab}"]`);
      if (activeButton) {
        activeButton.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }
    }
  }, [activeTab]);

  const handlePrevTab = () => {
    const currentIndex = topics.findIndex(t => t.id === activeTab);
    if (currentIndex > 0) {
      setActiveTab(topics[currentIndex - 1].id);
    }
  };

  const handleNextTab = () => {
    const currentIndex = topics.findIndex(t => t.id === activeTab);
    if (currentIndex < topics.length - 1) {
      setActiveTab(topics[currentIndex + 1].id);
    }
  };

  const renderVisualization = () => {
    switch (activeTab) {
      case 'central-dogma':
        return <CentralDogmaViz />;
      case 'protein-structure':
        return <ProteinStructureViz />;
      case 'types-of-proteomics':
        return <ProteomicsTypesViz />;
      case 'post-translational':
        return <PTMsViz />;
      case 'techniques':
        return <TechniquesViz />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-gray-50 to-stone-100">
      {/* Header */}
      <header 
        className="sticky top-0 z-50 backdrop-blur-xl bg-white/70 border-b border-white/50"
        style={{ boxShadow: '0 4px 30px rgba(0,0,0,0.05)' }}
      >
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Logo / Title */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-4"
            >
              <div 
                className="w-14 h-14 rounded-2xl bg-gradient-to-br from-teal-400 to-emerald-500 flex items-center justify-center"
                style={{ boxShadow: '6px 6px 16px rgba(0,0,0,0.12), inset 2px 2px 4px rgba(255,255,255,0.3)' }}
              >
                <DnaIcon className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-800 leading-tight">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-500 to-emerald-500">
                    Proteomes
                  </span>
                </h1>
                <p className="text-sm text-slate-500 flex items-center gap-1">
                  <GraduationCap className="w-3.5 h-3.5" />
                  by Yousef Eissa
                </p>
              </div>
            </motion.div>

            {/* Navigation Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3"
            >
              <div 
                className="px-4 py-2 rounded-xl bg-white/80 flex items-center gap-2"
                style={{ boxShadow: '4px 4px 10px rgba(0,0,0,0.05), inset 1px 1px 2px rgba(255,255,255,0.8)' }}
              >
                <BookOpen className="w-4 h-4 text-teal-500" />
                <span className="text-sm text-slate-600">
                  {topics.findIndex(t => t.id === activeTab) + 1} / {topics.length}
                </span>
              </div>
              <div 
                className="px-4 py-2 rounded-xl bg-white/80 flex items-center gap-2"
                style={{ boxShadow: '4px 4px 10px rgba(0,0,0,0.05), inset 1px 1px 2px rgba(255,255,255,0.8)' }}
              >
                <Volume2 className="w-4 h-4 text-teal-500" />
                <span className="text-sm text-slate-600">Speech Enabled</span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div 
          ref={tabsRef}
          className="max-w-7xl mx-auto px-4 pb-3 overflow-x-auto scrollbar-hide"
        >
          <div className="flex gap-2 min-w-max">
            {topics.map((topic) => {
              const Icon = iconMap[topic.icon] || BookOpen;
              return (
                <ClayTab
                  key={topic.id}
                  active={activeTab === topic.id}
                  onClick={() => setActiveTab(topic.id)}
                >
                  <span data-tab={topic.id} className="flex items-center gap-1.5">
                    <Icon className="w-4 h-4" />
                    <span className="hidden sm:inline">{topic.title}</span>
                  </span>
                </ClayTab>
              );
            })}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {/* Topic Header */}
            <div className="mb-8">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="flex items-center gap-3 mb-2"
              >
                {activeTopic && (() => {
                  const Icon = iconMap[activeTopic.icon] || BookOpen;
                  return (
                    <div 
                      className="w-12 h-12 rounded-2xl bg-gradient-to-br from-teal-400 to-emerald-500 flex items-center justify-center"
                      style={{ boxShadow: '6px 6px 16px rgba(0,0,0,0.1), inset 2px 2px 4px rgba(255,255,255,0.3)' }}
                    >
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                  );
                })()}
                <h2 className="text-3xl md:text-4xl font-bold text-slate-800">
                  {activeTopic?.title}
                </h2>
              </motion.div>
              <div className="flex items-center gap-2 ml-15">
                <span className="text-sm text-slate-400">Topic {topics.findIndex(t => t.id === activeTab) + 1} of {topics.length}</span>
                {activeTopic && (
                  <SpeechButton 
                    text={activeTopic.content.map(s => {
                      const parts: string[] = [];
                      if (s.heading) parts.push(s.heading);
                      if (s.text) parts.push(s.text);
                      if (s.bullets) parts.push(...s.bullets);
                      if (s.numbered) parts.push(...s.numbered);
                      return parts.join('. ');
                    }).join('. ')} 
                  />
                )}
              </div>
            </div>

            {/* Visualization (if available for this topic) */}
            {renderVisualization()}

            {/* Content */}
            {activeTab === 'quiz' ? (
              <QuizSection />
            ) : (
              activeTopic && <ContentSection sections={activeTopic.content} topicId={activeTopic.id} />
            )}
          </motion.div>
        </AnimatePresence>

        {/* Navigation Footer */}
        <div className="mt-12 flex items-center justify-between">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handlePrevTab}
            disabled={topics.findIndex(t => t.id === activeTab) === 0}
            className={`px-6 py-3 rounded-2xl font-medium transition-all duration-300 ${
              topics.findIndex(t => t.id === activeTab) === 0
                ? 'bg-slate-100 text-slate-300 cursor-not-allowed'
                : 'bg-white text-slate-600 hover:text-teal-600'
            }`}
            style={
              topics.findIndex(t => t.id === activeTab) === 0
                ? {}
                : { boxShadow: '6px 6px 12px rgba(0,0,0,0.06), -3px -3px 8px rgba(255,255,255,0.8)' }
            }
          >
            <span className="flex items-center gap-2">
              <ChevronRight className="w-4 h-4 rotate-180" />
              Previous
            </span>
          </motion.button>

          <div className="flex gap-2">
            {topics.map((topic) => (
              <button
                key={topic.id}
                onClick={() => setActiveTab(topic.id)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  activeTab === topic.id
                    ? 'bg-gradient-to-r from-teal-400 to-emerald-500 w-8'
                    : 'bg-slate-200 hover:bg-slate-300'
                }`}
                title={topic.title}
              />
            ))}
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleNextTab}
            disabled={topics.findIndex(t => t.id === activeTab) === topics.length - 1}
            className={`px-6 py-3 rounded-2xl font-medium transition-all duration-300 ${
              topics.findIndex(t => t.id === activeTab) === topics.length - 1
                ? 'bg-slate-100 text-slate-300 cursor-not-allowed'
                : 'bg-gradient-to-br from-teal-400 to-emerald-500 text-white'
            }`}
            style={
              topics.findIndex(t => t.id === activeTab) === topics.length - 1
                ? {}
                : { boxShadow: '6px 6px 16px rgba(0,0,0,0.12), inset 2px 2px 4px rgba(255,255,255,0.3)' }
            }
          >
            <span className="flex items-center gap-2">
              Next
              <ChevronRight className="w-4 h-4" />
            </span>
          </motion.button>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-16 border-t border-slate-200/50 bg-white/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div 
                className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-400 to-emerald-500 flex items-center justify-center"
                style={{ boxShadow: '4px 4px 10px rgba(0,0,0,0.1)' }}
              >
                <Dna className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-semibold text-slate-700">Proteomes</p>
                <p className="text-xs text-slate-400">by Yousef Eissa</p>
              </div>
            </div>
            <div className="text-center md:text-right">
              <p className="text-sm text-slate-500">
                Comprehensive Proteomics Educational Resource
              </p>
              <p className="text-xs text-slate-400 mt-1">
                For 4th Year Biochemistry Students &bull; 2026
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
