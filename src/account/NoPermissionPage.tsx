import React from "react";
import { Result, Button } from "antd";
import { useNavigate } from "react-router-dom";

const NoPermissionPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Result
      status="403"
      title="403"
      subTitle="Sorry, you do not have permission to view this page."
      extra={
        <Button type="primary" onClick={() => navigate("/")}>
          Back Home
        </Button>
      }
    />
  );
};

export default NoPermissionPage;
