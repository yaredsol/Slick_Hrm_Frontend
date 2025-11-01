import React, { useEffect, useState, useCallback, useRef } from "react";
import {
  Card,
  Divider,
  Button,
  Spin,
  Alert,
  Input,
  Col,
  Row,
  Select,
  Statistic,
} from "antd";
import { connect } from "react-redux";
import * as actionBankStatementCreators from "../../../state/actionCreators/bankstatementActions";
import * as actionCompanyAccountCreators from "../../../state/actionCreators/companyaccountActions";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

const { Option } = Select;

// Interfaces
interface BankStatement {
  id: string;
  creditAmount: number;
  debitAmount: number;
  balance: number;
  narriative: string;
  dateOfOrder: string;
  companyAccountId: string;
  accountName: string;
}

interface BankStatementDetailProps {
  selectedAccountId: string;
  closeDetail: () => void;
  onSuccess?: () => void;
  // Fixed: Match the exact callback signatures from your action creators
  fetchBankStatementByCompanyAccountId: (
    companyAccountId: string,
    onSuccess: () => void, // No parameters
    onError: (message: string) => void // string parameter
  ) => void;
  fetchAllCompanyAccounts: (
    onSuccess: (data: any) => void,
    onError: (message: string) => void // string parameter
  ) => void;
}

