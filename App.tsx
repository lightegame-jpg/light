import React, { useState } from 'react';
import { InputForm } from './components/InputForm';
import { OutputDisplay } from './components/OutputDisplay';
import { generateSEOStrategy } from './services/geminiService';
import { UserInput, AppState } from './types';
import { BarChart, Video, Zap } from 'lucide-react';

function App() {
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const [result, setResult] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (input: UserInput) => {
    setAppState(AppState.LOADING);
    setError(null);
    setResult('');
    
    try {
      const response = await generateSEOStrategy(input);
      setResult(response);
      setAppState(AppState.SUCCESS);
    } catch (err: any) {
      console.error(err);
      setError("فشل في توليد الاستراتيجية. يرجى التحقق من مفتاح API والمحاولة مرة أخرى.");
      setAppState(AppState.ERROR);
    }
  };

  return (
    <div className="min-h-screen font-sans text-gray-100 selection:bg-red-900 selection:text-white">
        {/* Header */}
        <header className="fixed top-0 left-0 right-0 bg-[#0F0F0F]/90 backdrop-blur-md border-b border-[#333] z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-red-600 rounded flex items-center justify-center">
                        <Video className="w-5 h-5 text-white" />
                    </div>
                    <span className="font-bold text-xl tracking-tight">TubeRank<span className="text-red-500">AI</span></span>
                </div>
                <div className="flex items-center gap-4 text-sm font-medium text-gray-400">
                    <a href="#" className="hover:text-white transition-colors">التوثيق</a>
                    <span className="w-px h-4 bg-gray-700"></span>
                    <div className="flex items-center gap-1 text-green-500">
                        <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                        متصل
                    </div>
                </div>
            </div>
        </header>

        {/* Main Content */}
        <main className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                
                {/* Right Column (Input in RTL) */}
                <div className="lg:col-span-4 lg:sticky lg:top-24 h-fit space-y-6">
                    <InputForm onSubmit={handleGenerate} isLoading={appState === AppState.LOADING} />
                    
                    {/* Features List */}
                    <div className="hidden lg:block bg-[#1F1F1F] rounded-2xl p-6 border border-[#333]">
                        <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">لماذا تستخدم TubeRank؟</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <div className="bg-red-500/10 p-1.5 rounded text-red-500">
                                    <BarChart className="w-4 h-4" />
                                </div>
                                <div>
                                    <p className="text-sm font-semibold text-gray-200">سيو مبني على البيانات</p>
                                    <p className="text-xs text-gray-500">بناءً على أحدث إشارات الخوارزمية</p>
                                </div>
                            </li>
                            <li className="flex items-start gap-3">
                                <div className="bg-yellow-500/10 p-1.5 rounded text-yellow-500">
                                    <Zap className="w-4 h-4" />
                                </div>
                                <div>
                                    <p className="text-sm font-semibold text-gray-200">عناوين عالية النقر</p>
                                    <p className="text-xs text-gray-500">خطافات نفسية وفجوات الفضول</p>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Left Column (Output in RTL) */}
                <div className="lg:col-span-8">
                    {appState === AppState.ERROR && (
                        <div className="bg-red-900/20 border border-red-900/50 text-red-200 p-4 rounded-xl mb-6">
                            {error}
                        </div>
                    )}

                    {appState === AppState.IDLE && (
                        <div className="h-full flex flex-col items-center justify-center text-center p-12 bg-[#1F1F1F] rounded-2xl border border-[#333] border-dashed">
                            <div className="w-20 h-20 bg-[#252525] rounded-full flex items-center justify-center mb-6">
                                <Video className="w-10 h-10 text-gray-600" />
                            </div>
                            <h2 className="text-2xl font-bold text-gray-200 mb-2">جاهز لتصدر النتائج؟</h2>
                            <p className="text-gray-500 max-w-md">أدخل موضوع الفيديو على اليمين لتوليد حزمة بيانات وصفية كاملة محسنة لخوارزمية يوتيوب الحالية.</p>
                        </div>
                    )}

                    {(appState === AppState.SUCCESS || appState === AppState.LOADING) && (
                        <div className="space-y-4">
                             {appState === AppState.LOADING && (
                                <div className="space-y-4 animate-pulse">
                                    {[1,2,3].map(i => (
                                        <div key={i} className="h-32 bg-[#1F1F1F] rounded-xl border border-[#333]"></div>
                                    ))}
                                </div>
                             )}
                            <OutputDisplay rawText={result} />
                        </div>
                    )}
                </div>
            </div>
        </main>
        
        <style>{`
            @keyframes fadeInUp {
                from { opacity: 0; transform: translateY(10px); }
                to { opacity: 1; transform: translateY(0); }
            }
            .animate-fade-in-up {
                animation: fadeInUp 0.5s ease-out forwards;
            }
        `}</style>
    </div>
  );
}

export default App;