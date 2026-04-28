import { ShoppingCart, Package, DollarSign, Settings } from 'lucide-react';

interface SidebarProps {
  activeView: 'ventas' | 'inventario' | 'caja' | 'configuracion';
  onViewChange: (view: 'ventas' | 'inventario' | 'caja' | 'configuracion') => void;
}

export function Sidebar({ activeView, onViewChange }: SidebarProps) {
  const menuItems = [
    { id: 'ventas' as const, icon: ShoppingCart, label: 'Ventas' },
    { id: 'inventario' as const, icon: Package, label: 'Stock' },
    { id: 'caja' as const, icon: DollarSign, label: 'Caja' },
    { id: 'configuracion' as const, icon: Settings, label: 'Config' },
  ];

  return (
    <div className="w-20 bg-[#1a1a1a] border-r border-[#2a2a2a] flex flex-col items-center py-6 gap-2">
      <div className="mb-8 w-12 h-12 bg-[#D32F2F] rounded-lg flex items-center justify-center">
        <span className="text-white font-bold text-xl">CD</span>
      </div>

      {menuItems.map(item => {
        const Icon = item.icon;
        const isActive = activeView === item.id;

        return (
          <button
            key={item.id}
            onClick={() => onViewChange(item.id)}
            className={`
              w-14 h-14 rounded-lg flex flex-col items-center justify-center gap-1 transition-all
              ${isActive
                ? 'bg-[#D32F2F] text-white'
                : 'text-gray-400 hover:bg-[#2a2a2a] hover:text-white'
              }
            `}
          >
            <Icon size={24} />
            <span className="text-[10px]">{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}
