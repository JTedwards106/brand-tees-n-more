import { Route, Routes } from "react-router";
import "./App.css";
import { ScrollToTop } from "./components/ScrollToTop";
import { CatalogProvider } from "./context/CatalogContext";
import { CartPage } from "./pages/CartPage";
import { HomePage } from "./pages/HomePage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { OrderRequestPage } from "./pages/OrderRequestPage";
import { ProductPage } from "./pages/ProductPage";

function App() {
  return (
    <CatalogProvider>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/product/:id" element={<ProductPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/order-request" element={<OrderRequestPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </CatalogProvider>
  );
}

export default App;