const BankStatementDetail: React.FC<BankStatementDetailProps> = ({
  selectedAccountId,
  closeDetail,
  onSuccess,
  fetchBankStatementByCompanyAccountId,
  fetchAllCompanyAccounts,
}) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [bankStatements, setBankStatements] = useState<BankStatement[]>([]);
  const [companyAccounts, setCompanyAccounts] = useState<any[]>([]);
  const [selectedAccount, setSelectedAccount] =
    useState<string>(selectedAccountId);
  const [searchQuery, setSearchQuery] = useState("");

  const pdfRef = useRef<HTMLDivElement>(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      await Promise.all([
        // Fetch company accounts
        new Promise<void>((resolve, reject) => {
          fetchAllCompanyAccounts(
            (data) => {
              setCompanyAccounts(data);
              resolve();
            },
            (errorMessage) => {
              reject(new Error(errorMessage));
            }
          );
        }),

        // Fetch bank statements for selected account
        ...(selectedAccount
          ? [
              new Promise<void>((resolve, reject) => {
                fetchBankStatementByCompanyAccountId(
                  selectedAccount,
                  () => {
                    // onSuccess doesn't receive data, we need to get it from Redux state
                    resolve();
                  },
                  (errorMessage) => {
                    reject(new Error(errorMessage));
                  }
                );
              }),
            ]
          : []),
      ]);
    } catch (err) {
      setError("Failed to load data. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [
    selectedAccount,
    fetchAllCompanyAccounts,
    fetchBankStatementByCompanyAccountId,
  ]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Get the selected account details from bank statements
  const selectedAccountDetails =
    bankStatements.length > 0 ? bankStatements[0] : null;

  // Filter bank statements based on search
  const filteredStatements = bankStatements
    .filter((statement) => {
      if (!searchQuery) return true;
      return statement.narriative
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
    })
    .sort(
      (a, b) =>
        new Date(b.dateOfOrder).getTime() - new Date(a.dateOfOrder).getTime()
    );

  // Calculate totals
  const totals = filteredStatements.reduce(
    (acc, statement) => {
      acc.totalCredit += statement.creditAmount;
      acc.totalDebit += statement.debitAmount;
      return acc;
    },
    { totalCredit: 0, totalDebit: 0 }
  );

  const currentBalance =
    filteredStatements.length > 0 ? filteredStatements[0].balance : 0;

  const handleAccountChange = (value: string) => {
    setSelectedAccount(value);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const handleResetFilters = () => {
    setSearchQuery("");
  };

  const generatePdf = async () => {
    if (!pdfRef.current) return;

    const images = pdfRef.current.querySelectorAll("img");
    await Promise.all(
      Array.from(images).map(
        (img) =>
          new Promise<void>((resolve) => {
            img.setAttribute("crossOrigin", "anonymous");
            if (img.complete && img.naturalWidth !== 0) {
              resolve();
            } else {
              img.onload = () => resolve();
              img.onerror = () => resolve();
            }
          })
      )
    );

    const canvas = await html2canvas(pdfRef.current, {
      scale: 2,
      useCORS: true,
      backgroundColor: "#ffffff",
    });

    const imgData = canvas.toDataURL("image/png");
    const pdfWidth = 210;
    const margin = 5;
    const usableWidth = pdfWidth - margin * 2;
    const pdfHeight = (canvas.height * usableWidth) / canvas.width;

    const pdf = new jsPDF({
      orientation: "p",
      unit: "mm",
      format: [pdfWidth, pdfHeight + 10],
    });

    pdf.addImage(imgData, "PNG", margin, 0, usableWidth, pdfHeight);

    const fileName = selectedAccountDetails
      ? `Bank-Statement-${selectedAccountDetails.accountName}.pdf`
      : `Bank-Statement.pdf`;

    pdf.save(fileName);
  };

  if (loading)
    return (
      <div
        className="insidefrontcontainer"
        style={{ textAlign: "center", padding: "50px" }}
      >
        <Spin size="large" />
        <div>Loading bank statement details...</div>
      </div>
    );

  if (error)
    return (
      <div className="insidefrontcontainer">
        <Alert
          message="Error"
          description={error}
          type="error"
          showIcon
          action={
            <Button size="small" onClick={fetchData}>
              Retry
            </Button>
          }
        />
        <div style={{ marginTop: 20 }}>
          <Button type="primary" onClick={closeDetail}>
            Back
          </Button>
        </div>
      </div>
    );

  return (
    <div className="insidefrontcontainer">
      <div ref={pdfRef}>
        <Card>
          {/* Header Section */}
          {selectedAccountDetails && (
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                borderBottom: "5px solid #167765",
                paddingBottom: "20px",
                marginBottom: "20px",
              }}
            >
              <div style={{ textAlign: "center", flex: 1, minWidth: 200 }}>
                <h2 style={{ color: "#167765", marginBottom: "10px" }}>
                  BANK STATEMENT
                </h2>
                <h3>{selectedAccountDetails.accountName}</h3>
                <h4>Account ID: {selectedAccountDetails.companyAccountId}</h4>
              </div>
            </div>
          )}

          <Divider />

          <h2 style={{ textAlign: "center", marginBottom: 20 }}>
            Account Statement
          </h2>

          {/* Statement Info */}
          <table
            style={{
              width: "100%",
              fontSize: "15px",
              marginBottom: 20,
              borderCollapse: "collapse",
            }}
          >
            <tbody>
              <tr>
                <td
                  style={{
                    width: "50%",
                    padding: "8px",
                    border: "2px solid #000",
                  }}
                >
                  <strong>Date:</strong> {new Date().toLocaleDateString()}
                </td>
                <td
                  style={{
                    width: "50%",
                    padding: "8px",
                    border: "2px solid #000",
                  }}
                >
                  <strong>Account:</strong>{" "}
                  {selectedAccountDetails?.accountName || "N/A"}
                </td>
              </tr>
              <tr>
                <td
                  style={{
                    width: "50%",
                    padding: "8px",
                    border: "2px solid #000",
                  }}
                >
                  <strong>Account ID:</strong>{" "}
                  {selectedAccountDetails?.companyAccountId || "N/A"}
                </td>
                <td
                  style={{
                    width: "50%",
                    padding: "8px",
                    border: "2px solid #000",
                  }}
                >
                  <strong>Current Balance:</strong>{" "}
                  {currentBalance.toLocaleString()}
                </td>
              </tr>
            </tbody>
          </table>

          {/* Account Selection and Search */}
          <div style={{ marginBottom: 20 }}>
            <Row gutter={16}>
              <Col span={12}>
                <Select
                  placeholder="Select Company Account"
                  style={{ width: "100%" }}
                  value={selectedAccount}
                  onChange={handleAccountChange}
                >
                  {companyAccounts.map((account) => (
                    <Option key={account.id} value={account.id}>
                      {account.accountName} - {account.accountNo}
                    </Option>
                  ))}
                </Select>
              </Col>
              <Col span={12}>
                <Input
                  placeholder="Search by narrative"
                  value={searchQuery}
                  onChange={(e) => handleSearch(e.target.value)}
                  allowClear
                  style={{ width: "100%" }}
                />
              </Col>
            </Row>
          </div>

          {/* Statistics */}
          {selectedAccount && filteredStatements.length > 0 && (
            <Row gutter={16} style={{ marginBottom: 20 }}>
              <Col span={6}>
                <Card size="small">
                  <Statistic
                    title="Total Credit"
                    value={totals.totalCredit}
                    precision={2}
                    valueStyle={{ color: "#3f8600" }}
                  />
                </Card>
              </Col>
              <Col span={6}>
                <Card size="small">
                  <Statistic
                    title="Total Debit"
                    value={totals.totalDebit}
                    precision={2}
                    valueStyle={{ color: "#cf1322" }}
                  />
                </Card>
              </Col>
              <Col span={6}>
                <Card size="small">
                  <Statistic
                    title="Current Balance"
                    value={currentBalance}
                    precision={2}
                    valueStyle={{ color: "#1890ff" }}
                  />
                </Card>
              </Col>
              <Col span={6}>
                <Card size="small">
                  <Statistic
                    title="Transactions"
                    value={filteredStatements.length}
                  />
                </Card>
              </Col>
            </Row>
          )}

          {/* Bank Statements Table */}
          {selectedAccount ? (
            filteredStatements.length > 0 ? (
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  fontSize: "15px",
                  marginBottom: 20,
                }}
              >
                <thead style={{ backgroundColor: "#f0f0f0" }}>
                  <tr>
                    <th style={{ border: "2px solid #000", padding: "8px" }}>
                      No
                    </th>
                    <th style={{ border: "2px solid #000", padding: "8px" }}>
                      Date
                    </th>
                    <th style={{ border: "2px solid #000", padding: "8px" }}>
                      Narrative
                    </th>
                    <th style={{ border: "2px solid #000", padding: "8px" }}>
                      Credit Amount
                    </th>
                    <th style={{ border: "2px solid #000", padding: "8px" }}>
                      Debit Amount
                    </th>
                    <th style={{ border: "2px solid #000", padding: "8px" }}>
                      Balance
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredStatements.map((statement, index) => (
                    <tr key={statement.id}>
                      <td
                        style={{
                          border: "2px solid #000",
                          padding: "8px",
                          textAlign: "center",
                        }}
                      >
                        {index + 1}
                      </td>
                      <td
                        style={{
                          border: "2px solid #000",
                          padding: "8px",
                          textAlign: "center",
                        }}
                      >
                        {new Date(statement.dateOfOrder).toLocaleDateString()}
                      </td>
                      <td
                        style={{
                          border: "2px solid #000",
                          padding: "8px",
                        }}
                      >
                        {statement.narriative}
                      </td>
                      <td
                        style={{
                          border: "2px solid #000",
                          padding: "8px",
                          textAlign: "right",
                        }}
                      >
                        {statement.creditAmount > 0
                          ? statement.creditAmount.toLocaleString()
                          : "-"}
                      </td>
                      <td
                        style={{
                          border: "2px solid #000",
                          padding: "8px",
                          textAlign: "right",
                        }}
                      >
                        {statement.debitAmount > 0
                          ? statement.debitAmount.toLocaleString()
                          : "-"}
                      </td>
                      <td
                        style={{
                          border: "2px solid #000",
                          padding: "8px",
                          textAlign: "right",
                          fontWeight: "bold",
                        }}
                      >
                        {statement.balance.toLocaleString()}
                      </td>
                    </tr>
                  ))}
                  {/* Grand Total Row */}
                  <tr>
                    <td
                      colSpan={3}
                      style={{
                        border: "2px solid #000",
                        padding: "8px",
                        fontWeight: "bold",
                        textAlign: "right",
                      }}
                    >
                      Grand Total
                    </td>
                    <td
                      style={{
                        border: "2px solid #000",
                        padding: "8px",
                        textAlign: "right",
                        fontWeight: "bold",
                      }}
                    >
                      {totals.totalCredit.toLocaleString()}
                    </td>
                    <td
                      style={{
                        border: "2px solid #000",
                        padding: "8px",
                        textAlign: "right",
                        fontWeight: "bold",
                      }}
                    >
                      {totals.totalDebit.toLocaleString()}
                    </td>
                    <td
                      style={{
                        border: "2px solid #000",
                        padding: "8px",
                        textAlign: "right",
                        fontWeight: "bold",
                      }}
                    >
                      {currentBalance.toLocaleString()}
                    </td>
                  </tr>
                </tbody>
              </table>
            ) : (
              <div
                style={{ textAlign: "center", padding: "40px", color: "#999" }}
              >
                <h3>No bank statements found</h3>
                <p>No transactions available for the selected account.</p>
              </div>
            )
          ) : (
            <div
              style={{ textAlign: "center", padding: "40px", color: "#999" }}
            >
              <h3>Select an Account</h3>
              <p>Please select a company account to view bank statements.</p>
            </div>
          )}
        </Card>
      </div>

      {/* Action Buttons */}
      <div style={{ marginTop: 20, textAlign: "center" }}>
        <Button
          type="primary"
          onClick={generatePdf}
          style={{ marginRight: 10 }}
          disabled={!selectedAccount || filteredStatements.length === 0}
        >
          Download PDF
        </Button>
        <Button onClick={closeDetail}>Back</Button>
      </div>
    </div>
  );
};

const mapStateToProps = (state: any) => ({
  // You'll need to map the bank statements from Redux state since the action doesn't return data
  bankStatements: state.bankStatement.entities
    ? Object.values(state.bankStatement.entities)
    : [],
});

export default connect(mapStateToProps, {
  fetchBankStatementByCompanyAccountId:
    actionBankStatementCreators.fetchBankStatementByCompanyAccountId,
  fetchAllCompanyAccounts: actionCompanyAccountCreators.fetchCompanyAccount,
})(BankStatementDetail);
