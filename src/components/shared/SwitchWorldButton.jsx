import { Layers } from 'lucide-react';
import { soundManager } from '../../audio/soundManager';

export function SwitchWorldButton({ onClick, variant = 'classical', className = '' }) {
  const handleClick = () => {
    soundManager.playNav();
    onClick?.();
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`switch-world-btn switch-world-btn--${variant} ${className}`}
      aria-label="Switch World — return to world selection screen"
    >
      <Layers size={14} aria-hidden="true" />
      <span>Switch World</span>
    </button>
  );
}
