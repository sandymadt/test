import { useMemo, useState } from 'react';
import { InventoryProvider } from './context/InventoryContext';
import AppShell from './layouts/AppShell';
import DashboardPage from './pages/DashboardPage';
import InventoryPage from './pages/InventoryPage';
import MovementsPage from './pages/MovementsPage';
import ProductsPage from './pages/ProductsPage';
import SuppliersPage from './pages/SuppliersPage';

const navigation = [
  { key: 'dashboard', label: 'Dashboard' },
  { key: 'inventory', label: 'Inventory' },
  { key: 'products', label: 'Products' },
  { key: 'movements', label: 'Movements' },
  { key: 'suppliers', label: 'Suppliers' },
];

function AppContent() {
  const [activePage, setActivePage] = useState('dashboard');

  const page = useMemo(() => {
    switch (activePage) {
      case 'inventory':
        return <InventoryPage />;
      case 'products':
        return <ProductsPage />;
      case 'movements':
        return <MovementsPage />;
      case 'suppliers':
        return <SuppliersPage />;
      case 'dashboard':
      default:
        return <DashboardPage />;
    }
  }, [activePage]);

  return (
    <AppShell activePage={activePage} onNavigate={setActivePage} navigation={navigation}>
      {page}
    </AppShell>
  );
}

export default function App() {
  return (
    <InventoryProvider>
      <AppContent />
    </InventoryProvider>
  );
}
