import React from 'react';
import { Copy, Check } from 'lucide-react';

interface ResultCardProps {
  title: string;
  content: string;
  delay: number;
}

export const ResultCard: React.FC<ResultCardProps> = ({ title, content, delay }) => {
  const [copied, setCopied] = React.useState(false);

  // Clean the content of asterisks used for bolding in markdown if needed, 
  // but keeping basic markdown formatting is usually better for readability.
  // We will preserve markdown but maybe style specific elements if we had a full renderer.
  // For now, simple text preservation with whitespace handling.
  
  const handleCopy = () => {
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Detect content type for specific styling
  const isTags = title.includes('العلامات') || title.includes('Tags');
  const isHashtags = title.includes('الهاشتاجات') || title.includes('Hashtags');

  return (
    <div 
      className="bg-[#1F1F1F] rounded-xl border border-[#333] overflow-hidden animate-fade-in-up transition-all hover:border-gray-600"
      style={{ animationDelay: `${delay}ms`, animationFillMode: 'backwards' }}
    >
      <div className="bg-[#252525] px-4 py-3 flex justify-between items-center border-b border-[#333]">
        <h3 className="font-arabic font-bold text-lg text-white flex items-center gap-2">
          {title}
        </h3>
        <button
          onClick={handleCopy}
          className="text-gray-400 hover:text-white transition-colors p-1 rounded hover:bg-[#333]"
          title="نسخ المحتوى"
        >
          {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
        </button>
      </div>
      
      <div className="p-5 font-arabic text-right dir-rtl">
        {isTags ? (
            <div className="flex flex-wrap gap-2 justify-start">
                {content.split(',').map((tag, idx) => (
                    <span key={idx} className="bg-[#111] border border-[#333] text-gray-300 px-2 py-1 rounded-md text-sm">
                        {tag.trim()}
                    </span>
                ))}
            </div>
        ) : isHashtags ? (
             <div className="text-blue-400 font-medium space-x-2 space-x-reverse">
                {content}
             </div>
        ) : (
            <div className="text-gray-200 whitespace-pre-wrap leading-relaxed text-base">
                {content}
            </div>
        )}
      </div>
    </div>
  );
};