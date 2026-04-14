import React, { useState, useEffect } from 'react';
import { Printer, Plus, Trash2, User, MapPin, Phone, Save, CheckCircle } from 'lucide-react';

const STORAGE_KEY = 'orcamento_infoservicos';

const App = () => {
  const [items, setItems] = useState([
    { id: Date.now(), description: '', type: 'Serviço', price: 0 }
  ]);
  const [discount, setDiscount] = useState(0);
  const [description, setDescription] = useState('');
  const [clientName, setClientName] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [orcamentoNum] = useState(() => Math.floor(Math.random() * 9000) + 1000);
  const [toast, setToast] = useState(null); // { type: 'success' | 'info', message: '' }

  const companyInfo = {
    name: "Infoserviços Tecnologias",
    proprietor: "Euzébio Olivertino",
    phone: "34 99863-2929",
    address: "Alameda Jacarandás 23, Parque das Árvores, Nova Ponte - MG",
    services: "Marketing Digital | Criação de Sites | Gestão de Automações | Soluções em Tecnologia"
  };

  const addItem = () => {
    setItems([...items, { id: Date.now(), description: '', type: 'Serviço', price: 0 }]);
  };

  const removeItem = (id) => {
    if (items.length > 1) {
      setItems(items.filter(item => item.id !== id));
    }
  };

  const updateItem = (id, field, value) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, [field]: value } : item
    ));
  };

  const subtotal = items.reduce((acc, item) => acc + (Number(item.price) || 0), 0);
  const total = subtotal - (Number(discount) || 0);

  // Carrega dados salvos ao montar o componente
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const data = JSON.parse(saved);
        if (data.items) setItems(data.items);
        if (data.discount !== undefined) setDiscount(data.discount);
        if (data.description) setDescription(data.description);
        if (data.clientName) setClientName(data.clientName);
        if (data.date) setDate(data.date);
      }
    } catch (e) {
      console.warn('Erro ao carregar orçamento salvo:', e);
    }
  }, []);

  const showToast = (type, message) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 3000);
  };

  const handleSave = () => {
    try {
      const data = { items, discount, description, clientName, date, savedAt: new Date().toISOString() };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      showToast('success', 'Orçamento salvo com sucesso!');
    } catch (e) {
      showToast('error', 'Erro ao salvar. Tente novamente.');
    }
  };

  const handleNewOrcamento = () => {
    if (window.confirm('Criar novo orçamento? Os dados atuais não salvos serão perdidos.')) {
      localStorage.removeItem(STORAGE_KEY);
      setItems([{ id: Date.now(), description: '', type: 'Serviço', price: 0 }]);
      setDiscount(0);
      setDescription('');
      setClientName('');
      setDate(new Date().toISOString().split('T')[0]);
      showToast('info', 'Novo orçamento iniciado.');
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans">
      <div className="max-w-4xl mx-auto bg-white shadow-2xl rounded-xl overflow-hidden border border-slate-200 print:shadow-none print:border-none print:m-0">
        
        {/* Header / Logo Section */}
        <div className="bg-slate-900 text-white p-8 print:bg-white print:text-slate-900 border-b-4 border-blue-500">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <h1 className="text-3xl font-bold tracking-tight mb-1 uppercase">{companyInfo.name}</h1>
              <p className="text-blue-400 font-medium print:text-blue-600">{companyInfo.services}</p>
              <div className="mt-4 space-y-1 text-slate-300 print:text-slate-600 text-sm">
                <p className="flex items-center gap-2"><User size={14} /> Proprietário: {companyInfo.proprietor}</p>
                <p className="flex items-center gap-2"><MapPin size={14} /> {companyInfo.address}</p>
                <p className="flex items-center gap-2"><Phone size={14} /> {companyInfo.phone}</p>
              </div>
            </div>
            <div className="hidden md:flex flex-col items-end text-right">
              <div className="bg-blue-600 p-4 rounded-lg print:border print:border-blue-600">
                <span className="text-xs uppercase tracking-widest block opacity-80">Orçamento</span>
                <span className="text-2xl font-mono font-bold"># {orcamentoNum}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="p-8">
          {/* Client Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 bg-slate-50 p-6 rounded-lg border border-slate-100 print:bg-transparent">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Cliente / Empresa</label>
              <input 
                type="text" 
                placeholder="Nome do cliente"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                className="w-full bg-white border border-slate-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Data da Emissão</label>
              <input 
                type="date" 
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full bg-white border border-slate-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              />
            </div>
          </div>

          {/* Items Table */}
          <div className="mb-8 overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b-2 border-slate-200">
                  <th className="py-3 px-2 text-sm font-bold text-slate-600 uppercase">Descrição do Serviço / Peça</th>
                  <th className="py-3 px-2 text-sm font-bold text-slate-600 uppercase w-32">Tipo</th>
                  <th className="py-3 px-2 text-sm font-bold text-slate-600 uppercase w-40 text-right">Valor (R$)</th>
                  <th className="py-3 px-2 w-10 print:hidden"></th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                    <td className="py-3 px-2">
                      <input 
                        type="text"
                        placeholder="Ex: Gestão de Google Ads - Mensal"
                        value={item.description}
                        onChange={(e) => updateItem(item.id, 'description', e.target.value)}
                        className="w-full bg-transparent border-none focus:ring-0 placeholder:text-slate-300"
                      />
                    </td>
                    <td className="py-3 px-2">
                      <select 
                        value={item.type}
                        onChange={(e) => updateItem(item.id, 'type', e.target.value)}
                        className="w-full bg-transparent border-none focus:ring-0 text-slate-600"
                      >
                        <option>Serviço</option>
                        <option>Peça</option>
                        <option>Software</option>
                      </select>
                    </td>
                    <td className="py-3 px-2 text-right">
                      <input 
                        type="number"
                        placeholder="0,00"
                        value={item.price || ''}
                        onChange={(e) => updateItem(item.id, 'price', e.target.value)}
                        className="w-full bg-transparent border-none text-right focus:ring-0 font-mono font-medium"
                      />
                    </td>
                    <td className="py-3 px-2 text-center print:hidden">
                      <button 
                        onClick={() => removeItem(item.id)}
                        className="text-slate-300 hover:text-red-500 transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <button 
              onClick={addItem}
              className="mt-4 flex items-center gap-2 text-blue-600 font-bold text-sm hover:text-blue-700 transition-colors print:hidden"
            >
              <Plus size={16} /> ADICIONAR ITEM
            </button>
          </div>

          {/* Description Section */}
          <div className="mb-8">
            <label className="block text-xs font-bold text-slate-500 uppercase mb-2 tracking-wider">Descrição dos Serviços</label>

            {/* Visível apenas na tela */}
            <textarea
              placeholder="Descreva os detalhes dos serviços incluídos neste orçamento, condições de entrega, prazos, etc."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              className="description-textarea w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-slate-700 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-y placeholder:text-slate-300"
            />

            {/* Visível apenas no PDF/impressão */}
            <div className="description-print-block hidden">
              {description ? (
                <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">{description}</p>
              ) : (
                <p className="text-sm text-slate-400 italic">—</p>
              )}
            </div>
          </div>

          {/* Totals Section */}
          <div className="flex flex-col md:flex-row justify-end gap-4 border-t-2 border-slate-100 pt-8">
            <div className="w-full md:w-72 space-y-3">
              <div className="flex justify-between items-center text-slate-600">
                <span className="font-medium">Subtotal</span>
                <span className="font-mono">R$ {subtotal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
              </div>
              
              <div className="flex justify-between items-center text-red-500">
                <div className="flex items-center gap-2">
                  <span className="font-medium">Desconto</span>
                  <input 
                    type="number"
                    value={discount || ''}
                    onChange={(e) => setDiscount(e.target.value)}
                    className="w-20 bg-slate-100 border-none rounded px-2 py-1 text-xs text-right focus:ring-1 focus:ring-red-300 print:hidden"
                    placeholder="0"
                  />
                </div>
                <span className="font-mono">- R$ {Number(discount).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
              </div>

              <div className="flex justify-between items-center bg-blue-50 p-4 rounded-lg border border-blue-100 print:bg-slate-100">
                <span className="font-bold text-blue-900 uppercase tracking-wider">Total Final</span>
                <span className="font-mono text-xl font-black text-blue-900">
                  R$ {total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </span>
              </div>
            </div>
          </div>

          {/* Notes and Terms */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="text-xs text-slate-400 leading-relaxed italic border-l-2 border-slate-200 pl-4">
              <p className="font-bold uppercase mb-1">Observações:</p>
              <p>1. Este orçamento tem validade de 10 dias úteis.</p>
              <p>2. Pagamentos via PIX 10% DE DESCONTO A VISTA.</p>
              <p>3. Os serviços de automação iniciam após a aprovação técnica.</p>
            </div>
            <div className="flex flex-col items-center justify-end">
              <div className="w-64 border-t border-slate-400 pt-2 text-center">
                <p className="text-xs font-bold text-slate-600 uppercase">{companyInfo.proprietor}</p>
                <p className="text-[10px] text-slate-400 uppercase tracking-tighter">Assinatura do Responsável</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Barra de ações flutuante */}
      <div className="fixed bottom-8 right-8 flex flex-col items-end gap-3 print:hidden">
        <button
          onClick={handleNewOrcamento}
          className="flex items-center gap-2 bg-slate-700 text-white px-4 py-2.5 rounded-full shadow-lg hover:bg-slate-600 hover:scale-105 active:scale-95 transition-all text-sm font-semibold"
          title="Novo orçamento"
        >
          <Plus size={18} />
          <span>Novo Orçamento</span>
        </button>
        <button
          onClick={handleSave}
          className="flex items-center gap-2 bg-emerald-600 text-white px-4 py-2.5 rounded-full shadow-lg hover:bg-emerald-500 hover:scale-105 active:scale-95 transition-all text-sm font-semibold"
          title="Salvar orçamento"
        >
          <Save size={18} />
          <span>Salvar</span>
        </button>
        <button
          onClick={handlePrint}
          className="flex items-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-full shadow-2xl hover:bg-blue-500 hover:scale-105 active:scale-95 transition-all font-bold"
          title="Imprimir ou Salvar PDF"
        >
          <Printer size={22} />
          <span>Gerar PDF</span>
        </button>
      </div>

      {/* Toast de notificação */}
      {toast && (
        <div
          className={`fixed bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-3 px-6 py-3 rounded-full shadow-2xl text-white text-sm font-semibold transition-all print:hidden
            ${
              toast.type === 'success' ? 'bg-emerald-600' :
              toast.type === 'error'   ? 'bg-red-600' :
              'bg-slate-700'
            }`
          }
        >
          <CheckCircle size={18} />
          {toast.message}
        </div>
      )}

      <style>{`
        @media print {
          body { background-color: white !important; padding: 0 !important; }
          .print\\:hidden { display: none !important; }
          .print\\:shadow-none { box-shadow: none !important; }
          @page { margin: 1.5cm 1cm; }

          /* Oculta o textarea e exibe o bloco de texto formatado */
          .description-textarea { display: none !important; }
          .description-print-block { display: block !important; }

          /* Garante que inputs e selects apareçam como texto simples */
          input, select {
            border: none !important;
            background: transparent !important;
            padding: 0 !important;
            -webkit-appearance: none;
            appearance: none;
          }

          /* Área de descrição no PDF: bloco com borda lateral azul */
          .description-print-block {
            border-left: 3px solid #3b82f6;
            padding: 8px 12px;
            background-color: #f8fafc;
          }
        }
      `}</style>
    </div>
  );
};

export default App;