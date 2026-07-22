import React from "react";
import { Navigate, Outlet } from "react-router-dom";


const VendorRoute = () => {
    const userType = localStorage.getItem("userType");
    return (
        userType === "vendor" ? <Outlet /> : <Navigate to="/home" />
    )
}

export default VendorRoute