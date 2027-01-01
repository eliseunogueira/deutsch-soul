/**
 * FeedbackPanel Component
 * Displays immediate feedback for user responses
 */

import { useEffect, useState } from 'react';

interface FeedbackPanelProps {
  message: string;
  type: 'success' | 'error' | 'info' | 'warning';
  autoDismiss?: boolean;
  dismissAfter?: number;
  onDismiss?: () => void;
}

export const FeedbackPanel: React.FC<FeedbackPanelProps> = ({
  message,
  type,
  autoDismiss = true,
  dismissAfter = 3000,
  onDismiss
}) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (autoDismiss) {
      const timer = setTimeout(() => {
        setVisible(false);
        onDismiss?.();
      }, dismissAfter);

      return () => clearTimeout(timer);
    }
  }, [autoDismiss, dismissAfter, onDismiss]);

  if (!visible) return null;

  const getStyle = () => {
    switch (type) {
      case 'success':
        return 'bg-green-50 dark:bg-green-900 border-green-200 dark:border-green-800';
      case 'error':
        return 'bg-red-50 dark:bg-red-900 border-red-200 dark:border-red-800';
      case 'warning':
        return 'bg-yellow-50 dark:bg-yellow-900 border-yellow-200 dark:border-yellow-800';
      case 'info':
      default:
        return 'bg-blue-50 dark:bg-blue-900 border-blue-200 dark:border-blue-800';
    }
  };

  const getIcon = () => {
    switch (type) {
      case 'success':
        return '✅';
      case 'error':
        return '❌';
      case 'warning':
        return '⚠️';
      case 'info':
      default:
        return 'ℹ️';
    }
  };

  const getTextColor = () => {
    switch (type) {
      case 'success':
        return 'text-green-800 dark:text-green-200';
      case 'error':
        return 'text-red-800 dark:text-red-200';
      case 'warning':
        return 'text-yellow-800 dark:text-yellow-200';
      case 'info':
      default:
        return 'text-blue-800 dark:text-blue-200';
    }
  };

  return (
    <div className={`border rounded-lg p-4 mb-4 ${getStyle()}`}>
      <div className="flex items-start gap-3">
        <span className="text-2xl">{getIcon()}</span>
        <div className="flex-1">
          <p className={`font-medium ${getTextColor()}`}>{message}</p>
        </div>
        {autoDismiss && (
          <button
            onClick={() => {
              setVisible(false);
              onDismiss?.();
            }}
            className="text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-colors"
          >
            ✕
          </button>
        )}
      </div>
    </div>
  );
};