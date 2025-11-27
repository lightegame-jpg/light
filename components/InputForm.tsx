import React, { useState } from 'react';
import { UserInput } from '../types';
import { Search, Users, Lightbulb, Sparkles, Youtube } from 'lucide-react';

interface InputFormProps {
  onSubmit: (data: UserInput) => void;
  isLoading: boolean;
}

export const InputForm: React.FC<InputFormProps> = ({ onSubmit, isLoading }) => {
  const [topic, setTopic] = useState('');
  const [audience, setAudience] = useState('');
  const [keyPoint, setKeyPoint] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (topic.trim()) {
      onSubmit({ topic, audience, keyPoint });
    }
  };

  return (
    <div className="bg-[#1F1F1F] rounded-2xl p-6 shadow-xl border border-[#333]">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-red-600 p-2 rounded-lg">
          <Youtube className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-white">تفاصيل الفيديو</h2>
          <p className="text-xs text-gray-400">أدخل استراتيجية المحتوى الخاص بك</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2 flex items-center gap-2">
            <Search className="w-4 h-4 text-red-500" />
            موضوع الفيديو (مطلوب)
          </label>
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="مثال: طريقة عمل الحمص الأصلي"
            className="w-full bg-[#0F0F0F] border border-[#333] rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600 transition-all"
            required
            disabled={isLoading}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2 flex items-center gap-2">
            <Users className="w-4 h-4 text-blue-500" />
            الجمهور المستهدف
          </label>
          <input
            type="text"
            value={audience}
            onChange={(e) => setAudience(e.target.value)}
            placeholder="مثال: محبي الطعام، المبتدئين في الطبخ"
            className="w-full bg-[#0F0F0F] border border-[#333] rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
            disabled={isLoading}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2 flex items-center gap-2">
            <Lightbulb className="w-4 h-4 text-yellow-500" />
            نقطة رئيسية / خطاف (اختياري)
          </label>
          <textarea
            value={keyPoint}
            onChange={(e) => setKeyPoint(e.target.value)}
            placeholder="مثال: السر هو تقشير الحمص للحصول على قوام ناعم..."
            rows={3}
            className="w-full bg-[#0F0F0F] border border-[#333] rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 transition-all resize-none"
            disabled={isLoading}
          />
        </div>

        <button
          type="submit"
          disabled={isLoading || !topic.trim()}
          className={`w-full flex items-center justify-center gap-2 py-4 rounded-xl font-bold text-lg transition-all ${
            isLoading || !topic.trim()
              ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
              : 'bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white shadow-lg shadow-red-900/30 transform hover:-translate-y-0.5'
          }`}
        >
          {isLoading ? (
            <>
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              جاري تحليل الخوارزمية...
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5" />
              توليد الاستراتيجية
            </>
          )}
        </button>
      </form>
      
      <div className="mt-4 text-center">
         <p className="text-[10px] text-gray-500 uppercase tracking-widest">
            مدعوم بواسطة Gemini 2.5 Flash
         </p>
      </div>
    </div>
  );
};