import React, { useEffect, useState } from "react";
import { Alert, Button } from "antd";
import { CheckCircleTwoTone } from "@ant-design/icons";
import { useNavigate, useSearchParams } from "react-router-dom";
import axios from "axios";
import { appUrl } from "../../AppURI"; // make sure this is a string like "https://localhost:5001/api/"

const VerifyToken: React.FC = () => {
  const [status, setStatus] = useState<"pending" | "success" | "error">(
    "pending"
  );
  const [message, setMessage] = useState<string | null>(null);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const token = searchParams.get("token");

    if (!token) {
      setStatus("error");
      setMessage("Invalid or missing verification token.");
      return;
    }

    const verifyEmail = async () => {
      try {
        const response = await axios.post(
          `${appUrl}Authentication/VerifyToken`,
          {
            verificationToken: token,
          }
        );

        if (response.data?.success) {
          setStatus("success");
          setMessage("Email verified successfully! Redirecting to login...");
          setTimeout(() => navigate("/login"), 3000);
        } else {
          const serverMessage =
            typeof response.data?.message === "string"
              ? response.data.message
              : "Verification failed.";
          setStatus("error");
          setMessage(serverMessage);
        }
      } catch (error: any) {
        setStatus("error");

        // Safe message extraction from error object
        const errMsg =
          error?.response?.data?.message ??
          (typeof error?.response?.data === "string"
            ? error.response.data
            : "Verification failed.");
        setMessage(errMsg);
      }
    };

    verifyEmail();
  }, [navigate, searchParams]);

  return (
    <div className="fullscreen-background">
      <div
        className="glass-panel"
        style={{ textAlign: "center", padding: "2rem" }}
      >
        {status === "success" && (
          <>
            <CheckCircleTwoTone
              twoToneColor="#52c41a"
              style={{ fontSize: 64 }}
            />
            <h2 style={{ color: "#fff", marginTop: 20 }}>Success!</h2>
          </>
        )}

        {message && (
          <Alert
            message={message}
            type={status === "success" ? "success" : "error"}
            showIcon
            style={{ marginTop: 20 }}
          />
        )}

        {status === "error" && (
          <Button
            type="primary"
            onClick={() => navigate("/login")}
            style={{ marginTop: 20 }}
          >
            Back to Login
          </Button>
        )}
      </div>
    </div>
  );
};

export default VerifyToken;
