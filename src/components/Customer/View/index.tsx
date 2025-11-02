import React, { useState, useEffect, useRef } from "react";
import { connect } from "react-redux";
import { Tooltip, Breadcrumb } from "antd";
import { useNavigate } from "react-router-dom";
import "../../../asset/main.css";
import * as actionCreators from "../../../state/actionCreators/customerAction";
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
import CreateCustomer from "../Create";
import Recovery from "../Recovery";
import DetailCustomer from "../Detail";
import type { MenuProps } from "antd";
import { CUSTOMER } from "../../../state/actions/actionCustomer";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { CSVLink } from "react-csv";

interface Customer extends CUSTOMER {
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

interface CustomerProps {
  entities: Record<string, CUSTOMER>;
  activeIds: string[];
  loading: boolean;
  totalCount: number;
  trashCount: number;
  fetchCount: (onSuccess: () => void, onError: (error: any) => void) => void;
  fetchAllCustomers: (
    success: () => void,
    error: (error: any) => void,
    request: CollectionQuery
  ) => void;
  Delete: (
    id: string,
    success: () => void,
    error: (error: any) => void
  ) => void;
  multiSoftDeleteCustomers: (
    ids: string[],
    success: () => void,
    error: (error: any) => void
  ) => void;
}

const Customer: React.FC<CustomerProps> = ({
  entities,
  activeIds,
  loading,
  totalCount,
  fetchCount,
  trashCount,
  fetchAllCustomers,
  Delete,
  multiSoftDeleteCustomers,
}) => {
  const [pageSize, setPageSize] = useState(10);
  const [pageNumber, setPageNumber] = useState(1);
  const [viewMode, setViewMode] = useState<
    "list" | "new" | "edit" | "detail" | "recover"
  >("list");
  const tableRef = useRef<HTMLDivElement>(null);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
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
  const navigate = useNavigate();
  const dataSource = activeIds
    .map((id) => ({ ...entities[id], id }))
    .filter((customer) => {
      if (!searchQuery) return true;
      return (
        customer.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        customer.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        customer.mobileNo?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        customer.tinNo.toLowerCase().includes(searchQuery.toLowerCase())
      );
    });

  const refreshData = () => {
    fetchAllCustomers(onFetchAllSuccess, onFetchAllError, request);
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
  // Create PDF with landscape orientation for better fit
  const doc = new jsPDF({
    orientation: "landscape",
    unit: "mm"
  });

  // Set document metadata
  doc.setProperties({
    title: "Customers List",
    subject: "Customer data export",
    author: "Your Company Name",
    keywords: "customers, export, list",
    creator: "Your Application Name"
  });

  // Add title with styling
  doc.setFontSize(20);
  doc.setTextColor(40, 53, 147); // Dark blue color
  doc.setFont("helvetica", "bold");
  doc.text("CUSTOMERS LIST", 14, 20);


  // Prepare table data with proper fallbacks
  const headers = [["Customer Name", "Email", "Phone", "TIN No", "Address", "Office Phone", "Website"]];
  
  const data = dataSource.map((item) => [
    item.customerName || 'N/A',
    item.email || 'N/A',
    item.mobileNo || 'N/A',
    item.tinNo || 'N/A',
    item.customerAddress || 'N/A',
    item.officePhone || 'N/A',
    item.website || 'N/A'
  ]);

  // Generate table
  autoTable(doc, {
    head: headers,
    body: data,
    startY: 30,
    margin: { top: 30, right: 10, left: 10, bottom: 20 },
    tableWidth: 'auto',
    showHead: 'everyPage',
    theme: 'grid',
    headStyles: {
      fillColor: [51, 122, 183], // Nice blue header
      textColor: 255,
      fontStyle: 'bold',
      fontSize: 10,
      cellPadding: 4,
      halign: 'center'
    },
    bodyStyles: {
      textColor: [50, 50, 50],
      fontSize: 9,
      cellPadding: 3,
      lineWidth: 0.1
    },
    alternateRowStyles: {
      fillColor: [245, 245, 245] // Light gray alternate rows
    },
    columnStyles: {
      0: { cellWidth: 30, fontStyle: 'bold' }, // Customer Name
      1: { cellWidth: 40 }, // Email
      2: { cellWidth: 25 }, // Phone
      3: { cellWidth: 25 }, // TIN No
      4: { cellWidth: 50 }, // Address
      5: { cellWidth: 25 }, // Office Phone
      6: { cellWidth: 30 }  // Website
    },
    styles: {
      overflow: 'linebreak',
      lineColor: [200, 200, 200], // Light gray borders
      lineWidth: 0.1
    },
    didDrawPage: (data) => {
      // Footer with page number
      doc.setFontSize(8);
      doc.setTextColor(150);
      doc.text(
        `Page ${data.pageNumber}`,
        doc.internal.pageSize.width - 15,
        doc.internal.pageSize.height - 10
      );
    }
  });

  doc.save(`customers-list.pdf`);
};

  const handleExportCsv = () => {
    if (csvLinkRef.current) {
      csvLinkRef.current.link.click();
    }
  };

  const handlePrint = () => {
   const printStyles = `
  <style>
    @page {
      size: A4 landscape;
      margin: 10mm;
    }
    body {
      margin: 0;
      padding: 20px;
    }
    h1 {
      text-align: center;
      margin-bottom: 20px;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      table-layout: fixed;
      margin: 0 auto;
    }
    th, td {
      border: 1px solid #ddd;
      padding: 8px;
      text-align: left;
      word-wrap: break-word;
      overflow-wrap: break-word;
    }
    th {
      background-color: #f2f2f2;
      font-weight: bold;
    }
    .no-print {
      display: none;
    }
  </style>
`;

    const currentData = dataSource.map((item) => [
      item.customerName,
      item.email || "",
      item.mobileNo || "",
      item.tinNo,
      item.customerAddress,
      item.officePhone,
      item.website,
    ]);
    const printContent = `
    <html>
      <head>
        <title>Customers List</title>
        ${printStyles}
      </head>
      <body>
        <h1>Customers List</h1>
        <table>
          <thead>
            <tr>
              <th>Customer Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>TIN No</th>
              <th>CustomerAddress</th>
              <th>OfficePhone</th>
              <th>Website</th>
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
    customerName: item.customerName,
    email: item.email || "",
    mobileNo: item.mobileNo || "",
    tinNo: item.tinNo,
    customerAddress: item.customerAddress || "",
    website: item.website || "",
    officePhone: item.officePhone || "",
  }));

  const csvHeaders = [
    { label: "Customer Name", key: "customerName" },
    { label: "Email", key: "email" },
    { label: "Mobile No", key: "mobileNo" },
    { label: "TIN No", key: "tinNo" },
    { label: "Address", key: "customerAddress" },
    { label: "Website", key: "website" },
    { label: "Office Phone", key: "officePhone" },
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
      message: "Success Alert: Customer is successfully Deleted!",
      type: "success",
    });
  };

  const DeleteError = (action: any) => {
    setNotify({
      isOpen: true,
      message: action?.message || "Failed to delete customer",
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
    multiSoftDeleteCustomers(selectedRowKeys, DeleteSuccess, DeleteError);
  };

  const showDeleteConfirm = (id: string) => {
    setConfirmDialog({
      isOpen: true,
      title: "Are you sure you want to delete this customer?",
      subTitle:
        "The data will be in trash for 45 Days and can be recovered and can be restored",
      onConfirm: () => onDelete(id),
    });
  };

  const showBulkDeleteConfirm = () => {
    if (selectedRowKeys.length === 0) return;
    setConfirmDialog({
      isOpen: true,
      title: `Are you sure you want to delete ${selectedRowKeys.length} selected customers?`,
      subTitle:
        "The data will be in trash for 45 Days and can be recovered and can be restored",
      onConfirm: () => onBulkDelete(),
    });
  };

  const onFetchAllSuccess = () => {};

  const onFetchAllError = (error: any) => {
    setNotify({
      isOpen: true,
      message: error?.message || "Failed to fetch customers",
      type: "error",
    });
  };

  const columns = [
    {
      title: "Customer Name",
      dataIndex: "customerName",
      key: "customerName",
      sorter: (a: Customer, b: Customer) =>
        a.customerName.localeCompare(b.customerName),
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
      sorter: (a: Customer, b: Customer) =>
        (a.email || "").localeCompare(b.email || ""),
    },
    {
      title: "Phone",
      dataIndex: "mobileNo",
      key: "mobileNo",
      sorter: (a: Customer, b: Customer) =>
        (a.mobileNo || "").localeCompare(b.mobileNo || ""),
    },
    {
      title: "TIN No",
      dataIndex: "tinNo",
      key: "tinNo",
      sorter: (a: Customer, b: Customer) =>
        a.tinNo.localeCompare(b.tinNo),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_: any, record: Customer) => (
        <Space size="middle">
          <Tooltip title="Edit">
            <Button
              type="text"
              icon={<EditOutlined />}
              onClick={(e) => {
                e.stopPropagation();
                setSelectedCustomer(record);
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
                setSelectedCustomer(record);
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
           title: "Customer",
           onClick: () => setViewMode("list"),
         },
       ];
   
       switch (viewMode) {
         case "new":
           return [
             ...baseItems,
             {
               title: "Create New Customer",
             },
           ];
         case "edit":
           return [
             ...baseItems,
             {
               title: `Edit Customer`,
             },
           ];
         case "detail":
           return [
             ...baseItems,
             {
               title: `Customer Details`,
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
        filename="customers-list.csv"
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
        title="Customers"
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
                  setSelectedCustomer(null);
                  setViewMode("new");
                }}
              >
                Create Customer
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
              placeholder="Search by customer name, email, phone or TIN"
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
                    `${range[0]}-${range[1]} of ${total} customers`,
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
                locale={{ emptyText: "No customers found" }}
              />
            </div>
          </>
        )}
        {viewMode === "new" && (
          <CreateCustomer
            closeedit={() => setViewMode("list")}
            viewMode={viewMode}
            onSuccess={() => {
              refreshData();
              setNotify({
                isOpen: true,
                message: "Customer created successfully!",
                type: "success",
              });
            }}
          />
        )}
        {viewMode === "edit" && selectedCustomer && (
          <CreateCustomer
            closeedit={() => setViewMode("list")}
            viewMode={viewMode}
            selectedCustomer={selectedCustomer}
            onSuccess={() => {
              refreshData();
              setNotify({
                isOpen: true,
                message: "Customer updated successfully!",
                type: "success",
              });
            }}
          />
        )}
        {viewMode === "detail" && selectedCustomer && (
          <DetailCustomer
            closeedit={() => setViewMode("list")}
            viewMode={viewMode}
            selectedCustomer={selectedCustomer}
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
  entities: state.CUSTOMER_REDUCER.entities,
  activeIds: state.CUSTOMER_REDUCER.activeIds,
  loading: state.CUSTOMER_REDUCER.loading,
  totalCount: state.CUSTOMER_REDUCER.totalCount,
  trashCount: state.CUSTOMER_REDUCER.trashCount,
});

const mapActionsToProps = {
  fetchAllCustomers: actionCreators.fetchAllCustomers,
  Delete: actionCreators.deleteCustomer,
  multiSoftDeleteCustomers: actionCreators.multiSoftDeleteCustomers,
  fetchCount: actionCreators.fetchCount,
};

export default connect(mapStateToProps, mapActionsToProps)(Customer);