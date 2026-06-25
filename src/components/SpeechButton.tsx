import { Volume2, VolumeX } from 'lucide-react';
import { useSpeech } from '@/hooks/useSpeech';
import { motion } from 'framer-motion';

interface SpeechButtonProps {
  text: string;
  className?: string;
}

export function SpeechButton({ text, className = '' }: SpeechButtonProps) {
  const { isSpeaking, currentText, speak, stop } = useSpeech();
  const isActive = isSpeaking && currentText === text;

  const handleClick = () => {
    if (isActive) {
      stop();
    } else {
      speak(text);
    }
  };

  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={handleClick}
      className={`inline-flex items-center justify-center w-8 h-8 rounded-full transition-all duration-300 ${
        isActive
          ? 'bg-red-100 text-red-500 shadow-inner'
          : 'bg-gradient-to-br from-emerald-50 to-teal-100 text-teal-600 shadow-md hover:shadow-lg'
      } ${className}`}
      title={isActive ? 'Stop reading' : 'Listen to this section'}
    >
      {isActive ? (
        <VolumeX className="w-4 h-4" />
      ) : (
        <Volume2 className="w-4 h-4" />
      )}
    </motion.button>
  );
}
