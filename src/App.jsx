import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import NotFoundPage from './pages/NotFoundPage';
import ProductLinePage from './pages/ProductLinePage';
import ShowroomPage from './pages/ShowroomPage';
import CustomerPage from './pages/CustomerPage';
import SalespersonPage from './pages/SalespersonPage';
import SalespersonDetailPage from './pages/SalespersonDetailPage';
import SalesOrderPage from './pages/SalesOrderPage';
import SalesOrderFormPage from './pages/SalesOrderFormPage';
import SalesOrderDetailPage from './pages/SalesOrderDetailPage';
import CustomerHistoryPage from './pages/CustomerHistoryPage';
export default function App() {
  return <Routes><Route element={<Layout />}>
    <Route index element={<HomePage />} />
    <Route path="product-lines" element={<ProductLinePage />} />
    <Route path="showrooms" element={<ShowroomPage />} />
    <Route path="customers" element={<CustomerPage />} />
    <Route path="salespersons" element={<SalespersonPage />} />
    <Route path="salespersons/:id" element={<SalespersonDetailPage />} />
    <Route path="sales-orders" element={<SalesOrderPage />} />
    <Route path="sales-orders/new" element={<SalesOrderFormPage />} />
    <Route path="sales-orders/:id" element={<SalesOrderDetailPage />} />
    <Route path="customers/:customerNumber/product-reviews" element={<CustomerHistoryPage />} />
    <Route path="*" element={<NotFoundPage />} />
  </Route></Routes>;
}