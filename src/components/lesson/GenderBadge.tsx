/**
 * GenderBadge Component
 * Displays German grammatical gender indicator with color coding
 * Used in lessons and vocabulary items
 */

import type { GermanGender } from '../../types/lesson';

interface GenderBadgeProps {
  gender?: GermanGender;
  className?: string;
  showLabel?: boolean;
  showTranslation?: boolean;
  variant?: 'default' | 'subtle';
}

const genderConfig: Record<GermanGender, { label: string; translation: string; colorClass: string; icon: string; subtleColor: string }> = {
  masculine: {
    label: 'der',
    translation: 'masculino',
    colorClass: 'gender-masculine',
    subtleColor: 'text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-blue-900/30',
    icon: '♂',
  },
  feminine: {
    label: 'die',
    translation: 'feminino',
    colorClass: 'gender-feminine',
    subtleColor: 'text-pink-600 dark:text-pink-400 bg-pink-100 dark:bg-pink-900/30',
    icon: '♀',
  },
  neuter: {
    label: 'das',
    translation: 'neutro',
    colorClass: 'gender-neuter',
    subtleColor: 'text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-900/30',
    icon: '⚪',
  },
  plural: {
    label: 'die',
    translation: 'plural',
    colorClass: 'gender-plural',
    subtleColor: 'text-amber-600 dark:text-amber-400 bg-amber-100 dark:bg-amber-900/30',
    icon: '🧩',
  },
};

export function GenderBadge({
  gender,
  className = '',
  showLabel = true,
  showTranslation = true,
  variant = 'default',
}: GenderBadgeProps) {
  // Don't render anything if no gender is provided
  if (!gender) return null;

  const config = genderConfig[gender];

  if (variant === 'subtle') {
    return (
      <div
        className={`inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium rounded-full transition-colors ${config.subtleColor} ${className}`}
        title={`${config.translation} - ${config.label}`}
      >
        <span className="opacity-80">{config.icon}</span>
        {showLabel && (
          <span className="bg-white/80 dark:bg-gray-800/80 px-1.5 py-0.5 rounded">
            {config.label}
          </span>
        )}
        {showTranslation && (
          <span className="hidden sm:inline opacity-90">
            ({config.translation})
          </span>
        )}
      </div>
    );
  }

  return (
    <div
      className={`inline-flex items-center gap-1.5 px-2 py-0.5 text-xs font-medium rounded-full border transition-colors ${config.colorClass} ${className}`}
      title={`${config.translation} - ${config.label}`}
    >
      <span className="opacity-80">{config.icon}</span>
      {showLabel && (
        <span className="bg-white dark:bg-gray-800 px-1.5 py-0.5 rounded">
          {config.label}
        </span>
      )}
      {showTranslation && (
        <span className="hidden sm:inline opacity-90">
          ({config.translation})
        </span>
      )}
    </div>
  );
}