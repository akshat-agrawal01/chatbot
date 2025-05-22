import React from "react";
import { Outlet } from "react-router-dom";

const AuthLayout = () => {
  return (
    <div className="auth-layout">
      <div className="auth-container">
        <div className="auth-header">
          <h1>MyApp</h1>
          <p>Welcome! Please sign in to continue.</p>
        </div>
        
        <div className="auth-content">
          <Outlet /> {/* Renders child components like Login, Register */}
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
