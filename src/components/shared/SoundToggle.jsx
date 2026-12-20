import { useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { soundManager } from '../../audio/soundManager';

export function SoundToggle({ variant = 'dark', className = '' }) {
  const [enabled, setEnabled] = useState(() => soundManager.isEnabled());

  useEffect(() => {
    return soundManager.subscribe(setEnabled);
  }, []);

  const handleToggle = () => {
    soundManager.toggle();
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-pressed={enabled}
      aria-label={enabled ? 'Mute sound and haptics' : 'Enable sound and haptics'}
      className={`sound-toggle sound-toggle--${variant} ${className}`}
    >
      {enabled ? <Volume2 size={15} aria-hidden="true" /> : <VolumeX size={15} aria-hidden="true" />}
      <span>{enabled ? 'Sound On' : 'Sound Off'}</span>
    </button>
  );
}
