import React from "react";
import { Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar/Navbar";

export default function AuthenticatedLayout() {
  const { user } = useAuth();

  return (
    <div className="app-layout min-h-screen bg-gray-50">
      {user && <Navbar />}
      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  );
}
