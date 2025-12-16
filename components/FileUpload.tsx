import React, { useRef } from 'react';
import { Camera, Upload, ScanLine } from 'lucide-react';

interface FileUploadProps {
  onFileSelect: (file: File) => void;
  isLoading: boolean;
}

const FileUpload: React.FC<FileUploadProps> = ({ onFileSelect, isLoading }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onFileSelect(e.target.files[0]);
    }
  };

  const triggerUpload = () => {
    if (!isLoading) {
      fileInputRef.current?.click();
    }
  };

  return (
    <div className="w-full max-w-lg mx-auto relative group">
      <input
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
        ref={fileInputRef}
        capture="environment"
      />
      
      {/* Glow Effect */}
      <div className={`absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200 ${isLoading ? 'hidden' : 'block'}`}></div>

      <button
        onClick={triggerUpload}
        disabled={isLoading}
        className={`relative w-full flex flex-col items-center justify-center p-10 rounded-2xl border transition-all duration-300 ${
          isLoading 
            ? 'bg-white border-slate-100 cursor-not-allowed' 
            : 'bg-white border-slate-100 hover:border-blue-100 hover:bg-slate-50/50 cursor-pointer'
        }`}
      >
        {isLoading ? (
          <div className="flex flex-col items-center gap-4">
             <div className="relative">
                <div className="w-16 h-16 border-4 border-slate-100 border-t-blue-600 rounded-full animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                    <ScanLine className="w-6 h-6 text-blue-600/50" />
                </div>
             </div>
             <div className="text-center">
                <h3 className="text-lg font-bold text-slate-800">Analisando imagem...</h3>
                <p className="text-sm text-slate-500">Nossa IA está lendo os detalhes</p>
             </div>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-4">
            <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-2 group-hover:scale-110 transition-transform duration-300 shadow-sm">
              <Camera className="w-8 h-8" />
            </div>
            
            <div className="text-center">
              <h3 className="text-xl font-bold text-slate-900 mb-1 font-serif">
                Adicionar Nota ou Cupom
              </h3>
              <p className="text-slate-500 text-sm max-w-[240px] mx-auto">
                Tire uma foto ou selecione da galeria para começar o processamento
              </p>
            </div>
            
            <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1.5 rounded-full">
              <Upload className="w-3 h-3" />
              UPLOAD SEGURO
            </div>
          </div>
        )}
      </button>
    </div>
  );
};

export default FileUpload;