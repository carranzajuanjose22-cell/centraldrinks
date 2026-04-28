import { useState } from 'react';
import { X, Banknote, CreditCard, Printer } from 'lucide-react';

interface PaymentModalProps {
  total: number;
  onClose: () => void;
  onConfirm: (payments: PaymentMethod[]) => void;
}

interface PaymentMethod {
  type: 'efectivo' | 'transferencia';
  amount: number;
}

export function PaymentModal({ total, onClose, onConfirm }: PaymentModalProps) {
  const [payments, setPayments] = useState<PaymentMethod[]>([
    { type: 'efectivo', amount: total }
  ]);

  const addPaymentMethod = () => {
    const currentTotal = payments.reduce((sum, p) => sum + p.amount, 0);
    if (currentTotal < total) {
      setPayments([...payments, { type: 'efectivo', amount: total - currentTotal }]);
    }
  };

  const updatePayment = (index: number, field: 'type' | 'amount', value: any) => {
    const newPayments = [...payments];
    if (field === 'type') {
      newPayments[index].type = value;
    } else {
      newPayments[index].amount = parseFloat(value) || 0;
    }
    setPayments(newPayments);
  };

  const removePayment = (index: number) => {
    if (payments.length > 1) {
      setPayments(payments.filter((_, i) => i !== index));
    }
  };

  const paidTotal = payments.reduce((sum, p) => sum + p.amount, 0);
  const remaining = total - paidTotal;
  const canConfirm = Math.abs(remaining) < 0.01;

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <div className="bg-[#1a1a1a] rounded-2xl w-full max-w-2xl border border-[#2a2a2a]">
        <div className="p-6 border-b border-[#2a2a2a] flex items-center justify-between">
          <h2 className="text-white text-2xl">Procesar Pago</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
            <X size={24} />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="bg-[#2a2a2a] rounded-xl p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-400">Total a Cobrar:</span>
              <span className="text-white text-3xl font-bold">${total.toFixed(2)}</span>
            </div>
            {!canConfirm && (
              <div className={`mt-2 text-right ${remaining > 0 ? 'text-orange-500' : 'text-green-500'}`}>
                {remaining > 0 ? `Falta: $${remaining.toFixed(2)}` : `Cambio: $${Math.abs(remaining).toFixed(2)}`}
              </div>
            )}
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-white">Métodos de Pago</h3>
              <button
                onClick={addPaymentMethod}
                className="text-[#D32F2F] hover:text-[#B71C1C] text-sm transition-colors"
                disabled={canConfirm}
              >
                + Agregar Método
              </button>
            </div>

            {payments.map((payment, index) => (
              <div key={index} className="bg-[#2a2a2a] rounded-lg p-4 flex gap-4">
                <select
                  value={payment.type}
                  onChange={(e) => updatePayment(index, 'type', e.target.value)}
                  className="bg-[#1a1a1a] text-white rounded-lg px-4 py-3 border border-[#333] focus:border-[#D32F2F] outline-none flex-1"
                >
                  <option value="efectivo">Efectivo</option>
                  <option value="transferencia">Transferencia</option>
                </select>

                <input
                  type="number"
                  value={payment.amount}
                  onChange={(e) => updatePayment(index, 'amount', e.target.value)}
                  className="bg-[#1a1a1a] text-white rounded-lg px-4 py-3 border border-[#333] focus:border-[#D32F2F] outline-none flex-1"
                  step="0.01"
                  min="0"
                />

                {payments.length > 1 && (
                  <button
                    onClick={() => removePayment(index)}
                    className="text-gray-400 hover:text-red-500 px-3 transition-colors"
                  >
                    <X size={20} />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 border-t border-[#2a2a2a] flex gap-4">
          <button
            onClick={onClose}
            className="flex-1 bg-[#2a2a2a] hover:bg-[#333] text-white py-4 rounded-xl transition-all"
          >
            Cancelar
          </button>
          <button
            onClick={() => onConfirm(payments)}
            disabled={!canConfirm}
            className="flex-1 bg-[#D32F2F] hover:bg-[#B71C1C] disabled:bg-gray-600 disabled:cursor-not-allowed text-white py-4 rounded-xl flex items-center justify-center gap-2 transition-all"
          >
            <Printer size={20} />
            Confirmar e Imprimir Ticket
          </button>
        </div>
      </div>
    </div>
  );
}
