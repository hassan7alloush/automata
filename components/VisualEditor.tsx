import React, { useState, useRef } from 'react';
import { editImage } from '../services/geminiService';
import { Image as ImageIcon, Wand2, Upload, ArrowRight, Download, Loader2 } from 'lucide-react';

const VisualEditor: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState<string>('');
  const [prompt, setPrompt] = useState('');
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        // Extract base64 data only for API, but keep full string for preview
        const base64Data = result.split(',')[1]; 
        setSelectedImage(result);
        setMimeType(file.type);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerate = async () => {
    if (!selectedImage || !prompt) return;
    
    setLoading(true);
    setResultImage(null);
    
    try {
      const base64Data = selectedImage.split(',')[1];
      const result = await editImage(base64Data, mimeType, prompt);
      setResultImage(result);
    } catch (e) {
      console.error(e);
      alert("Failed to edit image. Please try a different prompt or image.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-full flex flex-col gap-6">
      <div className="flex items-center justify-between">
         <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
            <Wand2 className="w-6 h-6 text-purple-600" />
            Visual Editor
            <span className="text-xs bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full font-medium">Flash Image 2.5</span>
         </h2>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-8 min-h-0">
        
        {/* Input Section */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex flex-col gap-4">
          <div 
            className={`flex-1 border-2 border-dashed rounded-lg flex flex-col items-center justify-center relative bg-slate-50 transition-colors ${!selectedImage ? 'hover:bg-slate-100 cursor-pointer border-slate-300' : 'border-purple-200 bg-purple-50/30'}`}
            onClick={() => !selectedImage && fileInputRef.current?.click()}
          >
            {selectedImage ? (
              <>
                <img src={selectedImage} alt="Original" className="max-h-full max-w-full object-contain p-2" />
                <button 
                  onClick={(e) => { e.stopPropagation(); setSelectedImage(null); setResultImage(null); }}
                  className="absolute top-2 right-2 bg-white/80 hover:bg-white text-slate-600 p-1 rounded-full shadow-sm"
                >
                  ✕
                </button>
              </>
            ) : (
              <div className="text-center p-6">
                <Upload className="w-10 h-10 mx-auto text-slate-400 mb-2" />
                <p className="text-slate-600 font-medium">Click to upload source image</p>
                <p className="text-slate-400 text-sm mt-1">Supports JPG, PNG</p>
              </div>
            )}
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileChange} 
              className="hidden" 
              accept="image/png, image/jpeg, image/webp"
            />
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Example: 'Add a retro filter' or 'Make it snowy'"
              className="flex-1 p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
              onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
            />
            <button
              onClick={handleGenerate}
              disabled={loading || !selectedImage || !prompt}
              className="bg-purple-600 hover:bg-purple-700 text-white px-6 rounded-lg font-medium disabled:opacity-50 flex items-center gap-2"
            >
               {loading ? <Loader2 className="animate-spin" /> : <ArrowRight />}
            </button>
          </div>
        </div>

        {/* Output Section */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex flex-col">
           <div className="flex-1 border border-slate-100 rounded-lg bg-slate-50 flex items-center justify-center overflow-hidden relative">
              {loading ? (
                <div className="text-center">
                   <Loader2 className="w-10 h-10 text-purple-500 animate-spin mx-auto mb-4" />
                   <p className="text-purple-900 font-medium">Generating new pixels...</p>
                </div>
              ) : resultImage ? (
                <>
                  <img src={resultImage} alt="Edited Result" className="max-h-full max-w-full object-contain" />
                  <a 
                    href={resultImage} 
                    download="edited-image.png"
                    className="absolute bottom-4 right-4 bg-white shadow-lg text-slate-700 px-4 py-2 rounded-full font-medium hover:text-purple-600 flex items-center gap-2"
                  >
                    <Download className="w-4 h-4" /> Download
                  </a>
                </>
              ) : (
                <div className="text-center text-slate-400">
                  <ImageIcon className="w-12 h-12 mx-auto mb-2 opacity-20" />
                  <p>Edited image will appear here</p>
                </div>
              )}
           </div>
        </div>

      </div>
    </div>
  );
};

export default VisualEditor;