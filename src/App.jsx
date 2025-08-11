
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import PublicRoute from "./components/PublicRoute";
import PrivateRoute from "./components/PrivateRoute";
import AuthenticatedLayout from "./layout/AuthenticatedLayout";
import Login from "./pages/Login/Login";
import Homepage from "./pages/Home/Homepage";
import CartPage from "./pages/Cart/CartPage";
import WishlistPage from "./pages/Wishlist/WishlistPage";

import OrdersPage from "./pages/Orders/OrdersPage";
import PaymentPage from "./pages/Cart/PaymentPage";
import { LoaderProvider } from "./context/LoaderContext";
import GlobalLoader from "./components/GlobalLoader/GlobalLoader";


function App() {
  return (
    <LoaderProvider>
      <GlobalLoader />
      <Router>
        <Routes>
          <Route element={<PublicRoute />}>
            <Route path="/login" element={<Login />} />
          </Route>
          <Route element={<PrivateRoute />}>
            <Route element={<AuthenticatedLayout />}>
              <Route path="/" element={<Homepage />} />
              <Route path="/home" element={<Homepage />} />
              <Route path="/wishlist" element={<WishlistPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/orders" element={<OrdersPage />} />
              <Route path="/payment" element={<PaymentPage />} />
            </Route>
          </Route>
        </Routes>
      </Router>
    </LoaderProvider>
  );
}

export default App;
