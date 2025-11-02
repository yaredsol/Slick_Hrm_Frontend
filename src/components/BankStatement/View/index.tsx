import React, { useEffect, useState, useRef } from "react";
import { connect } from "react-redux";
import * as actionCompanyAccountCreators from "../../../state/actionCreators/companyaccountActions";
import * as actionBankStatementCreators from "../../../state/actionCreators/bankstatementActions";
import {
  Breadcrumb,
  Card,
  Select,
  Spin,
  Button,
  Table,
  Space,
  notification,
  Input,
  Dropdown,
} from "antd";
import {
  HomeOutlined,
  SearchOutlined,
  DownOutlined,
  FilePdfOutlined,
  FileExcelOutlined,
  PrinterOutlined,
} from "@ant-design/icons";
import { CSVLink } from "react-csv";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { useNavigate } from "react-router-dom";

const { Option } = Select;

interface BankStatement {
  id: string;
  accountName: string;
  narriative: string;
  dateOfOrder: string;
  debitAmount: number;
  creditAmount: number;
  balance: number;
}

interface CompanyAccount {
  id: string;
  accountName: string;
  accountNo: string;
}

interface BankStatementSelectorProps {
  fetchAllCompanyAccounts: (
    onSuccess: (data: CompanyAccount[]) => void,
    onError: (...args: any[]) => void
  ) => Promise<void>;

  fetchBankStatementByCompanyAccountId: (
    companyAccountId: string,
    onSuccess: (data: BankStatement[]) => void,
    onError: (...args: any[]) => void
  ) => Promise<void>;
}

// Helper function to format numbers with commas
const formatAmount = (amount: number | undefined) =>
  amount !== undefined ? amount.toLocaleString("en-US") : "";

