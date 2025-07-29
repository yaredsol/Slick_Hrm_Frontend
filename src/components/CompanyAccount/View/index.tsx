import React, { useState, useEffect, useRef } from "react";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/companyaccountActions";
import {
  Card,
  Table,
  Button,
  Input,
  Space,
  notification,
  Dropdown,
  Modal,
} from "antd";
import {
  CloseCircleOutlined,
  SearchOutlined,
  DownOutlined,
  FilePdfOutlined,
  FileExcelOutlined,
  PlusOutlined,
  EditOutlined,
  InfoCircleOutlined,
  DeleteOutlined,
  PrinterOutlined,
  RestOutlined,
} from "@ant-design/icons";
import { CollectionQuery } from "../../../shared/models/collection-query.model";
import CreateCompanyAccount from "../Create";
import CompanyAccountRecovery from "../Recovery";
import DetailCompanyAccount from "../Detail";
import type { MenuProps } from "antd";
import { COMPANY_ACCOUNT } from "../../../state/actions/actioncompanyaccount";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { CSVLink } from "react-csv";

interface CompanyAccountExtended extends COMPANY_ACCOUNT {
  ID: string;
}

interface NotifyState {
  isOpen: boolean;
  message: string;
  type: "success" | "error" | "info" | "warning";
}

interface ConfirmDialog {
  isOpen: boolean;
  title: string;
  subTitle: string;
  onConfirm?: () => void;
}

interface CompanyAccountProps {
  entities: Record<string, COMPANY_ACCOUNT>;
  activeIds: string[];
  loading: boolean;
  totalCount: number;
  trashCount: number;
  fetchTrashCount: (onSuccess: () => void, onError: (error: any) => void) => void;
  fetchAllCompanyAccounts: (
    success: () => void,
    error: (error: any) => void,
    request: CollectionQuery
  ) => void;
  deleteCompanyAccount: (
    id: string,
    success: () => void,
    error: (error: any) => void
  ) => void;
  multiSoftDeleteCompanyAccounts: (
    ids: string[],
    success: () => void,
    error: (error: any) => void
  ) => void;
}

