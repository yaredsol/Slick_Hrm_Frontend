import React, { useState, useEffect, useRef } from "react";
import { connect } from "react-redux";
import { Tooltip, Breadcrumb } from "antd";
import { useNavigate } from "react-router-dom";
import "../../../asset/main.css";
import * as actionCreators from "../../../state/actionCreators/companyActions";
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
import CreateCompany from "../Create";
import Recovery from "../Recovery";
import DetailCompany from "../Detail";
import type { MenuProps } from "antd";
import { COMPANY } from "../../../state/actions/actionCompany";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { CSVLink } from "react-csv";

interface Company extends COMPANY {
  id: string;
  // businessGroupName: string;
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

interface CompanyProps {
  entities: Record<string, Company>;
  activeIds: string[];
  loading: boolean;
  totalCount: number;
  trashCount: number;
  fetchCount: (onSuccess: () => void, onError: (error: any) => void) => void;
  fetchAllCompanies: (
    success: () => void,
    error: (error: any) => void,
    request: CollectionQuery
  ) => void;
  deleteCompany: (
    id: string,
    success: () => void,
    error: (error: any) => void
  ) => void;
  multiSoftDeleteCompanies: (
    ids: string[],
    success: () => void,
    error: (error: any) => void
  ) => void;
}

const Company: React.FC<CompanyProps> = ({
  entities,
  activeIds,
  loading,
  totalCount,
  trashCount,
  fetchCount,
  fetchAllCompanies,
  deleteCompany,
  multiSoftDeleteCompanies,
}) => {
  const [pageSize, setPageSize] = useState(10);
  const [pageNumber, setPageNumber] = useState(1);
  const [viewMode, setViewMode] = useState<
    "list" | "new" | "edit" | "detail" | "recover"
  >("list");
  const tableRef = useRef<HTMLDivElement>(null);
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);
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
    .filter((company) => {
      if (!searchQuery) return true;
      return (
        company.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (company.email &&
          company.email.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (company.mobileNo && company.mobileNo.includes(searchQuery)) ||
        (company.officePhone && company.officePhone.includes(searchQuery)) ||
        (company.businessGroupName &&
          company
            .businessGroupName!.toLowerCase()
            .includes(searchQuery.toLowerCase()))
      );
    });

  const refreshData = () => {
    fetchAllCompanies(onFetchAllSuccess, onFetchAllError, request);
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
    const doc = new jsPDF({
      orientation: "landscape", // Consider landscape for more columns
      unit: "mm", // Explicit unit (default is mm anyway)
    });

    // Title with larger font and better positioning
    doc.setFontSize(20);
    doc.setTextColor(40);
    doc.setFont("helvetica", "bold");
    doc.text("Companies List", 14, 20);

    const headers = [
      [
        "Company Name",
        "Email",
        "Website",
        "Address",
        "Mobile",
        "Office No",
        "TIN",
        "Business Group",
      ],
    ];

    const data = dataSource.map((item) => [
      item.name ?? "-",
      item.email ?? "-",
      item.website ?? "-",
      item.address ?? "-",
      item.mobileNo ?? "-",
      item.officePhone ?? "-",
      item.tinNo ?? "-",
      item.businessGroupName ?? "-",
    ]);

    autoTable(doc, {
      head: headers,
      body: data,
      startY: 25,
      margin: { top: 20, right: 10, left: 10, bottom: 20 },
      tableWidth: "auto",
      showHead: "everyPage",
      theme: "grid", // or 'striped' or 'plain'
      headStyles: {
        fillColor: [51, 122, 183], // Nice blue header
        textColor: 255,
        fontStyle: "bold",
        fontSize: 10,
        cellPadding: 4,
      },
      bodyStyles: {
        textColor: [40, 40, 40], // Dark gray text
        fontSize: 9,
        cellPadding: 3,
      },
      alternateRowStyles: {
        fillColor: [245, 245, 245], // Light gray for alternate rows
      },
      columnStyles: {
        0: { cellWidth: "auto", fontStyle: "bold" }, // Company name bold
        1: { cellWidth: "auto" },
        2: { cellWidth: "auto" },
        3: { cellWidth: 40 }, // Fixed width for address
        4: { cellWidth: "auto" },
        5: { cellWidth: "auto" },
        6: { cellWidth: "auto" },
        7: { cellWidth: "auto" },
      },
      styles: {
        overflow: "linebreak",
        lineWidth: 0.1,
        lineColor: [200, 200, 200], // Light gray borders
      },
      didDrawPage: (data) => {
        // Footer
        doc.setFontSize(8);
        doc.setTextColor(150);
        doc.text(
          `Page ${data.pageNumber}`,
          doc.internal.pageSize.width - 20,
          doc.internal.pageSize.height - 10
        );
      },
    });
    
    doc.save("companies-list.pdf");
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
      item.name,
      item.email,
      item.website,
      item.address,
      item.mobileNo,
      item.officePhone,
      item.tinNo,
      item.businessGroupName,
    ]);
    const printContent = `
      <html>
        <head>
          <title>Companies List</title>
          ${printStyles}
        </head>
        <body>
          <h1>Companies List</h1>
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Website</th>
                <th>Address</th>
                <th>mobileNo</th>
                <th>officePhone</th>
                <th>tinNo</th>
                <th>businessGroupName</th>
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
                  <td>${row[4]}</td>
                  <td>${row[5]}</td>
                  <td>${row[6]}</td>
                  <td>${row[7]}</td>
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
    name: item.name,
    email: item.email,
    website: item.website,
    address: item.address,
    mobileNo: item.mobileNo,
    officePhone: item.officePhone,
    tinNo: item.tinNo,
    businessGroupName: item.businessGroupName,
  }));

  const csvHeaders = [
    { label: "Name", key: "name" },
    { label: "Email", key: "email" },
    { label: "Website", key: "website" },
    { label: "Address", key: "address" },
    { label: "MobileNo", key: "mobileNo" },
    { label: "OfficePhone", key: "officePhone" },
    { label: "TinNo", key: "tinNo" },
    { label: "BusinessGroupName", key: "businessGroupName" },
  ];

  const onSearch = (query: string) => {
    setSearchQuery(query);
  };

  const deleteSuccess = () => {
    setSelectedRowKeys([]);
    refreshData();
    setNotify({
      isOpen: true,
      message: "Success Alert: Company is successfully deleted!",
      type: "success",
    });
  };

  const deleteError = (action: any) => {
    setNotify({
      isOpen: true,
      message: action?.message || "Failed to delete company",
      type: "error",
    });
  };

  const onDelete = (id: string) => {
    setConfirmDialog({
      isOpen: false,
      title: "",
      subTitle: "",
    });
    deleteCompany(id, deleteSuccess, deleteError);
  };

  const onBulkDelete = () => {
    if (selectedRowKeys.length === 0) return;
    setConfirmDialog({
      isOpen: false,
      title: "",
      subTitle: "",
    });
    multiSoftDeleteCompanies(selectedRowKeys, deleteSuccess, deleteError);
  };

  const showDeleteConfirm = (id: string) => {
    setConfirmDialog({
      isOpen: true,
      title: "Are you sure you want to delete this company?",
      subTitle:
        "The data will be in trash for 45 days and can be recovered and restored",
      onConfirm: () => onDelete(id),
    });
  };

  const showBulkDeleteConfirm = () => {
    if (selectedRowKeys.length === 0) return;
    setConfirmDialog({
      isOpen: true,
      title: `Are you sure you want to delete ${selectedRowKeys.length} selected companies?`,
      subTitle:
        "The data will be in trash for 45 days and can be recovered and restored",
      onConfirm: () => onBulkDelete(),
    });
  };

  const onFetchAllSuccess = () => {};

  const onFetchAllError = (error: any) => {
    setNotify({
      isOpen: true,
      message: error?.message || "Failed to fetch companies",
      type: "error",
    });
  };

  const columns = [
    {
      title: "Company Name",
      dataIndex: "name",
      key: "name",
      sorter: (a: Company, b: Company) =>
        (a.name || "").localeCompare(b.name || ""),
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
      sorter: (a: Company, b: Company) =>
        (a.email || "").localeCompare(b.email || ""),
    },
    {
      title: "Mobile Phone",
      dataIndex: "mobileNo",
      key: "mobileNo",
      sorter: (a: Company, b: Company) =>
        (a.mobileNo || "").localeCompare(b.mobileNo || ""),
    },
    {
      title: "Tin No",
      dataIndex: "tinNo",
      key: "tinNo",
      sorter: (a: Company, b: Company) =>
        (a.tinNo || "").localeCompare(b.tinNo || ""),
    },
    {
      title: "Business Group",
      dataIndex: "businessGroupName",
      key: "businessGroupName",
      sorter: (a: Company, b: Company) =>
        (a.businessGroupName || "").localeCompare(b.businessGroupName || ""),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_: any, record: Company) => (
        <Space size="middle">
          <Tooltip title="Edit">
            <Button
              type="text"
              icon={<EditOutlined />}
              onClick={(e) => {
                e.stopPropagation();
                setSelectedCompany(record);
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
                setSelectedCompany(record);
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
        title: "Companies",
        onClick: () => setViewMode("list"),
      },
    ];

    switch (viewMode) {
      case "new":
        return [
          ...baseItems,
          {
            title: "Create New Company",
          },
        ];
      case "edit":
        return [
          ...baseItems,
          {
            title: `Edit Company`,
          },
        ];
      case "detail":
        return [
          ...baseItems,
          {
            title: `Company Details`,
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
        filename="companies-list.csv"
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
        title="Companies"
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
                  setSelectedCompany(null);
                  setViewMode("new");
                }}
              >
                Create Company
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
              placeholder="Search by company name or email"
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
                    `${range[0]}-${range[1]} of ${total} companies`,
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
                locale={{ emptyText: "No companies found" }}
                className="w-full"
              />
            </div>
          </>
        )}
        {viewMode === "new" && (
          <CreateCompany
            closeedit={() => setViewMode("list")}
            viewMode={viewMode}
            onSuccess={() => {
              refreshData();
              setNotify({
                isOpen: true,
                message: "Company created successfully!",
                type: "success",
              });
            }}
          />
        )}
        {viewMode === "edit" && selectedCompany && (
          <CreateCompany
            closeedit={() => setViewMode("list")}
            viewMode={viewMode}
            selectedCompany={selectedCompany}
            onSuccess={() => {
              refreshData();
              setNotify({
                isOpen: true,
                message: "Company updated successfully!",
                type: "success",
              });
            }}
          />
        )}
        {viewMode === "detail" && selectedCompany && (
          <DetailCompany
            closeedit={() => setViewMode("list")}
            viewMode={viewMode}
            selectedCompany={selectedCompany}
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
  entities: state.COMPANY_REDUCER.entities,
  activeIds: state.COMPANY_REDUCER.activeIds,
  loading: state.COMPANY_REDUCER.loading,
  totalCount: state.COMPANY_REDUCER.totalCount,
  trashCount: state.COMPANY_REDUCER.trashCount,
});

const mapActionsToProps = {
  fetchAllCompanies: actionCreators.fetchAllCompanies,
  deleteCompany: actionCreators.deleteCompany,
  multiSoftDeleteCompanies: actionCreators.multiSoftDeleteCompanies,
  fetchCount: actionCreators.fetchCount,
};

export default connect(mapStateToProps, mapActionsToProps)(Company);