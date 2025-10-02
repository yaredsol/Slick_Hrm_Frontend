import React, { useState, useEffect, useRef } from "react";
import { connect } from "react-redux";
import { Tooltip, Breadcrumb } from "antd";
import { useNavigate } from "react-router-dom";
import "../../../asset/main.css";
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
  HomeOutlined,
} from "@ant-design/icons";
import { CollectionQuery } from "../../../shared/models/collection-query.model";
import CreateCompanyAccount from "../Create";
import Recovery from "../Recovery";
import DetailCompanyAccount from "../Detail";
import type { MenuProps } from "antd";
import { COMPANY_ACCOUNT } from "../../../state/actions/actioncompanyaccount";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { CSVLink } from "react-csv";

interface CompanyAccount extends COMPANY_ACCOUNT {
  id: string;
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
  fetchCount: (onSuccess: () => void, onError: (error: any) => void) => void;
  fetchAllCompanyAccounts: (
    success: () => void,
    error: (error: any) => void,
    request: CollectionQuery
  ) => void;
  Delete: (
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

const CompanyAccount: React.FC<CompanyAccountProps> = ({
  entities,
  activeIds,
  loading,
  totalCount,
  fetchCount,
  trashCount,
  fetchAllCompanyAccounts,
  Delete,
  multiSoftDeleteCompanyAccounts,
}) => {
  const [pageSize, setPageSize] = useState(10);
  const [pageNumber, setPageNumber] = useState(1);
  const [viewMode, setViewMode] = useState<
    "list" | "new" | "edit" | "detail" | "recover"
  >("list");
  const tableRef = useRef<HTMLDivElement>(null);
  const [selectedCompanyAccount, setSelectedCompanyAccount] = useState<CompanyAccount | null>(null);
  const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>([]);
  const [request, setRequest] = useState<CollectionQuery>({
    pageNumber: 1,
    pageSize: 10,
    // filters: [],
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
  const navigate = useNavigate();

  const dataSource = activeIds
    .map((id) => ({ ...entities[id], id }))
    .filter((account) => {
      if (!searchQuery) return true;
      return (
        account.accountName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        account.bankName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        account.bankAccountNumber.toLowerCase().includes(searchQuery.toLowerCase ()) ||
        (account.companyName &&
        account.companyName!.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    });

  const refreshData = () => {
    fetchAllCompanyAccounts(onFetchAllSuccess, onFetchAllError, request);
    fetchCount(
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
  }, [request, fetchCount]);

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
    const headers = [["Account Name", "Bank Name", "Account Number", "Company Name "]];
     const data: string[][] = dataSource.map((item) => [
    item.accountName,
    item.bankName,
    item.bankAccountNumber,
    item.companyName || "",
  ]);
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
        2: { cellWidth: "auto" },
        3: { cellWidth: "auto" },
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
      item.accountName,
      item.bankName,
      item.bankAccountNumber,
      item.companyName || " ",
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
              <th>Bank Name</th>
              <th>Account Number</th>
              <th>Company</th>
            </tr>
          </thead>
          <tbody>
            ${currentData
              .map(
                (row) => `
              <tr>
                <td>${row[0]}</td>
                <td>${row[1]}</td>
                <td>${row[2]}</td>
                <td>${row[3]}</td>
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
        if (document.body.contains(iframe)) {
      document.body.removeChild(iframe);
    }
  }, 300);
    };
    document.body.appendChild(iframe);
    iframe.contentDocument?.open();
    iframe.contentDocument?.write(printContent);
    iframe.contentDocument?.close();
  };

  const csvData = dataSource.map((item) => ({
    accountName: item.accountName,
    bankName: item.bankName,
    bankAccountNumber: item.bankAccountNumber,
    companyName: item.companyName,
  }));

  const csvHeaders = [
    { label: "Account Name", key: "accountName" },
    { label: "Bank Name", key: "bankName" },
    { label: "Bank Account Number", key: "bankAccountNumber" },
    { label: "Company Name", key: "companyName" },
  ];

  const onSearch = (query: string) => {
    setSearchQuery(query);
    // setRequest((prev) => ({
    //   ...prev,
    //   pageNumber: 1,
    // }));
  };

  const DeleteSuccess = () => {
    setSelectedRowKeys([]);
    refreshData();
    setNotify({
      isOpen: true,
      message: "Success Alert: Company Account is successfully Deleted!",
      type: "success",
    });
  };

  const DeleteError = (action: any) => {
    setNotify({
      isOpen: true,
      message: action?.message || "Failed to delete company account",
      type: "error",
    });
  };

  const onDelete = (id: string) => {
    setConfirmDialog({
      isOpen: false,
      title: "",
      subTitle: "",
    });
    Delete(id, DeleteSuccess, DeleteError);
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
      title: "Are you sure you want to delete this company account?",
      subTitle:
        "The data will be in trash for 45 Days and can be recovered and can be restored",
      onConfirm: () => onDelete(id),
    });
  };

  const showBulkDeleteConfirm = () => {
    if (selectedRowKeys.length === 0) return;
    setConfirmDialog({
      isOpen: true,
      title: `Are you sure you want to delete ${selectedRowKeys.length} selected company accounts?`,
      subTitle:
        "The data will be in trash for 45 Days and can be recovered and can be restored",
      onConfirm: () => onBulkDelete(),
    });
  };

  const onFetchAllSuccess = () => {};

  const onFetchAllError = (error: any) => {
    setNotify({
      isOpen: true,
      message: error?.message || "Failed to fetch company accounts",
      type: "error",
    });
  };

  const columns = [
    {
      title: "Account Name",
      dataIndex: "accountName",
      key: "accountName",
      sorter: (a: CompanyAccount, b: CompanyAccount) =>
        a.accountName.localeCompare(b.accountName),
    },
    {
      title: "Bank Name",
      dataIndex: "bankName",
      key: "bankName",
      sorter: (a: CompanyAccount, b: CompanyAccount) =>
        a.bankName.localeCompare(b.bankName),
    },
    {
      title: "Account Number",
      dataIndex: "bankAccountNumber",
      key: "bankAccountNumber",
      sorter: (a: CompanyAccount, b: CompanyAccount) =>
        a.bankAccountNumber.localeCompare(b.bankAccountNumber),
    },
    {
     title: "Company Name",
      dataIndex: "companyName",
      key: "companyName",
      sorter: (a:CompanyAccount, b: CompanyAccount) =>
        (a.companyName || "").localeCompare(b.companyName || ""),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_: any, record: CompanyAccount) => (
        <Space size="middle">
          <Tooltip title="Edit">
            <Button
              type="text"
              icon={<EditOutlined />}
              onClick={(e) => {
                e.stopPropagation();
                setSelectedCompanyAccount(record);
                setViewMode("edit");
              }}
            />
          </Tooltip>
          
          <Tooltip title="Detail">
            <Button
              type="text"
              icon={<InfoCircleOutlined />}
              onClick={(e) => {
                e.stopPropagation();
                setSelectedCompanyAccount(record);
                setViewMode("detail");
              }}
            />
          </Tooltip>

          <Tooltip title="Delete">
            <Button
              type="text"
              danger
              icon={<DeleteOutlined />}
              onClick={(e) => {
                e.stopPropagation();
                showDeleteConfirm(record.id);
              }}
            />
          </Tooltip>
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

  const getBreadcrumbItems = () => {
    const baseItems = [
      {
        title: (
          <>
            <HomeOutlined />
            <span>Home</span>
          </>
        ),
        onClick: () => navigate("/dashboard"),
      },
      {
        title: "Company Accounts",
        onClick: () => setViewMode("list"),
      },
    ];

    switch (viewMode) {
      case "new":
        return [
          ...baseItems,
          {
            title: "Create New Company Account",
          },
        ];
      case "edit":
        return [
          ...baseItems,
          {
            title: `Edit Company Account`,
          },
        ];
      case "detail":
        return [
          ...baseItems,
          {
            title: `Company Account Details`,
          },
        ];
      case "recover":
        return [
          ...baseItems,
          {
            title: "Trash Recovery",
          },
        ];
      default:
        return baseItems;
    }
  };

  return (
    <div className="appcontainer">
      {contextHolder}
      <Breadcrumb 
        items={getBreadcrumbItems() as any}
        style={{ cursor: 'pointer' }}
      />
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
              className="text-red-500 hover:text-red-700"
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
                  setSelectedCompanyAccount(null);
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
                Trash ({trashCount ?? 0})
              </Button>
            </Space>
          )
        }
      >
        {viewMode === "list" && (
          <>
            <Input
              placeholder="Search by account name, bank name, or account number"
              prefix={<SearchOutlined />}
              onChange={(e) => onSearch(e.target.value)}
              style={{ marginBottom: 16, width: 300 }}
              allowClear
            />
            <div ref={tableRef}>
              <Table
                loading={loading}
                rowKey="id"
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
                locale={{ emptyText: "No company accounts found" }}
                className="w-full"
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
                message: "Company account created successfully!",
                type: "success",
              });
            }}
          />
        )}
        {viewMode === "edit" && selectedCompanyAccount && (
          <CreateCompanyAccount
            closeedit={() => setViewMode("list")}
            viewMode={viewMode}
            selectedCompanyAccount={selectedCompanyAccount}
            onSuccess={() => {
              refreshData();
              setNotify({
                isOpen: true,
                message: "Company account updated successfully!",
                type: "success",
              });
            }}
          />
        )}
        {viewMode === "detail" && selectedCompanyAccount && (
          <DetailCompanyAccount
            closeedit={() => setViewMode("list")}
            viewMode={viewMode}
            selectedCompanyAccount={selectedCompanyAccount}
          />
        )}
        {viewMode === "recover" && (
          <Recovery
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
  Delete: actionCreators.deleteCompanyAccount,
  multiSoftDeleteCompanyAccounts: actionCreators.multiSoftDeleteCompanyAccounts,
  fetchCount: actionCreators.fetchCount,
};

export default connect(mapStateToProps, mapActionsToProps)(CompanyAccount);