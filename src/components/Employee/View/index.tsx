import React, { useState, useEffect, useRef } from "react";
import { connect } from "react-redux";
import { Tooltip, Breadcrumb } from "antd";
import { useNavigate } from "react-router-dom";
import "../../../asset/main.css";
import * as actionCreators from "../../../state/actionCreators/employeeAction";
import {
  Card,
  Table,
  Button,
  Input,
  Space,
  notification,
  Dropdown,
  Modal,
  Typography,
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
import CreateEmployee from "../Create";
import EmployeeRecovery from "../Recovery";
import DetailEmployee from "../Detail";
import type { MenuProps } from "antd";
import { EMPLOYEE } from "../../../state/actions/actionEmployee";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { CSVLink } from "react-csv";
import dayjs from "dayjs";

const { Text } = Typography;

interface Employee extends EMPLOYEE {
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

interface EmployeeProps {
  entities: Record<string, EMPLOYEE>;
  activeIds: string[];
  loading: boolean;
  totalCount: number;
  trashCount: number;
  fetchEmployeeTrashCount: (
    onSuccess: () => void,
    onError: (error: any) => void
  ) => void;
  fetchAllEmployees: (
    success: () => void,
    error: (error: any) => void,
    request: CollectionQuery
  ) => void;
  deleteEmployee: (
    id: string,
    success: () => void,
    error: (error: any) => void
  ) => void;
  multiSoftDeleteEmployees: (
    ids: string[],
    success: () => void,
    error: (error: any) => void
  ) => void;
}

const EmployeeList: React.FC<EmployeeProps> = ({
  entities,
  activeIds,
  loading,
  totalCount,
  fetchEmployeeTrashCount,
  trashCount,
  fetchAllEmployees,
  deleteEmployee,
  multiSoftDeleteEmployees,
}) => {
  const [pageSize, setPageSize] = useState(10);
  const [pageNumber, setPageNumber] = useState(1);
  const [viewMode, setViewMode] = useState<
    "list" | "new" | "edit" | "detail" | "recover"
  >("list");
  const tableRef = useRef<HTMLDivElement>(null);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(
    null
  );
  const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>([]);
  const [request, setRequest] = useState<CollectionQuery>({
    pageNumber: 1,
    pageSize: 10,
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

  const formatDate = (dateString: string) => {
    return dateString ? dayjs(dateString).format("YYYY-MM-DD") : "N/A";
  };

  const dataSource = activeIds
    .map((id) => ({ ...entities[id], id }))
    .filter((employee) => {
      if (!searchQuery) return true;
      const searchTerm = searchQuery.toLowerCase();
      return (
        employee.firstName?.toLowerCase().includes(searchTerm) ||
        employee.lastName?.toLowerCase().includes(searchTerm) ||
        employee.email?.toLowerCase().includes(searchTerm) ||
        employee.userName?.toLowerCase().includes(searchTerm) ||
        employee.position?.toLowerCase().includes(searchTerm) ||
        employee.employementIdNumber?.toLowerCase().includes(searchTerm) ||
        employee.tinNumber?.toLowerCase().includes(searchTerm)
      );
    });

  const refreshData = () => {
    fetchAllEmployees(onFetchAllSuccess, onFetchAllError, request);
    fetchEmployeeTrashCount(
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
  }, [request]);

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
    doc.text("Employees List", 14, 15);
    const headers = [
      [
        "Name",
        "Email",
        "Position",
        "Employment ID",
        "Date of Birth",
        "username",
        "Position",
        "Company",
        "TIN Number",
        "phone No",
        "Branch",
        "Employment Id",
      ],
    ];
    const data = dataSource.map((item) => [
      `${item.firstName || ""} ${item.lastName || ""}`,
      item.email || "",
      item.position || "",
      item.employementIdNumber || "",
      formatDate(item.dateofBirth),
      item.userName || "",
      item.position || "",
      item.companyName || "",
      item.tinNumber || "",
      item.phoneNumber || "",
      item.branchName || "",
      item.employementIdNumber || "",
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
        fontSize: 9,
        cellPadding: 3,
        overflow: "linebreak",
      },
    });

    doc.save("employees-list.pdf");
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
      `${item.firstName || ""} ${item.lastName || ""}`,
      item.email || "",
      item.position || "",
      item.employementIdNumber || "",
      formatDate(item.dateofBirth),
      item.userName || "",
      item.companyName || "",
      item.tinNumber || "",
      item.branchName || "",
      item.phoneNumber || "",
    ]);
    const printContent = `
      <html>
        <head>
          <title>Employees List</title>
          ${printStyles}
        </head>
        <body>
          <h1>Employees List</h1>
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Position</th>
                <th>Employment ID</th>
                <th>Date of Birth</th>
                <th>UserName</th>
                <th>Company Name</th>
                <th>Tin Number</th>
                <th>Branch</th>
                <th>Phone No</th>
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
                  <td>${row[8]}</td>
                  <td>${row[9]}</td>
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
    name: `${item.firstName || ""} ${item.lastName || ""}`,
    email: item.email || "",
    userName: item.userName || "",
    position: item.position || "",
    dateOfBirth: formatDate(item.dateofBirth),
    employmentId: item.employementIdNumber || "",
    tinNumber: item.tinNumber || "",
    phoneNumber: item.phoneNumber || "",
    companyName: item.companyName || "",
    branch: item.branchName || "",
  }));

  const csvHeaders = [
    { label: "Name", key: "name" },
    { label: "Email", key: "email" },
    { label: "Username", key: "userName" },
    { label: "Position", key: "position" },
    { label: "Date of Birth", key: "dateOfBirth" },
    { label: "Employment ID", key: "employmentId" },
    { label: "TIN Number", key: "tinNumber" },
    { label: "Phone Number", key: "phoneNumber" },
    { label: "Company Name", key: "companyName" },
    { label: "Branch", key: "branchName" },
  ];

  const onSearch = (query: string) => {
    setSearchQuery(query);
  };

  const deleteSuccess = () => {
    setSelectedRowKeys([]);
    refreshData();
    setNotify({
      isOpen: true,
      message: "Employee moved to trash successfully!",
      type: "success",
    });
  };

  const deleteError = (error: any) => {
    setNotify({
      isOpen: true,
      message: error?.message || "Failed to delete employee",
      type: "error",
    });
  };

  const onDelete = (id: string) => {
    setConfirmDialog({
      isOpen: false,
      title: "",
      subTitle: "",
    });
    deleteEmployee(id, deleteSuccess, deleteError);
  };

  const onBulkDelete = () => {
    if (selectedRowKeys.length === 0) return;
    setConfirmDialog({
      isOpen: false,
      title: "",
      subTitle: "",
    });
    multiSoftDeleteEmployees(selectedRowKeys, deleteSuccess, deleteError);
  };

  const showDeleteConfirm = (id: string) => {
    setConfirmDialog({
      isOpen: true,
      title: "Are you sure you want to delete this employee?",
      subTitle:
        "The data will be in trash for 45 days and can be recovered during this period",
      onConfirm: () => onDelete(id),
    });
  };

  const showBulkDeleteConfirm = () => {
    if (selectedRowKeys.length === 0) return;
    setConfirmDialog({
      isOpen: true,
      title: `Are you sure you want to delete ${selectedRowKeys.length} selected employees?`,
      subTitle:
        "The data will be in trash for 45 days and can be recovered during this period",
      onConfirm: () => onBulkDelete(),
    });
  };

  const onFetchAllSuccess = () => {};

  const onFetchAllError = (error: any) => {
    setNotify({
      isOpen: true,
      message: error?.message || "Failed to fetch employees",
      type: "error",
    });
  };

  const columns = [
    {
      title: "Name",
      dataIndex: "firstName",
      key: "name",
      render: (_: any, record: Employee) => (
        <Text>{`${record.firstName} ${record.lastName}`}</Text>
      ),
      sorter: (a: Employee, b: Employee) =>
        `${a.firstName} ${a.lastName}`.localeCompare(
          `${b.firstName} ${b.lastName}`
        ),
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
      sorter: (a: Employee, b: Employee) =>
        (a.email || "").localeCompare(b.email || ""),
    },
    {
      title: "Position",
      dataIndex: "position",
      key: "position",
      sorter: (a: Employee, b: Employee) =>
        (a.position || "").localeCompare(b.position || ""),
    },
    {
      title: "Company",
      dataIndex: "companyName",
      key: "companyName",
      sorter: (a: Employee, b: Employee) =>
        (a.companyName || "").localeCompare(b.companyName || ""),
    },
    {
      title: "Branch",
      dataIndex: "branchName",
      key: "branchName",
      sorter: (a: Employee, b: Employee) =>
        (a.branchName || "").localeCompare(b.branchName || ""),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_: any, record: Employee) => (
        <Space size="middle">
          <Tooltip title="Edit">
            <Button
              type="text"
              icon={<EditOutlined />}
              onClick={(e) => {
                e.stopPropagation();
                setSelectedEmployee(record);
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
                setSelectedEmployee(record);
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
        title: "Employee",
        onClick: () => setViewMode("list"),
      },
    ];

    switch (viewMode) {
      case "new":
        return [
          ...baseItems,
          {
            title: "Create New Employee",
          },
        ];
      case "edit":
        return [
          ...baseItems,
          {
            title: `Edit Employee`,
          },
        ];
      case "detail":
        return [
          ...baseItems,
          {
            title: `Employee Details`,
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
        style={{ cursor: "pointer" }}
      />
      <CSVLink
        ref={csvLinkRef}
        data={csvData}
        headers={csvHeaders}
        filename="employees-list.csv"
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
        title="Employees"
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
                  setSelectedEmployee(null);
                  setViewMode("new");
                }}
              >
                Create Employee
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
              placeholder="Search by name, email, position, or ID"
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
                    `${range[0]}-${range[1]} of ${total} employees`,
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
                locale={{ emptyText: "No employees found" }}
              />
            </div>
          </>
        )}
        {viewMode === "new" && (
          <CreateEmployee
            closeedit={() => setViewMode("list")}
            viewMode={viewMode}
            onSuccess={() => {
              refreshData();
              setNotify({
                isOpen: true,
                message: "Employee created successfully!",
                type: "success",
              });
            }}
          />
        )}
        {viewMode === "edit" && selectedEmployee && (
          <CreateEmployee
            closeedit={() => setViewMode("list")}
            viewMode={viewMode}
            selectedEmployee={selectedEmployee}
            onSuccess={() => {
              refreshData();
              setNotify({
                isOpen: true,
                message: "Employee updated successfully!",
                type: "success",
              });
            }}
          />
        )}
        {viewMode === "detail" && selectedEmployee && (
          <DetailEmployee
            closeedit={() => setViewMode("list")}
            viewMode={viewMode}
            selectedEmployee={selectedEmployee}
          />
        )}
        {viewMode === "recover" && (
          <EmployeeRecovery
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
  entities: state.EMPLOYEE_REDUCER.entities,
  activeIds: state.EMPLOYEE_REDUCER.activeIds,
  loading: state.EMPLOYEE_REDUCER.loading,
  totalCount: state.EMPLOYEE_REDUCER.totalCount,
  trashCount: state.EMPLOYEE_REDUCER.trashCount,
});

const mapActionsToProps = {
  fetchAllEmployees: actionCreators.fetchAllEmployees,
  deleteEmployee: actionCreators.deleteEmployee,
  multiSoftDeleteEmployees: actionCreators.multiSoftDeleteEmployees,
  fetchEmployeeTrashCount: actionCreators.fetchEmployeeTrashCount,
};

export default connect(mapStateToProps, mapActionsToProps)(EmployeeList);