const BankStatementSelector: React.FC<BankStatementSelectorProps> = ({
  fetchAllCompanyAccounts,
  fetchBankStatementByCompanyAccountId,
}) => {
  const navigate = useNavigate();
  const [api, contextHolder] = notification.useNotification();
  const [companyAccounts, setCompanyAccounts] = useState<CompanyAccount[]>([]);
  const [selectedAccountId, setSelectedAccountId] = useState<string | null>(
    null
  );
  const [selectedAccount, setSelectedAccount] = useState<CompanyAccount | null>(
    null
  );
  const [loadingAccounts, setLoadingAccounts] = useState<boolean>(true);
  const [loadingStatement, setLoadingStatement] = useState<boolean>(false);
  const [bankStatements, setBankStatements] = useState<BankStatement[]>([]);
  const [searchQuery, setSearchQuery] = useState("");

  const [pageNumber, setPageNumber] = useState(1);
  const [pageSize, setPageSize] = useState(20);

  const csvLinkRef = useRef<any>(null);

  useEffect(() => {
    setLoadingAccounts(true);
    fetchAllCompanyAccounts(
      (data) => {
        setCompanyAccounts(data);
        setLoadingAccounts(false);
      },
      (error) => {
        setLoadingAccounts(false);
        api.error({
          message: "Error fetching accounts",
          description: error?.message || "Unable to load company accounts.",
        });
      }
    );
  }, [fetchAllCompanyAccounts]);

  const handleSubmit = () => {
    if (!selectedAccountId) return;

    const account =
      companyAccounts.find((acc) => acc.id === selectedAccountId) || null;
    setSelectedAccount(account);

    setLoadingStatement(true);
    fetchBankStatementByCompanyAccountId(
      selectedAccountId,
      (data) => {
        setBankStatements(data);
        setLoadingStatement(false);
        api.success({
          message: "Success",
          description: `Fetched bank statements.`,
        });
      },
      (error) => {
        setLoadingStatement(false);
        api.error({
          message: "Error fetching bank statements",
          description: error?.message || "Something went wrong.",
        });
      }
    );
  };

  const filteredStatements = bankStatements.filter(
    (stmt) =>
      stmt.narriative.toLowerCase().includes(searchQuery.toLowerCase()) ||
      stmt.dateOfOrder.includes(searchQuery)
  );

  const getBreadcrumbItems = () => [
    {
      title: (
        <>
          <HomeOutlined style={{ marginRight: 4 }} />
          Home
        </>
      ),
      onClick: () => navigate("/dashboard"),
    },
    { title: "Bank Statements" },
  ];

  // Table columns with formatted numbers
  const columns = [
    { title: "Date", dataIndex: "dateOfOrder", key: "dateOfOrder" },
    { title: "Narrative", dataIndex: "narriative", key: "narriative" },
    {
      title: "Debit Amount",
      dataIndex: "debitAmount",
      key: "debitAmount",
      render: (value: number) => formatAmount(value),
    },
    {
      title: "Credit Amount",
      dataIndex: "creditAmount",
      key: "creditAmount",
      render: (value: number) => formatAmount(value),
    },
    {
      title: "Balance",
      dataIndex: "balance",
      key: "balance",
      render: (value: number) => formatAmount(value),
    },
  ];

  const csvData = filteredStatements.map((item) => ({
    accountName: selectedAccount?.accountName,
    accountNo: selectedAccount?.accountNo,
    dateOfOrder: item.dateOfOrder,
    narriative: item.narriative,
    debitAmount: formatAmount(item.debitAmount),
    creditAmount: formatAmount(item.creditAmount),
    balance: formatAmount(item.balance),
  }));

  const csvHeaders = [
    { label: "Account Name", key: "accountName" },
    { label: "Account No", key: "accountNo" },
    { label: "Date", key: "dateOfOrder" },
    { label: "Narrative", key: "narriative" },
    { label: "Debit Amount", key: "debitAmount" },
    { label: "Credit Amount", key: "creditAmount" },
    { label: "Balance", key: "balance" },
  ];

  const handleExportPdf = () => {
    const doc = new jsPDF();
    let startY = 15;

    if (selectedAccount) {
      doc.setFontSize(12); // normal font
      doc.text(`Account Name: ${selectedAccount.accountName}`, 14, startY);
      startY += 7;
      doc.text(`Account No: ${selectedAccount.accountNo}`, 14, startY);
      startY += 10;
    }

    doc.setFontSize(16);
    doc.text("Bank Statements", 14, startY);
    startY += 8;

    const headers = [["Date", "Narrative", "Debit", "Credit", "Balance"]];
    const data = filteredStatements.map((stmt) => [
      stmt.dateOfOrder,
      stmt.narriative,
      formatAmount(stmt.debitAmount),
      formatAmount(stmt.creditAmount),
      formatAmount(stmt.balance),
    ]);

    autoTable(doc, {
      head: headers,
      body: data,
      startY,
      headStyles: { fillColor: [255, 0, 0] }, // red header
      styles: { fontSize: 10 },
    });

    doc.save("bank-statements.pdf");
  };

  const handleExportCsv = () => {
    if (csvLinkRef.current) csvLinkRef.current.link.click();
  };

  const handlePrint = () => {
    const accountInfoHtml = selectedAccount
      ? `<div><strong>Account Name:</strong> ${selectedAccount.accountName} | <strong>Account No:</strong> ${selectedAccount.accountNo}</div><br/>`
      : "";

    const printContent = `
      <html>
        <head><title>Bank Statements</title></head>
        <body>
          <h1>Bank Statements</h1>
          ${accountInfoHtml}
          <table border="1" cellspacing="0" cellpadding="5">
            <thead>
              <tr>
                <th>Date</th><th>Narrative</th><th>Debit</th><th>Credit</th><th>Balance</th>
              </tr>
            </thead>
            <tbody>
              ${filteredStatements
                .map(
                  (stmt) => `
                  <tr>
                    <td>${stmt.dateOfOrder}</td>
                    <td>${stmt.narriative}</td>
                    <td>${formatAmount(stmt.debitAmount)}</td>
                    <td>${formatAmount(stmt.creditAmount)}</td>
                    <td>${formatAmount(stmt.balance)}</td>
                  </tr>`
                )
                .join("")}
            </tbody>
          </table>
        </body>
      </html>
    `;
    const iframe = document.createElement("iframe");
    document.body.appendChild(iframe);
    iframe.contentDocument?.open();
    iframe.contentDocument?.write(printContent);
    iframe.contentDocument?.close();
    iframe.contentWindow?.focus();
    iframe.contentWindow?.print();
    document.body.removeChild(iframe);
  };

  const exportMenuItems = [
    {
      key: "pdf",
      label: "Export PDF",
      icon: <FilePdfOutlined />,
      onClick: handleExportPdf,
    },
    {
      key: "csv",
      label: "Export CSV",
      icon: <FileExcelOutlined />,
      onClick: handleExportCsv,
    },
    {
      key: "print",
      label: "Print",
      icon: <PrinterOutlined />,
      onClick: handlePrint,
    },
  ];

  return (
    <div className="appcontainer">
      {contextHolder}

      <Breadcrumb
        items={getBreadcrumbItems()}
        style={{ cursor: "pointer", marginBottom: 16 }}
      />

      <CSVLink
        ref={csvLinkRef}
        data={csvData}
        headers={csvHeaders}
        filename="bank-statements.csv"
        style={{ display: "none" }}
      />

      <Card
        title={
          <div style={{ fontSize: "16px", fontWeight: "bold" }}>
            BANK STATEMENTS
          </div>
        }
        extra={
          <Space>
            <Dropdown menu={{ items: exportMenuItems }} trigger={["click"]}>
              <Button>
                Export <DownOutlined />
              </Button>
            </Dropdown>
          </Space>
        }
      >
        {loadingAccounts ? (
          <div style={{ textAlign: "center", padding: 40 }}>
            <Spin size="large" />
            <div>Loading accounts...</div>
          </div>
        ) : (
          <>
            <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
              <Select
                placeholder="Select a company account"
                style={{ minWidth: 300 }}
                onChange={(value) => setSelectedAccountId(value)}
                value={selectedAccountId || undefined}
              >
                {companyAccounts.map((acc) => (
                  <Option key={acc.id} value={acc.id}>
                    {acc.accountName} - {acc.accountNo}
                  </Option>
                ))}
              </Select>

              <Button
                type="primary"
                disabled={!selectedAccountId || loadingStatement}
                onClick={handleSubmit}
                loading={loadingStatement}
              >
                Submit
              </Button>
            </div>

            {selectedAccount && (
              <div style={{ marginBottom: 16, fontWeight: "bold" }}>
                Account Name: {selectedAccount.accountName} | Account No:{" "}
                {selectedAccount.accountNo}
              </div>
            )}

            {bankStatements.length > 0 && (
              <>
                <Input
                  placeholder="Search by narrative or date"
                  prefix={<SearchOutlined />}
                  allowClear
                  style={{ marginBottom: 16, width: 300 }}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />

                <Table
                  rowKey="id"
                  size="small"
                  dataSource={filteredStatements}
                  columns={columns}
                  pagination={{
                    current: pageNumber,
                    pageSize: pageSize,
                    total: filteredStatements.length,
                    showTotal: (total, range) =>
                      `${range[0]}-${range[1]} of ${total} statements`,
                    onChange: (page, size) => {
                      setPageNumber(page);
                      setPageSize(size);
                    },
                    showSizeChanger: true,
                    pageSizeOptions: ["10", "20", "50"],
                  }}
                />
              </>
            )}
          </>
        )}
      </Card>
    </div>
  );
};

export default connect(null, {
  fetchAllCompanyAccounts: actionCompanyAccountCreators.fetchCompanyAccount,
  fetchBankStatementByCompanyAccountId:
    actionBankStatementCreators.fetchBankStatementByCompanyAccountId,
})(BankStatementSelector);
