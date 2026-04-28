import { useState } from 'react';
import { DollarSign, TrendingUp, Banknote, CreditCard, Lock, Calendar, Clock } from 'lucide-react';
import { toast } from 'sonner';

interface Transaction {
  id: string;
  date: string;
  time: string;
  total: number;
  payments: { type: 'efectivo' | 'transferencia'; amount: number }[];
}

const MOCK_TRANSACTIONS: Transaction[] = [
  {
    id: '1',
    date: '2026-04-28',
    time: '14:35',
    total: 124.50,
    payments: [{ type: 'efectivo', amount: 124.50 }]
  },
  {
    id: '2',
    date: '2026-04-28',
    time: '14:12',
    total: 89.99,
    payments: [{ type: 'transferencia', amount: 89.99 }]
  },
  {
    id: '3',
    date: '2026-04-28',
    time: '13:45',
    total: 156.00,
    payments: [
      { type: 'efectivo', amount: 100.00 },
      { type: 'transferencia', amount: 56.00 }
    ]
  },
  {
    id: '4',
    date: '2026-04-28',
    time: '13:20',
    total: 42.50,
    payments: [{ type: 'efectivo', amount: 42.50 }]
  },
  {
    id: '5',
    date: '2026-04-28',
    time: '12:55',
    total: 198.75,
    payments: [{ type: 'transferencia', amount: 198.75 }]
  },
];

