import React from 'react';
import { ReceiptData } from '../types';
import { Download, Calendar, MapPin, Receipt, ArrowRight } from 'lucide-react';

interface ReceiptTableProps {
  data: ReceiptData;
}

const ReceiptTable: React.FC<ReceiptTableProps> = ({ data }) => {
  
  const handleExportCSV = () => {
    const headers = ["Estabelecimento", "Data", "Item", "Quantidade", "Preço Unit.", "Total Item", "Categoria"];
    
    const rows = data.items.map(item => [
      `"${data.storeName}"`,
      `"${data.date}"`,
      `"${item.description}"`,
      item.quantity || 1,
      (item.unitPrice || 0).toFixed(2).replace('.', ','),
      (item.totalPrice || 0).toFixed(2).replace('.', ','),
      `"${item.category}"`
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `KCDA_${data.storeName.replace(/\s+/g, '_')}_${Date.now()}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-white rounded-3xl shadow-2xl shadow-slate-200/60 overflow-hidden ring-1 ring-slate-900/5">
      {/* High Contrast Header Card */}
      <div className="bg-slate-900 text-white p-8 relative overflow-hidden">
        {/* Decorative background element */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex-1">
            <div className="flex items-center gap-2 text-slate-400 mb-3 text-sm font-medium tracking-wide uppercase">
              <Receipt className="w-4 h-4" />
              <span>Dados Processados</span>
            </div>
            <h2 className="font-serif text-3xl md:text-4xl text-white mb-2 leading-tight">
              {data.storeName}
            </h2>
            <div className="flex flex-wrap items-center gap-4 text-sm text-slate-300/90">
              <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1 rounded-full backdrop-blur-sm border border-white/5">
                <Calendar className="w-3.5 h-3.5" />
                {data.date || 'Data não identificada'}
              </span>
              <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1 rounded-full backdrop-blur-sm border border-white/5">
                <MapPin className="w-3.5 h-3.5" />
                Nota Fiscal
              </span>
            </div>
          </div>
          
          <div className="text-right bg-white/10 p-4 rounded-2xl backdrop-blur-md border border-white/10 min-w-[140px]">
             <div className="text-xs text-slate-300 font-medium mb-1 uppercase tracking-wider">Valor Total</div>
             <div className="text-3xl font-bold text-white tracking-tight">
               R$ {data.totalAmount.toFixed(2).replace('.', ',')}
             </div>
          </div>
        </div>
      </div>

      {/* Clean Modern Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-600">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50/50">
              <th className="px-8 py-5 font-semibold text-slate-500 text-xs uppercase tracking-wider">Item / Produto</th>
              <th className="px-6 py-5 font-semibold text-slate-500 text-xs uppercase tracking-wider">Classificação</th>
              <th className="px-6 py-5 font-semibold text-slate-500 text-xs uppercase tracking-wider text-right">Qtd</th>
              <th className="px-6 py-5 font-semibold text-slate-500 text-xs uppercase tracking-wider text-right">Unitário</th>
              <th className="px-8 py-5 font-semibold text-slate-500 text-xs uppercase tracking-wider text-right">Subtotal</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {data.items.map((item, index) => (
              <tr key={index} className="group hover:bg-slate-50 transition-colors">
                <td className="px-8 py-5">
                  <span className="font-medium text-slate-800 block group-hover:text-blue-600 transition-colors">
                    {item.description}
                  </span>
                </td>
                <td className="px-6 py-5">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold bg-slate-100 text-slate-600 border border-slate-200 group-hover:bg-white group-hover:shadow-sm transition-all">
                    {item.category}
                  </span>
                </td>
                <td className="px-6 py-5 text-right text-slate-500 font-mono text-xs">{item.quantity || 1}</td>
                <td className="px-6 py-5 text-right text-slate-500 font-mono text-xs">
                  R$ {(item.unitPrice || 0).toFixed(2).replace('.', ',')}
                </td>
                <td className="px-8 py-5 text-right font-bold text-slate-800 font-mono">
                  R$ {item.totalPrice.toFixed(2).replace('.', ',')}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {/* Footer Actions */}
      <div className="p-6 border-t border-slate-100 flex justify-between items-center bg-gray-50/50">
        <div className="text-xs text-slate-400 font-medium pl-2">
          {data.items.length} itens encontrados
        </div>
        <button 
          onClick={handleExportCSV}
          className="group flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium transition-all px-5 py-2.5 rounded-xl shadow-lg shadow-slate-900/10 hover:shadow-slate-900/20 active:scale-95"
        >
          Baixar CSV
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
};

export default ReceiptTable;