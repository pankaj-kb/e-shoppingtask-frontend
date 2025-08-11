import React from "react";
import { useLoader } from "../../context/LoaderContext";
import "./GlobalLoader.css";

const GlobalLoader = () => {
  const { loading } = useLoader();

  if (!loading) return null;

  return (
    <div className="global-loader-overlay">
      <div className="global-loader-spinner"></div>
    </div>
  );
};

export default GlobalLoader;
