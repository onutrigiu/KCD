import React, { useMemo, useState } from 'react';
import { ReceiptData, Category } from '../types';
import { Copy, Check, ClipboardList, Sparkles } from 'lucide-react';

interface ReceiptTextProps {
  data: ReceiptData;
}

const ReceiptText: React.FC<ReceiptTextProps> = ({ data }) => {
  const [copied, setCopied] = useState(false);

  const generatedSummary = useMemo(() => {
    const totalsByCategory: Partial<Record<Category | string, number>> = {};

    data.items.forEach(item => {
      const cat = item.category || 'OUTROS';
      totalsByCategory[cat] = (totalsByCategory[cat] || 0) + item.totalPrice;
    });

    let summaryLines = [`RESUMO - ${data.storeName.toUpperCase()}`, ''];

    Object.entries(totalsByCategory).forEach(([category, total]) => {
      summaryLines.push(`${category.toUpperCase()} - R$ ${total.toFixed(2).replace('.', ',')}`);
    });

    summaryLines.push('');
    summaryLines.push(`TOTAL GERAL - R$ ${data.totalAmount.toFixed(2).replace('.', ',')}`);

    return summaryLines.join('\n');
  }, [data]);

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedSummary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white rounded-3xl shadow-2xl shadow-emerald-900/10 overflow-hidden flex flex-col h-full ring-1 ring-emerald-900/5">
      {/* Header com gradiente Emerald para diferenciar da tabela */}
      <div className="p-6 bg-gradient-to-r from-emerald-900 to-emerald-800 text-white flex justify-between items-center relative overflow-hidden">
         {/* Decoration */}
         <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl -mr-8 -mt-8 pointer-events-none"></div>

        <div className="flex items-center gap-4 relative z-10">
          <div className="bg-white/20 p-2.5 rounded-xl backdrop-blur-sm">
            <ClipboardList className="w-5 h-5 text-emerald-50" />
          </div>
          <div>
            <h3 className="font-semibold text-lg leading-tight">Resumo Inteligente</h3>
            <p className="text-emerald-200/80 text-xs font-medium">Soma automática por categoria</p>
          </div>
        </div>
        
        <button 
          onClick={handleCopy}
          className={`relative z-10 flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all border ${
            copied 
              ? 'bg-emerald-100 text-emerald-800 border-emerald-100' 
              : 'bg-transparent text-white border-white/30 hover:bg-white/10'
          }`}
        >
          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          {copied ? 'Copiado!' : 'Copiar'}
        </button>
      </div>
      
      <div className="relative flex-grow bg-slate-50 group">
        <textarea
          readOnly
          value={generatedSummary}
          className="w-full h-[500px] p-8 text-base font-mono text-slate-700 bg-slate-50 border-none focus:outline-none resize-none leading-loose"
          style={{ fontFamily: '"Roboto Mono", monospace' }}
        />
        <div className="absolute bottom-4 right-4 text-xs text-slate-300 pointer-events-none select-none flex items-center gap-1 opacity-50">
           <Sparkles className="w-3 h-3" />
           Gerado por KCDA IA
        </div>
      </div>
    </div>
  );
};

export default ReceiptText;