export function CajaView() {
  const [transactions] = useState<Transaction[]>(MOCK_TRANSACTIONS);
  const [showClosureModal, setShowClosureModal] = useState(false);

  const totalIngresos = transactions.reduce((sum, t) => sum + t.total, 0);
  const totalEfectivo = transactions.reduce((sum, t) =>
    sum + t.payments.filter(p => p.type === 'efectivo').reduce((s, p) => s + p.amount, 0), 0
  );
  const totalTransferencia = transactions.reduce((sum, t) =>
    sum + t.payments.filter(p => p.type === 'transferencia').reduce((s, p) => s + p.amount, 0), 0
  );

  const handleCloseCaja = () => {
    toast.success('Caja cerrada exitosamente', {
      description: `Total del día: $${totalIngresos.toFixed(2)}`,
    });
    setShowClosureModal(false);
  };

  return (
    <div className="flex-1 p-8 overflow-y-auto">
      <div className="mb-8">
        <h1 className="text-white text-4xl mb-2">Control de Caja</h1>
        <p className="text-gray-400">Resumen financiero del día</p>
      </div>

      <div className="grid grid-cols-3 gap-6 mb-8">
        <div className="bg-gradient-to-br from-[#D32F2F] to-[#B71C1C] rounded-xl p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="bg-white/20 p-3 rounded-lg">
              <TrendingUp className="text-white" size={24} />
            </div>
            <h3 className="text-white/90">Ingresos Totales</h3>
          </div>
          <p className="text-white text-4xl font-bold">${totalIngresos.toFixed(2)}</p>
          <p className="text-white/70 text-sm mt-2">{transactions.length} transacciones</p>
        </div>

        <div className="bg-[#2a2a2a] rounded-xl p-6 border border-[#333]">
          <div className="flex items-center gap-3 mb-3">
            <div className="bg-green-500/20 p-3 rounded-lg">
              <Banknote className="text-green-400" size={24} />
            </div>
            <h3 className="text-gray-400">Total Efectivo</h3>
          </div>
          <p className="text-white text-4xl font-bold">${totalEfectivo.toFixed(2)}</p>
          <p className="text-gray-400 text-sm mt-2">
            {((totalEfectivo / totalIngresos) * 100).toFixed(1)}% del total
          </p>
        </div>

        <div className="bg-[#2a2a2a] rounded-xl p-6 border border-[#333]">
          <div className="flex items-center gap-3 mb-3">
            <div className="bg-blue-500/20 p-3 rounded-lg">
              <CreditCard className="text-blue-400" size={24} />
            </div>
            <h3 className="text-gray-400">Total Transferencia</h3>
          </div>
          <p className="text-white text-4xl font-bold">${totalTransferencia.toFixed(2)}</p>
          <p className="text-gray-400 text-sm mt-2">
            {((totalTransferencia / totalIngresos) * 100).toFixed(1)}% del total
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between mb-6">
        <h2 className="text-white text-2xl">Historial de Operaciones</h2>
        <button
          onClick={() => setShowClosureModal(true)}
          className="bg-[#D32F2F] hover:bg-[#B71C1C] text-white px-6 py-3 rounded-xl flex items-center gap-2 transition-all"
        >
          <Lock size={20} />
          Cerrar Caja
        </button>
      </div>

      <div className="bg-[#2a2a2a] rounded-xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[#333]">
              <th className="text-left text-gray-400 p-4">ID</th>
              <th className="text-left text-gray-400 p-4">Fecha</th>
              <th className="text-left text-gray-400 p-4">Hora</th>
              <th className="text-left text-gray-400 p-4">Método de Pago</th>
              <th className="text-right text-gray-400 p-4">Total</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map(transaction => (
              <tr key={transaction.id} className="border-b border-[#333] hover:bg-[#333] transition-colors">
                <td className="p-4">
                  <span className="text-gray-400 font-mono text-sm">#{transaction.id}</span>
                </td>
                <td className="p-4">
                  <div className="flex items-center gap-2 text-white">
                    <Calendar size={16} className="text-gray-400" />
                    {transaction.date}
                  </div>
                </td>
                <td className="p-4">
                  <div className="flex items-center gap-2 text-white">
                    <Clock size={16} className="text-gray-400" />
                    {transaction.time}
                  </div>
                </td>
                <td className="p-4">
                  <div className="flex gap-2">
                    {transaction.payments.map((payment, idx) => (
                      <span
                        key={idx}
                        className={`px-3 py-1 rounded-full text-sm ${
                          payment.type === 'efectivo'
                            ? 'bg-green-500/20 text-green-400'
                            : 'bg-blue-500/20 text-blue-400'
                        }`}
                      >
                        {payment.type === 'efectivo' ? 'Efectivo' : 'Transferencia'}: ${payment.amount.toFixed(2)}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="p-4 text-right">
                  <span className="text-white font-bold text-lg">${transaction.total.toFixed(2)}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showClosureModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-[#1a1a1a] rounded-2xl w-full max-w-2xl border border-[#2a2a2a]">
            <div className="p-6 border-b border-[#2a2a2a]">
              <h2 className="text-white text-2xl">Cierre de Caja</h2>
            </div>

            <div className="p-6 space-y-6">
              <div className="bg-[#2a2a2a] rounded-xl p-6 space-y-4">
                <div className="flex items-center justify-between pb-4 border-b border-[#333]">
                  <span className="text-gray-400">Fecha:</span>
                  <span className="text-white font-bold">28 de Abril, 2026</span>
                </div>

                <div className="flex items-center justify-between pb-4 border-b border-[#333]">
                  <span className="text-gray-400">Transacciones:</span>
                  <span className="text-white font-bold">{transactions.length}</span>
                </div>

                <div className="flex items-center justify-between pb-4 border-b border-[#333]">
                  <span className="text-gray-400">Total Efectivo:</span>
                  <span className="text-green-400 font-bold">${totalEfectivo.toFixed(2)}</span>
                </div>

                <div className="flex items-center justify-between pb-4 border-b border-[#333]">
                  <span className="text-gray-400">Total Transferencia:</span>
                  <span className="text-blue-400 font-bold">${totalTransferencia.toFixed(2)}</span>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <span className="text-white text-xl">Total del Día:</span>
                  <span className="text-[#D32F2F] text-3xl font-bold">${totalIngresos.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-[#2a2a2a] flex gap-4">
              <button
                onClick={() => setShowClosureModal(false)}
                className="flex-1 bg-[#2a2a2a] hover:bg-[#333] text-white py-4 rounded-xl transition-all"
              >
                Cancelar
              </button>
              <button
                onClick={handleCloseCaja}
                className="flex-1 bg-[#D32F2F] hover:bg-[#B71C1C] text-white py-4 rounded-xl transition-all"
              >
                Confirmar Cierre e Imprimir Resumen
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
