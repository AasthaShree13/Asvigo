import React from "react";
import { Navigate, Outlet } from "react-router-dom";


const DriverRoute = () => {
    const userType = localStorage.getItem("userType");
    return (
        userType === "driver" ? <Outlet /> : <Navigate to="/home" />
    )
}

export default DriverRoute