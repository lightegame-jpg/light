import React, { useMemo } from 'react';
import { ParsedSection } from '../types';
import { ResultCard } from './ResultCard';

interface OutputDisplayProps {
  rawText: string;
}

export const OutputDisplay: React.FC<OutputDisplayProps> = ({ rawText }) => {
  const sections = useMemo(() => {
    // Regex to split by "## " headers
    const parts = rawText.split(/^##\s+/gm);
    
    // Remove the first empty part if it exists (before the first header)
    if (parts[0].trim() === '') {
      parts.shift();
    }

    return parts.map(part => {
      const newlineIndex = part.indexOf('\n');
      if (newlineIndex === -1) return null;

      const title = part.substring(0, newlineIndex).trim();
      const content = part.substring(newlineIndex).trim();

      return { title, content } as ParsedSection;
    }).filter(Boolean) as ParsedSection[];
  }, [rawText]);

  if (!rawText) return null;

  return (
    <div className="space-y-6 pb-20">
      {sections.map((section, index) => (
        <ResultCard
          key={index}
          title={section.title}
          content={section.content}
          delay={index * 150}
        />
      ))}
    </div>
  );
};