const CompanyAccountList: React.FC<CompanyAccountProps> = ({
  entities,
  activeIds,
  loading,
  totalCount,
  fetchTrashCount,
  trashCount,
  fetchAllCompanyAccounts,
  deleteCompanyAccount,
  multiSoftDeleteCompanyAccounts,
}) => {
  const [pageSize, setPageSize] = useState(10);
  const [pageNumber, setPageNumber] = useState(1);
  const [viewMode, setViewMode] = useState<
    "list" | "new" | "edit" | "detail" | "recover"
  >("list");
  const tableRef = useRef<HTMLDivElement>(null);
  const [selectedAccount, setSelectedAccount] = useState<CompanyAccountExtended | null>(null);
  const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>([]);
  const [request, setRequest] = useState<CollectionQuery>({
    pageNumber: 1,
    pageSize: 10,
    filters: [],
  });
  const [notify, setNotify] = useState<NotifyState>({
    isOpen: false,
    message: "",
    type: "info",
  });
  const [confirmDialog, setConfirmDialog] = useState<ConfirmDialog>({
    isOpen: false,
    title: "",
    subTitle: "",
  });
  const [searchQuery, setSearchQuery] = useState("");
  const [api, contextHolder] = notification.useNotification();
  const csvLinkRef = useRef<any>(null);

  const dataSource = activeIds
    .map((id) => ({ ...entities[id], ID: id }))
    .filter((account) => {
      if (!searchQuery) return true;
      return (
        account.AccountName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        account.BankAccountNumber.toLowerCase().includes(searchQuery.toLowerCase())
      );
    });

  const refreshData = () => {
    fetchAllCompanyAccounts(onFetchAllSuccess, onFetchAllError, request);
    fetchTrashCount(
      () => {},
      (error) => {
        setNotify({
          isOpen: true,
          message: error || "Failed to fetch trash count",
          type: "error",
        });
      }
    );
  };

  useEffect(() => {
    refreshData();
  }, [request, fetchTrashCount]);

  useEffect(() => {
    if (notify.isOpen) {
      api[notify.type]({
        message: notify.message,
        placement: "topRight",
        duration: 4.5,
      });
      setNotify((prev) => ({ ...prev, isOpen: false }));
    }
  }, [notify, api]);

  const handleExportPdf = () => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text("Company Accounts List", 14, 15);
    const headers = [["Account Name", "Bank Account Number"]];
    const data = dataSource.map((item) => [item.AccountName, item.BankAccountNumber]);
    autoTable(doc, {
      head: headers,
      body: data,
      startY: 25,
      theme: "grid",
      headStyles: {
        fillColor: [22, 160, 133],
        textColor: 255,
        fontStyle: "bold",
      },
      styles: {
        fontSize: 10,
        cellPadding: 3,
        overflow: "linebreak",
      },
      columnStyles: {
        0: { cellWidth: "auto" },
        1: { cellWidth: "auto" },
      },
    });
    doc.save("company-accounts-list.pdf");
  };

  const handleExportCsv = () => {
    if (csvLinkRef.current) {
      csvLinkRef.current.link.click();
    }
  };

  const handlePrint = () => {
    const printStyles = `
    <style>
      @page { size: auto; margin: 5mm; }
      body { margin: 0; padding: 20px; }
      h1 { text-align: center; margin-bottom: 20px; }
      table { width: 100%; border-collapse: collapse; }
      th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
      th { background-color: #f2f2f2; font-weight: bold; }
      .no-print { display: none; }
    </style>
  `;
    const currentData = dataSource.map((item) => [
      item.AccountName,
      item.BankAccountNumber,
    ]);
    const printContent = `
    <html>
      <head>
        <title>Company Accounts List</title>
        ${printStyles}
      </head>
      <body>
        <h1>Company Accounts List</h1>
        <table>
          <thead>
            <tr>
              <th>Account Name</th>
              <th>Bank Account Number</th>
            </tr>
          </thead>
          <tbody>
            ${currentData
              .map(
                (row) => `
              <tr>
                <td>${row[0]}</td>
                <td>${row[1]}</td>
              </tr>
            `
              )
              .join("")}
          </tbody>
        </table>
      </body>
    </html>
  `;
    const iframe = document.createElement("iframe");
    iframe.style.position = "fixed";
    iframe.style.right = "0";
    iframe.style.bottom = "0";
    iframe.style.width = "0";
    iframe.style.height = "0";
    iframe.style.border = "0";
    iframe.onload = () => {
      setTimeout(() => {
        iframe.contentWindow?.focus();
        iframe.contentWindow?.print();
        document.body.removeChild(iframe);
      }, 300);
    };
    document.body.appendChild(iframe);
    iframe.contentDocument?.open();
    iframe.contentDocument?.write(printContent);
    iframe.contentDocument?.close();
  };

  const csvData = dataSource.map((item) => ({
    accountName: item.AccountName,
    bankAccountNumber: item.BankAccountNumber,
    bankName: item.BankName,
  }));

  const csvHeaders = [
    { label: "Account Name", key: "accountName" },
    { label: "Bank Account Number", key: "bankAccountNumber" },
    { label: "Bank Name", key: "bankName" },
  ];

  const onSearch = (query: string) => {
    setSearchQuery(query);
    setRequest((prev) => ({
      ...prev,
      pageNumber: 1,
    }));
  };

  const DeleteSuccess = () => {
    setSelectedRowKeys([]);
    refreshData();
    setNotify({
      isOpen: true,
      message: "Success Alert: Account is successfully Deleted!",
      type: "success",
    });
  };

  const DeleteError = (action: any) => {
    setNotify({
      isOpen: true,
      message: action?.message || "Failed to delete account",
      type: "error",
    });
  };

  const onDelete = (id: string) => {
    setConfirmDialog({
      isOpen: false,
      title: "",
      subTitle: "",
    });
    deleteCompanyAccount(id, DeleteSuccess, DeleteError);
  };

  const onBulkDelete = () => {
    if (selectedRowKeys.length === 0) return;
    setConfirmDialog({
      isOpen: false,
      title: "",
      subTitle: "",
    });
    multiSoftDeleteCompanyAccounts(selectedRowKeys, DeleteSuccess, DeleteError);
  };

  const showDeleteConfirm = (id: string) => {
    setConfirmDialog({
      isOpen: true,
      title: "Are you sure you want to delete this account?",
      subTitle:
        "The data will be in trash for 45 Days and can be recovered and can be restored",
      onConfirm: () => onDelete(id),
    });
  };

  const showBulkDeleteConfirm = () => {
    if (selectedRowKeys.length === 0) return;
    setConfirmDialog({
      isOpen: true,
      title: `Are you sure you want to delete ${selectedRowKeys.length} selected accounts?`,
      subTitle:
        "The data will be in trash for 45 Days and can be recovered and can be restored",
      onConfirm: () => onBulkDelete(),
    });
  };

  const onFetchAllSuccess = () => {};

  const onFetchAllError = (error: any) => {
    setNotify({
      isOpen: true,
      message: error?.message || "Failed to fetch accounts",
      type: "error",
    });
  };

  const columns = [
    {
      title: "Account Name",
      dataIndex: "AccountName",
      key: "AccountName",
      sorter: (a: CompanyAccountExtended, b: CompanyAccountExtended) =>
        a.AccountName.localeCompare(b.AccountName),
    },
    {
      title: "Bank Account Number",
      dataIndex: "BankAccountNumber",
      key: "BankAccountNumber",
      sorter: (a: CompanyAccountExtended, b: CompanyAccountExtended) =>
        a.BankAccountNumber.localeCompare(b.BankAccountNumber),
    },
    {
      title: "Bank Name",
      dataIndex: "BankName",
      key: "BankName",
      sorter: (a: CompanyAccountExtended, b: CompanyAccountExtended) =>
        (a.BankName || "").localeCompare(b.BankName || ""),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_: any, record: CompanyAccountExtended) => (
        <Space size="middle">
          <Button
            type="text"
            icon={<EditOutlined />}
            onClick={(e) => {
              e.stopPropagation();
              setSelectedAccount(record);
              setViewMode("edit");
            }}
          />
          <Button
            type="text"
            icon={<InfoCircleOutlined />}
            onClick={(e) => {
              e.stopPropagation();
              setSelectedAccount(record);
              setViewMode("detail");
            }}
          />
          <Button
            type="text"
            danger
            icon={<DeleteOutlined />}
            onClick={(e) => {
              e.stopPropagation();
              showDeleteConfirm(record.ID);
            }}
          />
        </Space>
      ),
    },
  ];

  const onSelectChange = (newSelectedRowKeys: React.Key[]) => {
    setSelectedRowKeys(newSelectedRowKeys.map(String));
  };

  const rowSelection = {
    selectedRowKeys,
    onChange: onSelectChange,
  };

  const exportMenuItems: MenuProps["items"] = [
    {
      key: "pdf",
      label: "Export as PDF",
      icon: <FilePdfOutlined />,
      onClick: handleExportPdf,
    },
    {
      key: "csv",
      label: "Export as CSV",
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

      <CSVLink
        ref={csvLinkRef}
        data={csvData}
        headers={csvHeaders}
        filename="company-accounts-list.csv"
        className="hidden-csv-link"
        style={{ display: "none" }}
        target="_blank"
      />

      <Modal
        title={confirmDialog.title}
        open={confirmDialog.isOpen}
        onOk={confirmDialog.onConfirm}
        onCancel={() =>
          setConfirmDialog({ isOpen: false, title: "", subTitle: "" })
        }
        okText="Yes, delete it"
        okType="danger"
        cancelText="No, cancel"
      >
        <p>{confirmDialog.subTitle}</p>
      </Modal>

      <Card
        title="Company Accounts"
        extra={
          viewMode !== "list" ? (
            <Button
              type="text"
              icon={<CloseCircleOutlined />}
              onClick={() => setViewMode("list")}
            />
          ) : (
            <Space>
              <Dropdown menu={{ items: exportMenuItems }} trigger={["click"]}>
                <Button>
                  Export <DownOutlined />
                </Button>
              </Dropdown>
              <Button
                type="primary"
                icon={<PlusOutlined />}
                onClick={() => {
                  setSelectedAccount(null);
                  setViewMode("new");
                }}
              >
                Create Account
              </Button>
              {selectedRowKeys.length > 0 && (
                <Button type="primary" danger onClick={showBulkDeleteConfirm}>
                  Delete Selected ({selectedRowKeys.length})
                </Button>
              )}
              <Button
                type="primary"
                icon={<RestOutlined />}
                onClick={() => {
                  setViewMode("recover");
                }}
              >
                Trash({trashCount ?? 0})
              </Button>
            </Space>
          )
        }
      >
        {viewMode === "list" && (
          <>
            <Input
              placeholder="Search by account name or bank number"
              prefix={<SearchOutlined />}
              onChange={(e) => onSearch(e.target.value)}
              style={{ marginBottom: 16, width: 300 }}
              allowClear
            />
            <div ref={tableRef}>
              <Table
                loading={loading}
                rowKey="ID"
                size="small"
                dataSource={dataSource}
                columns={columns}
                pagination={{
                  current: pageNumber,
                  pageSize: pageSize,
                  total: totalCount,
                  showTotal: (total, range) =>
                    `${range[0]}-${range[1]} of ${total} accounts`,
                  onChange: (page, size) => {
                    setPageNumber(page);
                    setPageSize(size);
                    setRequest((prev) => ({
                      ...prev,
                      pageNumber: page,
                      pageSize: size,
                    }));
                  },
                  showSizeChanger: true,
                  pageSizeOptions: ["10", "20", "50", "100"],
                }}
                rowSelection={rowSelection}
                locale={{ emptyText: "No accounts found" }}
              />
            </div>
          </>
        )}
        {viewMode === "new" && (
          <CreateCompanyAccount
            closeedit={() => setViewMode("list")}
            viewMode={viewMode}
            onSuccess={() => {
              refreshData();
              setNotify({
                isOpen: true,
                message: "Account created successfully!",
                type: "success",
              });
            }}
          />
        )}
        {viewMode === "edit" && selectedAccount && (
          <CreateCompanyAccount
            closeedit={() => setViewMode("list")}
            viewMode={viewMode}
            selectedAccount={selectedAccount}
            onSuccess={() => {
              refreshData();
              setNotify({
                isOpen: true,
                message: "Account updated successfully!",
                type: "success",
              });
            }}
          />
        )}
        {viewMode === "detail" && selectedAccount && (
          <DetailCompanyAccount
            closeedit={() => setViewMode("list")}
            viewMode={viewMode}
            selectedAccount={selectedAccount}
          />
        )}
        {viewMode === "recover" && (
          <CompanyAccountRecovery
            closeedit={() => setViewMode("list")}
            viewMode="recover"
            onSuccess={() => {
              refreshData();
            }}
          />
        )}
      </Card>
    </div>
  );
};

const mapStateToProps = (state: any) => ({
  entities: state.COMPANYACCOUNT_REDUCER.entities,
  activeIds: state.COMPANYACCOUNT_REDUCER.activeIds,
  loading: state.COMPANYACCOUNT_REDUCER.loading,
  totalCount: state.COMPANYACCOUNT_REDUCER.totalCount,
  trashCount: state.COMPANYACCOUNT_REDUCER.trashCount,
});

const mapActionsToProps = {
  fetchAllCompanyAccounts: actionCreators.fetchAllCompanyAccounts,
  deleteCompanyAccount: actionCreators.deleteCompanyAccount,
  multiSoftDeleteCompanyAccounts: actionCreators.multiSoftDeleteCompanyAccounts,
  fetchTrashCount: actionCreators.fetchCompanyAccountTrashCount,
};

export default connect(mapStateToProps, mapActionsToProps)(CompanyAccountList);