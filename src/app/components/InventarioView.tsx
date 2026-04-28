import { useState } from 'react';
import { Search, Plus, Edit2, AlertTriangle } from 'lucide-react';
import { toast } from 'sonner';

interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  stock: number;
}

const MOCK_INVENTORY: Product[] = [
  { id: '1', name: 'Vino Tinto Reserva', price: 45.99, category: 'Vinos', stock: 15 },
  { id: '2', name: 'Cerveza Artesanal IPA', price: 8.50, category: 'Cervezas', stock: 45 },
  { id: '3', name: 'Whisky Single Malt', price: 89.99, category: 'Espirituosas', stock: 8 },
  { id: '4', name: 'Champagne Brut', price: 65.00, category: 'Vinos', stock: 12 },
  { id: '5', name: 'Gin Premium', price: 42.50, category: 'Espirituosas', stock: 20 },
  { id: '6', name: 'Cerveza Lager', price: 6.00, category: 'Cervezas', stock: 60 },
  { id: '7', name: 'Ron Añejo', price: 38.00, category: 'Espirituosas', stock: 18 },
  { id: '8', name: 'Vino Blanco Seco', price: 32.00, category: 'Vinos', stock: 22 },
  { id: '9', name: 'Vodka Premium', price: 35.00, category: 'Espirituosas', stock: 5 },
  { id: '10', name: 'Tequila Reposado', price: 52.00, category: 'Espirituosas', stock: 7 },
];

export function InventarioView() {
  const [searchTerm, setSearchTerm] = useState('');
  const [inventory, setInventory] = useState<Product[]>(MOCK_INVENTORY);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValues, setEditValues] = useState<Partial<Product>>({});

  const filteredInventory = inventory.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const lowStockItems = inventory.filter(p => p.stock < 10);

  const startEdit = (product: Product) => {
    setEditingId(product.id);
    setEditValues(product);
  };

  const saveEdit = () => {
    if (editingId) {
      setInventory(prev =>
        prev.map(p => p.id === editingId ? { ...p, ...editValues } as Product : p)
      );
      toast.success('Producto actualizado');
      setEditingId(null);
      setEditValues({});
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditValues({});
  };

  return (
    <div className="flex-1 p-8 overflow-y-auto">
      <div className="mb-8">
        <h1 className="text-white text-4xl mb-2">Gestión de Inventario</h1>
        <p className="text-gray-400">Controla tu stock y productos</p>
      </div>

      {lowStockItems.length > 0 && (
        <div className="bg-orange-500/10 border border-orange-500/30 rounded-xl p-6 mb-6">
          <div className="flex items-start gap-4">
            <AlertTriangle className="text-orange-500 flex-shrink-0" size={24} />
            <div className="flex-1">
              <h3 className="text-orange-500 font-bold mb-2">Alerta de Stock Bajo</h3>
              <p className="text-orange-400 text-sm mb-3">
                {lowStockItems.length} productos tienen stock bajo (menos de 10 unidades)
              </p>
              <div className="flex flex-wrap gap-2">
                {lowStockItems.map(item => (
                  <span key={item.id} className="bg-orange-500/20 text-orange-300 px-3 py-1 rounded-full text-sm">
                    {item.name}: {item.stock} unidades
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="flex gap-4 mb-6">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Buscar productos..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-[#2a2a2a] text-white rounded-xl pl-12 pr-4 py-4 border border-[#333] focus:border-[#D32F2F] outline-none"
          />
        </div>
        <button className="bg-[#D32F2F] hover:bg-[#B71C1C] text-white px-6 py-4 rounded-xl flex items-center gap-2 transition-all">
          <Plus size={20} />
          Nuevo Producto
        </button>
      </div>

      <div className="bg-[#2a2a2a] rounded-xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[#333]">
              <th className="text-left text-gray-400 p-4">Producto</th>
              <th className="text-left text-gray-400 p-4">Categoría</th>
              <th className="text-left text-gray-400 p-4">Precio</th>
              <th className="text-left text-gray-400 p-4">Stock</th>
              <th className="text-left text-gray-400 p-4">Estado</th>
              <th className="text-right text-gray-400 p-4">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filteredInventory.map(product => {
              const isEditing = editingId === product.id;
              const lowStock = product.stock < 10;

              return (
                <tr key={product.id} className="border-b border-[#333] hover:bg-[#333] transition-colors">
                  <td className="p-4">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editValues.name || ''}
                        onChange={(e) => setEditValues({ ...editValues, name: e.target.value })}
                        className="bg-[#1a1a1a] text-white rounded px-3 py-2 border border-[#D32F2F] outline-none w-full"
                      />
                    ) : (
                      <span className="text-white">{product.name}</span>
                    )}
                  </td>
                  <td className="p-4">
                    {isEditing ? (
                      <select
                        value={editValues.category || ''}
                        onChange={(e) => setEditValues({ ...editValues, category: e.target.value })}
                        className="bg-[#1a1a1a] text-white rounded px-3 py-2 border border-[#D32F2F] outline-none"
                      >
                        <option value="Vinos">Vinos</option>
                        <option value="Cervezas">Cervezas</option>
                        <option value="Espirituosas">Espirituosas</option>
                      </select>
                    ) : (
                      <span className="text-gray-400">{product.category}</span>
                    )}
                  </td>
                  <td className="p-4">
                    {isEditing ? (
                      <input
                        type="number"
                        step="0.01"
                        value={editValues.price || ''}
                        onChange={(e) => setEditValues({ ...editValues, price: parseFloat(e.target.value) })}
                        className="bg-[#1a1a1a] text-white rounded px-3 py-2 border border-[#D32F2F] outline-none w-32"
                      />
                    ) : (
                      <span className="text-white">${product.price.toFixed(2)}</span>
                    )}
                  </td>
                  <td className="p-4">
                    {isEditing ? (
                      <input
                        type="number"
                        value={editValues.stock || ''}
                        onChange={(e) => setEditValues({ ...editValues, stock: parseInt(e.target.value) })}
                        className="bg-[#1a1a1a] text-white rounded px-3 py-2 border border-[#D32F2F] outline-none w-24"
                      />
                    ) : (
                      <span className="text-white">{product.stock} unidades</span>
                    )}
                  </td>
                  <td className="p-4">
                    <span className={`px-3 py-1 rounded-full text-sm ${
                      lowStock
                        ? 'bg-orange-500/20 text-orange-400'
                        : 'bg-green-500/20 text-green-400'
                    }`}>
                      {lowStock ? 'Stock Bajo' : 'Stock OK'}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    {isEditing ? (
                      <div className="flex gap-2 justify-end">
                        <button
                          onClick={saveEdit}
                          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-all"
                        >
                          Guardar
                        </button>
                        <button
                          onClick={cancelEdit}
                          className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg transition-all"
                        >
                          Cancelar
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => startEdit(product)}
                        className="text-[#D32F2F] hover:text-[#B71C1C] transition-colors"
                      >
                        <Edit2 size={18} />
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
