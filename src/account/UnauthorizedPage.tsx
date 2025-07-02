import React from "react";
import { Result, Button } from "antd";
import { useNavigate } from "react-router-dom";

const UnauthorizedPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Result
      status="403"
      title="Unauthorized"
      subTitle="Sorry, you must be logged in to access this page."
      extra={
        <Button type="primary" onClick={() => navigate("/login")}>
          Go to Login
        </Button>
      }
    />
  );
};

export default UnauthorizedPage;
