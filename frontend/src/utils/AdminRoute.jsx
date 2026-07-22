import React from "react";
import { Navigate, Outlet } from "react-router-dom";


const AdminRoute = () => {
    const userType = localStorage.getItem("userType");
    return (
        userType === "admin" ? <Outlet /> : <Navigate to="/home" />
    )
}

export default AdminRoute