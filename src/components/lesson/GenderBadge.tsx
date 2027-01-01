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
}

const genderConfig: Record<GermanGender, { label: string; translation: string; colorClass: string; icon: string }> = {
  masculine: {
    label: 'der',
    translation: 'masculino',
    colorClass: 'gender-masculine',
    icon: '♂',
  },
  feminine: {
    label: 'die',
    translation: 'feminino',
    colorClass: 'gender-feminine',
    icon: '♀',
  },
  neuter: {
    label: 'das',
    translation: 'neutro',
    colorClass: 'gender-neuter',
    icon: '⚪',
  },
  plural: {
    label: 'die',
    translation: 'plural',
    colorClass: 'gender-plural',
    icon: '🧩',
  },
};

export function GenderBadge({
  gender,
  className = '',
  showLabel = true,
  showTranslation = true,
}: GenderBadgeProps) {
  // Don't render anything if no gender is provided
  if (!gender) return null;

  const config = genderConfig[gender];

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