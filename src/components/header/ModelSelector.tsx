import React, { useState, useRef, useEffect } from 'react';
import { useChatContext } from '../../context/ChatContext';
import { AI_MODELS } from '../../constants/models';
import styles from './ModelSelector.module.css';

const ModelSelector: React.FC = () => {
  const { selectedModelId, setSelectedModelId } = useChatContext();
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentModel = AI_MODELS.find((m) => m.id === selectedModelId)!;

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    if (open) document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open]);

  const handleSelect = (id: string) => {
    setSelectedModelId(id);
    setOpen(false);
  };

  return (
    <div className={styles.wrapper} ref={dropdownRef}>
      <button
        className={`${styles.trigger} ${open ? styles.triggerOpen : ''}`}
        onClick={() => setOpen((v) => !v)}
        id="model-selector-btn"
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <img src={currentModel.icon} alt="" className={styles.modelIcon} />
        <span className={styles.modelName}>{currentModel.name}</span>
        <svg
          className={`${styles.chevron} ${open ? styles.chevronUp : ''}`}
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
        >
          <polyline points="6 9 12 15 18 9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open && (
        <div className={styles.dropdown} role="listbox" aria-label="Select AI Engine">
          <p className={styles.dropdownLabel}>Select AI Engine</p>
          {AI_MODELS.map((model) => (
            <button
              key={model.id}
              className={`${styles.option} ${model.id === selectedModelId ? styles.optionActive : ''}`}
              onClick={() => handleSelect(model.id)}
              role="option"
              aria-selected={model.id === selectedModelId}
              id={`model-option-${model.id}`}
            >
              <img src={model.icon} alt="" className={styles.optionIcon} />
              <div className={styles.optionInfo}>
                <span className={styles.optionName}>{model.name}</span>
                <span className={styles.optionDesc}>{model.description}</span>
              </div>
              {model.id === selectedModelId && (
                <div className={styles.activeDot} />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ModelSelector;
