import { ClayCard } from './ClayCard';
import { SpeechButton } from './SpeechButton';
import { motion } from 'framer-motion';
import type { Section } from '@/data/proteomicsContent';
import { CheckCircle2 } from 'lucide-react';

interface ContentSectionProps {
  sections: Section[];
  topicId: string;
}

export function ContentSection({ sections, topicId }: ContentSectionProps) {
  const getTextFromSection = (section: Section): string => {
    const parts: string[] = [];
    if (section.heading) parts.push(section.heading);
    if (section.text) parts.push(section.text);
    if (section.bullets) parts.push(...section.bullets);
    if (section.numbered) parts.push(...section.numbered);
    if (section.subSections) {
      section.subSections.forEach(sub => {
        parts.push(sub.heading);
        parts.push(sub.text);
      });
    }
    return parts.join('. ');
  };

  return (
    <div className="space-y-6">
      {sections.map((section, index) => (
        <ClayCard key={`${topicId}-section-${index}`} delay={index * 0.1}>
          <div className="flex items-start justify-between gap-4 mb-4">
            {section.heading && (
              <h3 className="text-xl md:text-2xl font-bold text-slate-800 leading-tight">
                {section.heading}
              </h3>
            )}
            <SpeechButton text={getTextFromSection(section)} />
          </div>

          {section.text && (
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-slate-600 leading-relaxed mb-4"
            >
              {section.text}
            </motion.p>
          )}

          {section.bullets && section.bullets.length > 0 && (
            <ul className="space-y-3">
              {section.bullets.map((bullet, bIndex) => (
                <motion.li
                  key={bIndex}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * bIndex }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-teal-500 mt-0.5 flex-shrink-0" />
                  <span className="text-slate-600 leading-relaxed">{bullet}</span>
                </motion.li>
              ))}
            </ul>
          )}

          {section.numbered && section.numbered.length > 0 && (
            <ol className="space-y-4">
              {section.numbered.map((item, nIndex) => (
                <motion.li
                  key={nIndex}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * nIndex }}
                  className="flex items-start gap-4"
                >
                  <span 
                    className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-teal-400 to-emerald-500 text-white flex items-center justify-center text-sm font-bold"
                    style={{ boxShadow: '3px 3px 6px rgba(0,0,0,0.1)' }}
                  >
                    {nIndex + 1}
                  </span>
                  <span className="text-slate-600 leading-relaxed pt-1">{item}</span>
                </motion.li>
              ))}
            </ol>
          )}

          {section.subSections && section.subSections.length > 0 && (
            <div className="mt-6 space-y-4">
              {section.subSections.map((sub, sIndex) => (
                <motion.div
                  key={sIndex}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 * sIndex }}
                  className="pl-4 border-l-4 border-teal-300"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <h4 className="font-semibold text-slate-700">{sub.heading}</h4>
                    <SpeechButton text={`${sub.heading}. ${sub.text}`} />
                  </div>
                  <p className="text-slate-600 leading-relaxed">{sub.text}</p>
                </motion.div>
              ))}
            </div>
          )}
        </ClayCard>
      ))}
    </div>
  );
}
