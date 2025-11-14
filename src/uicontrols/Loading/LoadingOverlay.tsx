import React from "react";
import { Spin } from "antd";
import { useSelector } from "react-redux";
import { RootState } from "../../state/store/configureStore";

const GlobalLoading = () => {
  const loading = useSelector(
    (state: RootState) => state.loading.globalLoading
  );

  if (!loading) return null;

  return (
    <div className="global-loading-overlay">
      <Spin size="large" />
    </div>
  );
};

export default GlobalLoading;
