import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface ClayCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function ClayCard({ children, className = '', delay = 0 }: ClayCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className={`bg-white rounded-[2rem] p-6 md:p-8 ${className}`}
      style={{
        boxShadow: `
          inset -8px -8px 16px rgba(0,0,0,0.08),
          inset 8px 8px 16px rgba(255,255,255,0.9),
          12px 12px 24px rgba(0,0,0,0.1),
          -4px -4px 12px rgba(255,255,255,0.8)
        `,
      }}
    >
      {children}
    </motion.div>
  );
}

export function ClayButton({ 
  children, 
  onClick, 
  active = false,
  className = '' 
}: { 
  children: ReactNode; 
  onClick?: () => void; 
  active?: boolean;
  className?: string;
}) {
  return (
    <motion.button
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`
        relative px-6 py-3 rounded-2xl font-medium transition-all duration-300
        ${active 
          ? 'bg-gradient-to-br from-teal-400 to-emerald-500 text-white' 
          : 'bg-gradient-to-br from-slate-50 to-gray-100 text-slate-700 hover:from-teal-50 hover:to-emerald-50'
        }
        ${className}
      `}
      style={{
        boxShadow: active
          ? 'inset 2px 2px 4px rgba(255,255,255,0.4), inset -2px -2px 4px rgba(0,0,0,0.1), 4px 4px 12px rgba(0,0,0,0.15)'
          : '8px 8px 16px rgba(0,0,0,0.08), -4px -4px 12px rgba(255,255,255,0.9), inset 1px 1px 2px rgba(255,255,255,0.8)',
      }}
    >
      {children}
    </motion.button>
  );
}

export function ClayTab({ 
  children, 
  onClick, 
  active = false 
}: { 
  children: ReactNode; 
  onClick?: () => void; 
  active?: boolean;
}) {
  return (
    <motion.button
      whileHover={{ scale: 1.03, y: -2 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className={`
        relative px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 whitespace-nowrap
        ${active 
          ? 'bg-gradient-to-br from-teal-400 to-emerald-500 text-white' 
          : 'bg-white/60 text-slate-600 hover:bg-white hover:text-teal-600'
        }
      `}
      style={{
        boxShadow: active
          ? 'inset 2px 2px 4px rgba(255,255,255,0.4), inset -2px -2px 4px rgba(0,0,0,0.1), 4px 4px 12px rgba(0,0,0,0.15)'
          : '6px 6px 12px rgba(0,0,0,0.06), -3px -3px 8px rgba(255,255,255,0.8), inset 1px 1px 2px rgba(255,255,255,0.9)',
      }}
    >
      {children}
    </motion.button>
  );
}

export function ClayBadge({ children, color = 'teal' }: { children: ReactNode; color?: 'teal' | 'purple' | 'amber' | 'rose' | 'blue'; }) {
  const colorMap = {
    teal: 'from-teal-400 to-emerald-400',
    purple: 'from-purple-400 to-violet-400',
    amber: 'from-amber-400 to-orange-400',
    rose: 'from-rose-400 to-pink-400',
    blue: 'from-blue-400 to-cyan-400',
  };

  return (
    <span 
      className={`inline-block px-3 py-1 rounded-full text-xs font-semibold text-white bg-gradient-to-r ${colorMap[color]}`}
      style={{
        boxShadow: '3px 3px 6px rgba(0,0,0,0.1), inset 1px 1px 2px rgba(255,255,255,0.3)',
      }}
    >
      {children}
    </span>
  );
}
