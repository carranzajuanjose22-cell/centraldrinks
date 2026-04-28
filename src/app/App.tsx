import { useState } from 'react';
import { Toaster } from 'sonner';
import { Sidebar } from './components/Sidebar';
import { VentasView } from './components/VentasView';
import { InventarioView } from './components/InventarioView';
import { CajaView } from './components/CajaView';

export default function App() {
  const [activeView, setActiveView] = useState<'ventas' | 'inventario' | 'caja' | 'configuracion'>('ventas');

  return (
    <div className="size-full flex bg-[#121212] dark">
      <Sidebar activeView={activeView} onViewChange={setActiveView} />

      {activeView === 'ventas' && <VentasView />}
      {activeView === 'inventario' && <InventarioView />}
      {activeView === 'caja' && <CajaView />}
      {activeView === 'configuracion' && (
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-white text-2xl mb-2">Configuración</h2>
            <p className="text-gray-400">Próximamente...</p>
          </div>
        </div>
      )}

      <Toaster theme="dark" position="top-right" />
    </div>
  );
}