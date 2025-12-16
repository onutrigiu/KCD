import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { FileText, Table, AlertCircle, Building, Sparkles } from 'lucide-react';

import { ReceiptData, ProcessingState } from './types';
import { processReceiptImage } from './services/geminiService';
import FileUpload from './components/FileUpload';
import ReceiptTable from './components/ReceiptTable';
import ReceiptText from './components/ReceiptText';

const App: React.FC = () => {
  const [state, setState] = useState<ProcessingState>({
    isLoading: false,
    error: null,
    data: null
  });

  const [activeTab, setActiveTab] = useState<'table' | 'text'>('table');

  const handleFileSelect = async (file: File) => {
    setState({ isLoading: true, error: null, data: null });
    
    try {
      const data = await processReceiptImage(file);
      setState({ isLoading: false, error: null, data });
    } catch (err: any) {
      setState({ 
        isLoading: false, 
        error: err.message || "Ocorreu um erro desconhecido.", 
        data: null 
      });
    }
  };

  return (
    <div className="min-h-screen pb-20 relative overflow-hidden">
      {/* Abstract Background Blobs */}
      <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-blue-50/80 to-transparent -z-10"></div>
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-indigo-100/50 rounded-full blur-3xl -z-10"></div>
      <div className="absolute top-24 -left-24 w-72 h-72 bg-blue-100/50 rounded-full blur-3xl -z-10"></div>

      {/* Elegant Header */}
      <header className="pt-8 pb-6 px-6">
        <div className="max-w-6xl mx-auto flex flex-col items-center">
          <div className="mb-2 flex items-center justify-center w-12 h-12 bg-slate-900 text-white rounded-xl shadow-lg shadow-slate-900/20">
             <Building className="w-6 h-6" />
          </div>
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-slate-900 tracking-tight text-center mb-1">
            Kertcher <span className="text-slate-400 font-light">&</span> Corso <span className="text-slate-400 font-light">&</span> De Angelis
          </h1>
          <div className="flex items-center gap-2 text-slate-500 font-medium tracking-widest text-xs uppercase mt-2 border-t border-slate-200 pt-3 px-8">
            <span>Gestão</span>
            <span className="w-1 h-1 rounded-full bg-slate-300"></span>
            <span>Confusões Imobiliárias</span>
            <span className="w-1 h-1 rounded-full bg-slate-300"></span>
            <span>Tretas</span>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-8">
        
        {/* Intro / Upload Section */}
        <div className="flex flex-col items-center mb-12">
          {!state.data && !state.isLoading && (
            <div className="text-center mb-10 max-w-xl animate-fade-in-up">
              <h2 className="text-2xl font-medium text-slate-700 mb-3">
                Digitalize suas despesas
              </h2>
              <p className="text-slate-500 leading-relaxed">
                Utilize nossa inteligência artificial para extrair, calcular e categorizar automaticamente suas notas fiscais. Simples, rápido e elegante.
              </p>
            </div>
          )}

          <FileUpload onFileSelect={handleFileSelect} isLoading={state.isLoading} />
        </div>

        {/* Error Message */}
        {state.error && (
          <div className="max-w-lg mx-auto mb-10 p-4 bg-red-50 border border-red-100 text-red-700 rounded-xl flex items-center gap-3 text-sm shadow-sm">
            <AlertCircle className="w-5 h-5 flex-shrink-0 text-red-500" />
            <p>{state.error}</p>
          </div>
        )}

        {/* Results Section */}
        {state.data && (
          <div className="animate-fade-in-up">
            {/* Elegant Tabs */}
            <div className="flex justify-center mb-8">
              <div className="bg-white/70 backdrop-blur-md p-1.5 rounded-2xl shadow-sm border border-slate-200/60 inline-flex relative z-10">
                <button
                  onClick={() => setActiveTab('table')}
                  className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
                    activeTab === 'table' 
                      ? 'bg-slate-800 text-white shadow-lg shadow-slate-900/10 scale-100' 
                      : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
                  }`}
                >
                  <Table className="w-4 h-4" />
                  Detalhamento
                </button>
                <button
                  onClick={() => setActiveTab('text')}
                  className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
                    activeTab === 'text' 
                      ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-900/10 scale-100' 
                      : 'text-slate-500 hover:text-emerald-700 hover:bg-emerald-50'
                  }`}
                >
                  <FileText className="w-4 h-4" />
                  Resumo Bloco de Notas
                </button>
              </div>
            </div>

            {/* Content Area */}
            <div className="transition-all duration-500 ease-in-out">
              {activeTab === 'table' ? (
                <ReceiptTable data={state.data} />
              ) : (
                <ReceiptText data={state.data} />
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

export default App;