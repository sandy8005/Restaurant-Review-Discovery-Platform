import DishList from "../components/DishList";

import { Link } from "react-router-dom";

export default function AdminPage() {
  return (
    <div style={{ padding: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1>Admin Panel</h1>
        {/* Logout button is provided by the Navbar component to avoid duplication. */}
      </div>

      <DishList isAdminPage={true} />
    </div>
  );
}

