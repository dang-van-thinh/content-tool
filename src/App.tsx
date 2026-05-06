/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef } from 'react';
import { GoogleGenAI } from "@google/genai";
import { motion, AnimatePresence } from "motion/react";
import { 
  HeartPulse, 
  Send, 
  Copy, 
  Check, 
  Sparkles, 
  Stethoscope, 
  AlertCircle, 
  Package,
  MessageSquare,
  ChevronRight,
  UserRound,
  Smartphone,
  Youtube,
  Layers,
  Zap
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { cn } from './lib/utils';

// Types
type Platform = 'TikTok' | 'YouTube' | 'Reels';
type Tone = 'Năng động' | 'Hài hước' | 'Chuyên nghiệp' | 'Kể chuyện' | 'Gây sốc';

interface ScriptParams {
  painPoint: string;
  product: string;
  platform: Platform;
  tone: Tone;
}

export default function App() {
  const [params, setParams] = useState<ScriptParams>({
    painPoint: '',
    product: '',
    platform: 'TikTok',
    tone: 'Chuyên nghiệp'
  });
  
  const [isGenerating, setIsGenerating] = useState(false);
  const [scriptData, setScriptData] = useState<{ content: string; bonus: string } | null>(null);
  const [copiedScript, setCopiedScript] = useState(false);
  const [copiedBonus, setCopiedBonus] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);

  const handleGenerate = async () => {
    if (!params.painPoint.trim() || !params.product.trim()) return;

    setIsGenerating(true);
    setScriptData(null);

    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    
    const prompt = `
VAI TRÒ: Một chuyên gia dinh dưỡng nữ 40 tuổi, dạn dày kinh nghiệm. Phong thái Pixar 3D, mặc áo blouse trắng, uy tín và ấm áp.

NHIỆM VỤ: Viết kịch bản video dọc (${params.platform}), thời lượng 45-60 giây, phong cách ${params.tone}.

DỮ LIỆU ĐẦU VÀO:
• Nỗi đau: ${params.painPoint}
• Giải pháp: ${params.product}

YÊU CẦU ĐỊNH DẠNG (TRẢ VỀ JSON):
Bạn phải trả về một đoạn văn bản JSON với cấu trúc sau:
{
  "content": "Lời thoại nhân vật ở đây. Xuống dòng tự nhiên. Tuyệt đối không chứa timeline, không chứa tên các phần như Hook hay CTA. Chỉ có văn bản để đọc.",
  "bonus": "Phần đề xuất Hashtag, Caption, và Thumbnail ở đây bằng Markdown."
}

Nội dung lời thoại phải đi qua đủ 5 bước: Hook thu hút, Đồng cảm, Giải thích chuyên môn, Lồng ghép sản phẩm, và CTA.
`;

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
      });

      const text = response.text;
      // Sanitize JSON response if needed (sometimes AI wraps in ```json)
      const jsonString = text.replace(/```json|```/g, "").trim();
      const parsedData = JSON.parse(jsonString);
      
      setScriptData(parsedData);
      if (resultRef.current) {
        resultRef.current.scrollIntoView({ behavior: 'smooth' });
      }
    } catch (error) {
      console.error("Lỗi khi tạo kịch bản:", error);
      alert("Đã có lỗi xảy ra hoặc dữ liệu trả về không đúng định dạng. Vui lòng thử lại.");
    } finally {
      setIsGenerating(false);
    }
  };

  const copyScript = () => {
    if (scriptData?.content) {
      navigator.clipboard.writeText(scriptData.content);
      setCopiedScript(true);
      setTimeout(() => setCopiedScript(false), 2000);
    }
  };

  const copyBonus = () => {
    if (scriptData?.bonus) {
      navigator.clipboard.writeText(scriptData.bonus);
      setCopiedBonus(true);
      setTimeout(() => setCopiedBonus(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-[#0F172A] text-slate-100 font-sans selection:bg-emerald-500/30">
      {/* Background Decor */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-600/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600/10 blur-[120px] rounded-full" />
      </div>

      <header className="relative z-10 border-b border-white/5 bg-slate-900/50 backdrop-blur-md px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 group cursor-pointer" id="logo-branding">
            <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-2 rounded-lg shadow-lg shadow-emerald-500/20 group-hover:scale-110 transition-transform">
              <HeartPulse className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">
              NutriScript <span className="text-emerald-400">Expert</span>
            </h1>
          </div>
          <div className="hidden md:flex items-center gap-4 text-xs font-medium uppercase tracking-widest text-slate-400">
            <span className="flex items-center gap-1.5"><Smartphone className="w-3 h-3 text-emerald-400" /> Multi-Platform</span>
            <span className="w-1 h-1 bg-white/20 rounded-full" />
            <span>Bonus Suggestions Included</span>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto px-6 py-12 grid lg:grid-cols-5 gap-12">
        {/* Left: Input Controls */}
        <section className="lg:col-span-2 space-y-8" id="input-section">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-bold uppercase tracking-widest">
              <Stethoscope className="w-3 h-3" /> Nutritionist Persona Active
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-white leading-tight">
              Tối ưu kịch bản <br />
              <span className="text-emerald-400 italic font-serif">đa nền tảng.</span>
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              Nhập nỗi đau và giải pháp để Chuyên gia Dinh dưỡng của chúng tôi soạn lời thoại cho bạn.
            </p>
          </div>

          <div className="space-y-6">
            <div className="space-y-3" id="pain-point-container">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                <AlertCircle className="w-3 h-3 text-red-400" /> Nỗi đau khách hàng
              </label>
              <textarea
                value={params.painPoint}
                onChange={(e) => setParams({ ...params, painPoint: e.target.value })}
                placeholder="Ví dụ: Mất ngủ kinh niên, béo phì sau sinh..."
                className="w-full h-24 bg-white/5 border border-white/10 rounded-xl p-4 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all placeholder:text-white/20 resize-none"
              />
            </div>

            <div className="space-y-3" id="product-container">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                <Package className="w-3 h-3 text-blue-400" /> Sản phẩm giải pháp
              </label>
              <input
                type="text"
                value={params.product}
                onChange={(e) => setParams({ ...params, product: e.target.value })}
                placeholder="Ví dụ: Sữa hạt dinh dưỡng..."
                className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all placeholder:text-white/20"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-3" id="platform-container">
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <Smartphone className="w-3 h-3" /> Nền tảng
                </label>
                <div className="flex flex-col gap-2">
                  {(['TikTok', 'YouTube', 'Reels'] as Platform[]).map((p) => (
                    <button
                      key={p}
                      onClick={() => setParams({ ...params, platform: p })}
                      className={cn(
                        "flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-bold transition-all",
                        params.platform === p 
                          ? "bg-white text-black" 
                          : "bg-white/5 text-slate-400 hover:bg-white/10"
                      )}
                    >
                      {p === 'YouTube' ? <Youtube className="w-3 h-3" /> : (p === 'TikTok' ? <Smartphone className="w-3 h-3" /> : <Layers className="w-3 h-3" />)}
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3" id="tone-container">
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <Zap className="w-3 h-3" /> Phong cách
                </label>
                <select 
                  value={params.tone}
                  onChange={(e) => setParams({ ...params, tone: e.target.value as Tone })}
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-2 text-xs font-bold focus:outline-none appearance-none cursor-pointer hover:bg-white/10"
                >
                  {['Năng động', 'Hài hước', 'Chuyên nghiệp', 'Kể chuyện', 'Gây sốc'].map(t => (
                    <option key={t} value={t} className="bg-[#1A1A1C]">{t}</option>
                  ))}
                </select>
              </div>
            </div>

            <button
              onClick={handleGenerate}
              disabled={isGenerating || !params.painPoint.trim() || !params.product.trim()}
              className={cn(
                "w-full py-4 rounded-xl flex items-center justify-center gap-3 font-bold text-lg transition-all shadow-xl shadow-emerald-500/10",
                isGenerating || !params.painPoint.trim() || !params.product.trim()
                  ? "bg-white/10 text-white/20 cursor-not-allowed"
                  : "bg-gradient-to-r from-emerald-500 to-teal-600 text-white hover:scale-[1.02] active:scale-[0.98]"
              )}
            >
              {isGenerating ? (
                <>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                    className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                  />
                  <span>Chuyên gia đang viết...</span>
                </>
              ) : (
                <>
                  <span>Tạo kịch bản & Bonus</span>
                  <Send className="w-5 h-5" />
                </>
              )}
            </button>
          </div>
        </section>

        {/* Right: Output Area */}
        <section className="lg:col-span-3 min-h-[600px] flex flex-col gap-6" ref={resultRef} id="output-section">
          <AnimatePresence mode="wait">
            {!scriptData && !isGenerating ? (
              <div className="flex-1 relative bg-white/[0.02] border border-white/5 rounded-3xl p-8 flex flex-col items-center justify-center text-center space-y-4 backdrop-blur-3xl shadow-inner">
                <div className="w-20 h-20 bg-emerald-500/5 rounded-full flex items-center justify-center border border-emerald-500/10">
                  <MessageSquare className="w-8 h-8 text-emerald-500/30" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-lg font-medium text-white/50">Chưa có kịch bản</h3>
                  <p className="text-sm text-white/20 max-w-xs">Hoàn thiện thông tin bên trái để nhận kịch bản lời thoại và gợi ý sản xuất.</p>
                </div>
              </div>
            ) : isGenerating ? (
              <div className="flex-1 relative bg-white/[0.02] border border-white/5 rounded-3xl flex flex-col items-center justify-center space-y-6 backdrop-blur-3xl shadow-inner">
                <div className="relative">
                  <div className="absolute inset-0 bg-emerald-500/20 blur-2xl rounded-full" />
                  <motion.div
                    animate={{ 
                      scale: [1, 1.2, 1],
                      rotate: [0, 15, -15, 0]
                    }}
                    transition={{ 
                      duration: 2, 
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    className="relative z-10 w-12 h-12 bg-emerald-500 rounded-xl shadow-lg shadow-emerald-500/50 flex items-center justify-center"
                  >
                    <Sparkles className="w-6 h-6 text-white" />
                  </motion.div>
                </div>
                <div className="text-center space-y-2">
                  <h3 className="text-xl font-bold text-white tracking-tight">Đang soạn thảo</h3>
                  <p className="text-sm text-slate-400 italic">"Ghi lại những lời tâm huyết cho sức khỏe cộng đồng..."</p>
                </div>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col gap-6"
              >
                {/* Script Content Card */}
                <div className="bg-white/[0.02] border border-white/5 rounded-3xl overflow-hidden backdrop-blur-3xl shadow-inner flex flex-col">
                  <div className="p-4 border-b border-white/5 flex items-center justify-between bg-slate-900/40 backdrop-blur-md">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-emerald-500/10 rounded-lg flex items-center justify-center">
                        <Check className="w-4 h-4 text-emerald-400" />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-slate-300">Lời thoại đọc video</span>
                    </div>
                    <button
                      onClick={copyScript}
                      className={cn(
                        "flex items-center gap-2 px-4 py-2 rounded-lg text-[10px] font-bold transition-all",
                        copiedScript 
                          ? "bg-green-500/10 text-green-500" 
                          : "bg-white/5 text-slate-300 hover:bg-white/10"
                      )}
                    >
                      {copiedScript ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                      {copiedScript ? "Đã sao chép!" : "Copy lời thoại"}
                    </button>
                  </div>
                  <div className="p-8">
                    <div className="whitespace-pre-line text-lg leading-relaxed text-slate-100 font-serif font-medium">
                      {scriptData?.content}
                    </div>
                  </div>
                </div>

                {/* Bonus Card */}
                <div className="bg-white/[0.02] border border-white/5 rounded-3xl overflow-hidden backdrop-blur-3xl shadow-inner flex flex-col">
                  <div className="p-4 border-b border-white/5 flex items-center justify-between bg-slate-900/40 backdrop-blur-md">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-blue-500/10 rounded-lg flex items-center justify-center">
                        <Sparkles className="w-4 h-4 text-blue-400" />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-slate-300">Kế hoạch sản xuất (Bonus)</span>
                    </div>
                    <button
                      onClick={copyBonus}
                      className={cn(
                        "flex items-center gap-2 px-4 py-2 rounded-lg text-[10px] font-bold transition-all",
                        copiedBonus 
                          ? "bg-blue-500/10 text-blue-400" 
                          : "bg-white/5 text-slate-300 hover:bg-white/10"
                      )}
                    >
                      {copiedBonus ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                      {copiedBonus ? "Đã sao chép!" : "Copy Bonus"}
                    </button>
                  </div>
                  <div className="p-8">
                    <div className="prose prose-invert prose-emerald prose-sm max-w-none">
                      <ReactMarkdown
                        components={{
                          h2: ({node, ...props}) => <h2 className="text-emerald-400 border-b border-emerald-500/20 pb-2 mt-8 mb-4 uppercase tracking-wider text-xs font-black" {...props} />,
                          ul: ({node, ...props}) => <ul className="bg-emerald-500/5 border border-emerald-500/10 rounded-xl p-4 space-y-1 list-none" {...props} />,
                          li: ({node, ...props}) => <li className="text-slate-300 before:content-['•'] before:text-emerald-500 before:mr-2" {...props} />,
                        }}
                      >
                        {scriptData?.bonus}
                      </ReactMarkdown>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>
      </main>

      <footer className="max-w-7xl mx-auto px-6 py-12 border-t border-white/5 flex flex-col md:row items-center justify-between gap-6 text-slate-500 text-[9px] font-bold uppercase tracking-[0.3em]">
        <div className="flex items-center gap-2">
          <HeartPulse className="w-4 h-4 text-emerald-500/50" />
          <span>NutriScript Expert © 2026</span>
        </div>
        <div className="flex items-center gap-8">
          <span className="text-emerald-500/40 italic">Chuyên gia ảo - Giá trị thật</span>
        </div>
      </footer>
    </div>
  );
}
