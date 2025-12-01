import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import MenuPage from "./pages/MenuPage"; 
import AdminLogin from "./pages/AdminLogin";
import AdminPage from "./pages/AdminPage";
import AddDishForm from "./pages/AddDishForm";
import ProtectedRoute from "./components/ProtectedRoute";
import DishDetails from "./pages/DishDetails";
import EditDish from "./pages/EditDish";

function AppRouter() {
  return (
    <Routes>
      {/* Set the default route to the new MenuPage */}
      <Route path="/" element={<MenuPage />} /> 
      <Route path="/menu" element={<MenuPage />} />
      <Route path="/dish/:dish_id" element={<DishDetails />} />

      <Route path="/admin-login" element={<AdminLogin />} />

      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <AdminPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/add-dish"
        element={
          <ProtectedRoute>
            <AddDishForm />
          </ProtectedRoute>
        }
      />
      <Route
        path="/edit-dish/:dish_id"
        element={
          <ProtectedRoute>
            <EditDish />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default AppRouter;
