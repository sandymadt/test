import { Navigate, Route, Routes } from "react-router-dom";
import DashboardPage from "./pages/DashboardPage";
import InventoryPage from "./pages/InventoryPage";
import MovementsPage from "./pages/MovementsPage";
import ProductsPage from "./pages/ProductsPage";
import SuppliersPage from "./pages/SuppliersPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/inventory" replace />} />
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/inventory" element={<InventoryPage />} />
      <Route path="/products" element={<ProductsPage />} />
      <Route path="/movements" element={<MovementsPage />} />
      <Route path="/suppliers" element={<SuppliersPage />} />
      <Route path="*" element={<Navigate to="/inventory" replace />} />
    </Routes>
  );
}

export default App;
