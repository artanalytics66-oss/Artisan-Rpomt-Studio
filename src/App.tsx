import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Copy, Check, Palette, Send, Loader2, Info } from 'lucide-react';
import { generateMidjourneyPrompt } from './services/geminiService';

export default function App() {
  const [description, setDescription] = useState('');
  const [prompt, setPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    if (!description.trim()) return;
    
    setIsLoading(true);
    setError('');
    try {
      const result = await generateMidjourneyPrompt(description);
      setPrompt(result);
    } catch (err) {
      setError('Произошла ошибка при генерации. Пожалуйста, попробуйте еще раз.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen flex flex-col items-center py-12 px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <motion.header 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12 max-w-2xl"
      >
        <div className="inline-flex items-center justify-center p-3 bg-art-accent/10 rounded-full mb-4 text-art-accent">
          <Palette size={32} />
        </div>
        <h1 className="serif text-5xl md:text-6xl font-medium mb-4 tracking-tight">
          Artisan Prompt Studio
        </h1>
        <p className="text-art-ink/60 text-lg serif italic">
          Превратите ваши идеи в профессиональные промты для масляной живописи в Midjourney
        </p>
      </motion.header>

      <main className="w-full max-w-3xl space-y-8">
        {/* Input Section */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-[32px] p-8 shadow-xl shadow-black/5 border border-black/5"
        >
          <label className="block text-sm font-medium text-art-ink/40 uppercase tracking-widest mb-4 flex items-center gap-2">
            <Info size={14} />
            Описание картины (на русском)
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Например: Одинокий маяк на скале во время шторма, бушующее море, темные тучи, пробивающийся свет луны..."
            className="w-full h-40 p-4 bg-art-bg/50 rounded-2xl border-none focus:ring-2 focus:ring-art-accent/20 resize-none text-lg serif placeholder:text-art-ink/20 transition-all"
          />
          
          <div className="mt-6 flex justify-end">
            <button
              onClick={handleGenerate}
              disabled={isLoading || !description.trim()}
              className={`
                flex items-center gap-2 px-8 py-4 rounded-full font-medium transition-all
                ${isLoading || !description.trim() 
                  ? 'bg-art-accent/20 text-art-ink/30 cursor-not-allowed' 
                  : 'bg-art-accent text-white hover:bg-art-accent/90 hover:scale-105 active:scale-95 shadow-lg shadow-art-accent/20'}
              `}
            >
              {isLoading ? (
                <>
                  <Loader2 className="animate-spin" size={20} />
                  Создаем шедевр...
                </>
              ) : (
                <>
                  <Send size={20} />
                  Сгенерировать промт
                </>
              )}
            </button>
          </div>
        </motion.div>

        {/* Error Message */}
        <AnimatePresence>
          {error && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="p-4 bg-red-50 text-red-600 rounded-2xl text-center text-sm border border-red-100"
            >
              {error}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Output Section */}
        <AnimatePresence>
          {prompt && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-art-accent text-white rounded-[32px] p-8 shadow-2xl shadow-art-accent/30 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
                <Sparkles size={120} />
              </div>

              <div className="relative z-10">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="serif text-2xl font-medium italic">Готовый промт для Midjourney</h2>
                  <button
                    onClick={handleCopy}
                    className="p-3 bg-white/10 hover:bg-white/20 rounded-full transition-colors flex items-center gap-2 text-sm"
                  >
                    {copied ? <Check size={18} /> : <Copy size={18} />}
                    {copied ? 'Скопировано' : 'Копировать'}
                  </button>
                </div>
                
                <div className="bg-black/10 p-6 rounded-2xl border border-white/10 font-mono text-sm leading-relaxed break-words">
                  {prompt}
                </div>

                <div className="mt-6 flex items-center gap-2 text-white/60 text-xs uppercase tracking-widest">
                  <Sparkles size={12} />
                  Скопируйте и вставьте в Midjourney
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="mt-auto pt-12 text-art-ink/30 text-sm serif italic">
        Создано для художников и мечтателей
      </footer>
    </div>
  );
}
