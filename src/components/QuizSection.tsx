import { useState } from 'react';
import { ClayCard } from './ClayCard';
import { quizQuestions } from '@/data/proteomicsContent';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, XCircle, RotateCcw, Award } from 'lucide-react';

export function QuizSection() {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [showResults, setShowResults] = useState(false);

  const handleSelect = (questionId: number, optionIndex: number) => {
    if (showResults) return;
    setSelectedAnswers(prev => ({
      ...prev,
      [questionId]: optionIndex
    }));
  };

  const handleCheck = () => {
    setShowResults(true);
  };

  const handleReset = () => {
    setSelectedAnswers({});
    setShowResults(false);
  };

  const correctCount = quizQuestions.filter(
    q => selectedAnswers[q.id] === q.correctAnswer
  ).length;

  const allAnswered = quizQuestions.every(q => selectedAnswers[q.id] !== undefined);

  return (
    <div className="space-y-6">
      {/* Score Card */}
      {showResults && (
        <ClayCard className="text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Award className="w-8 h-8 text-amber-500" />
            <h3 className="text-2xl font-bold text-slate-800">Quiz Results</h3>
          </div>
          <div className="text-5xl font-bold mb-2">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-emerald-500">
              {correctCount}
            </span>
            <span className="text-slate-400"> / {quizQuestions.length}</span>
          </div>
          <p className="text-slate-600 mb-4">
            {correctCount >= 8 ? 'Excellent! You have a great understanding of proteomics!' :
             correctCount >= 6 ? 'Good job! Keep learning about proteomics.' :
             'Keep studying! Review the content and try again.'}
          </p>
          <button
            onClick={handleReset}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-br from-teal-400 to-emerald-500 text-white font-medium hover:from-teal-500 hover:to-emerald-600 transition-all"
            style={{ boxShadow: '4px 4px 12px rgba(0,0,0,0.15)' }}
          >
            <RotateCcw className="w-4 h-4" />
            Try Again
          </button>
        </ClayCard>
      )}

      {/* Questions */}
      {quizQuestions.map((question, qIndex) => (
        <ClayCard key={question.id} delay={qIndex * 0.08}>
          <div className="flex items-start gap-3 mb-4">
            <span 
              className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-teal-400 to-emerald-500 text-white flex items-center justify-center text-sm font-bold"
              style={{ boxShadow: '3px 3px 6px rgba(0,0,0,0.1)' }}
            >
              {question.id}
            </span>
            <h3 className="text-lg font-semibold text-slate-800 pt-2">
              {question.question}
            </h3>
          </div>

          <div className="space-y-2 ml-13 pl-2">
            {question.options.map((option, oIndex) => {
              const isSelected = selectedAnswers[question.id] === oIndex;
              const isCorrect = oIndex === question.correctAnswer;
              const showCorrect = showResults && isCorrect;
              const showWrong = showResults && isSelected && !isCorrect;

              return (
                <motion.button
                  key={oIndex}
                  whileHover={!showResults ? { scale: 1.01 } : {}}
                  whileTap={!showResults ? { scale: 0.99 } : {}}
                  onClick={() => handleSelect(question.id, oIndex)}
                  className={`
                    w-full text-left px-4 py-3 rounded-xl transition-all duration-300 flex items-center gap-3
                    ${showCorrect 
                      ? 'bg-emerald-50 border-2 border-emerald-400 text-emerald-700' 
                      : showWrong
                        ? 'bg-red-50 border-2 border-red-400 text-red-700'
                        : isSelected
                          ? 'bg-teal-50 border-2 border-teal-400 text-teal-700'
                          : 'bg-slate-50 border-2 border-transparent text-slate-600 hover:bg-slate-100'
                    }
                  `}
                  style={{
                    boxShadow: isSelected || showCorrect || showWrong
                      ? 'inset 2px 2px 4px rgba(0,0,0,0.05)'
                      : '4px 4px 8px rgba(0,0,0,0.04)',
                  }}
                >
                  <span className="flex-shrink-0">
                    {showCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-500" />}
                    {showWrong && <XCircle className="w-5 h-5 text-red-500" />}
                    {!showCorrect && !showWrong && (
                      <span className={`
                        w-5 h-5 rounded-full border-2 flex items-center justify-center text-xs
                        ${isSelected 
                          ? 'border-teal-500 bg-teal-500 text-white' 
                          : 'border-slate-300'
                        }
                      `}>
                        {String.fromCharCode(65 + oIndex)}
                      </span>
                    )}
                  </span>
                  <span className="text-sm">{option}</span>
                </motion.button>
              );
            })}
          </div>

          <AnimatePresence>
            {showResults && selectedAnswers[question.id] !== undefined && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-3 ml-13 pl-2"
              >
                {selectedAnswers[question.id] === question.correctAnswer ? (
                  <p className="text-emerald-600 text-sm font-medium flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4" /> Correct!
                  </p>
                ) : (
                  <p className="text-red-500 text-sm">
                    <XCircle className="w-4 h-4 inline mr-1" />
                    The correct answer is: {question.options[question.correctAnswer]}
                  </p>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </ClayCard>
      ))}

      {/* Check Button */}
      {!showResults && (
        <motion.div 
          className="flex justify-center pt-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <button
            onClick={handleCheck}
            disabled={!allAnswered}
            className={`
              px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300
              ${allAnswered
                ? 'bg-gradient-to-br from-teal-400 to-emerald-500 text-white hover:from-teal-500 hover:to-emerald-600 cursor-pointer'
                : 'bg-slate-200 text-slate-400 cursor-not-allowed'
              }
            `}
            style={{
              boxShadow: allAnswered
                ? '8px 8px 16px rgba(0,0,0,0.12), inset 2px 2px 4px rgba(255,255,255,0.3)'
                : 'none',
            }}
          >
            Check Answers ({Object.keys(selectedAnswers).length}/{quizQuestions.length} answered)
          </button>
        </motion.div>
      )}
    </div>
  );
}
