import React, { useEffect, useState, useRef } from "react";
import {
  Table,
  Button,
  Card,
  Modal,
  Form,
  Select,
  InputNumber,
  Input,
  notification,
  Upload,
  Space,
  Dropdown,
  Tag,
  Tooltip,
  Spin,
  Alert,
} from "antd";
import { connect } from "react-redux";
import * as actionPaymentCollectionCreators from "../../../state/actionCreators/paymentcollectionActions";
import * as actionCompanyAccountCreators from "../../../state/actionCreators/companyaccountActions";
import {
  DownloadOutlined,
  PlusOutlined,
  DeleteOutlined,
  UploadOutlined,
  EditOutlined,
  EyeOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  FilePdfOutlined,
  FileExcelOutlined,
  PrinterOutlined,
  DownOutlined,
} from "@ant-design/icons";
import { fileUrl } from "../../../AppURI";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { CSVLink } from "react-csv";
import type { MenuProps } from "antd";
import type { UploadFile, UploadProps } from "antd/es/upload/interface";

// Define callback types to match action creator
type SuccessCallback = (data?: PaymentCollection[]) => void;
type ErrorCallback = (error: any) => void;

// Types (keep your existing types)
interface PaymentCollection {
  id: string;
  companyAccountId: string;
  companyAccountName?: string;
  amount: number;
  settledDate: string;
  transportPerformaId?: string;
  note?: string;
  status?: boolean;
  sleepAttachment?: string;
}

interface CompanyAccount {
  id: string;
  name: string;
}

interface TransportPerforma {
  id: string;
  referenceNumber?: string;
  totalPayemntUncollected?: number;
  totalPayemntCollected?: number;
}

interface PaymentCollectionProps {
  fetchByTransportPerform: (
    transportPerformaId: string,
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => Promise<void>;
  createPaymentCollection: (
    data: FormData,
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => Promise<void>;
  updatePaymentCollection: (
    id: string,
    data: FormData,
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => Promise<void>;
  deletePaymentCollection: (
    id: string,
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => Promise<void>;
  multiHardDeletePaymentCollections: (
    ids: string[],
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => Promise<void>;
  fetchAllCompanyAccounts: (onSuccess: any, onError: any) => Promise<void>;
  closeDetailattch: () => void;
  selectedTransportperforma: TransportPerforma | null;
}

type ViewMode = "list" | "new" | "edit";

const PaymentCollection: React.FC<PaymentCollectionProps> = ({
  fetchByTransportPerform,
  createPaymentCollection,
  updatePaymentCollection,
  deletePaymentCollection,
  multiHardDeletePaymentCollections,
  fetchAllCompanyAccounts,
  closeDetailattch,
  selectedTransportperforma,
}) => {
  const [collections, setCollections] = useState<PaymentCollection[]>([]);
  const [companyAccounts, setCompanyAccounts] = useState<CompanyAccount[]>([]);
  const [form] = Form.useForm();
  const [api, contextHolder] = notification.useNotification();
  const [viewMode, setViewMode] = useState<ViewMode>("list");
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [editingRecord, setEditingRecord] = useState<PaymentCollection | null>(
    null
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [pageNumber, setPageNumber] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [fileList, setFileList] = useState<UploadFile[]>([]);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [multiDeleteModalVisible, setMultiDeleteModalVisible] = useState(false);
  const [statusModalVisible, setStatusModalVisible] = useState(false);
  const [recordToDelete, setRecordToDelete] =
    useState<PaymentCollection | null>(null);
  const [recordToUpdateStatus, setRecordToUpdateStatus] =
    useState<PaymentCollection | null>(null);
  const [loading, setLoading] = useState(false);
  const csvLinkRef = useRef<any>(null);

  useEffect(() => {
    if (selectedTransportperforma?.id) {
      loadCollections();
      fetchAllCompanyAccounts(
        (data: any[]) =>
          setCompanyAccounts(
            data.map((c: any) => ({ id: c.id, name: c.accountName }))
          ),
        () =>
          api.error({
            message: "Error",
            description: "Failed to fetch company accounts",
          })
      );
    }
  }, [selectedTransportperforma?.id]);

  const loadCollections = () => {
    if (!selectedTransportperforma?.id) return;

    setLoading(true);
    fetchByTransportPerform(
      selectedTransportperforma.id,
      (data) => {
        console.log("Fetched collections:", data);
        setCollections(data || []);
        setLoading(false);
      },
      (error) => {
        api.error({
          message: "Error",
          description: error?.message || "Failed to fetch payment collections",
        });
        setLoading(false);
      }
    );
  };

  // Upload props for single file upload
  // Upload props for single file upload with image-only restriction
  const uploadProps: UploadProps = {
    beforeUpload: (file) => {
      // Check if file is an image and has allowed extension
      const isImage = file.type.startsWith("image/");
      const allowedTypes = [
        "image/jpeg",
        "image/jpg",
        "image/gif",
        "image/png",
      ];
      const isValidType = allowedTypes.includes(file.type);
      const isLt5M = file.size / 1024 / 1024 < 5; // 5MB limit

      if (!isImage || !isValidType) {
        api.error({
          message: "Invalid File Type",
          description: "Only JPG, GIF, and PNG images are allowed.",
        });
        return Upload.LIST_IGNORE; // Prevent the file from being added to fileList
      }
      if (!isLt5M) {
        api.error({
          message: "File Too Large",
          description: "Image must be smaller than 5MB.",
        });
        return Upload.LIST_IGNORE;
      }
      return false; // Prevent auto upload
    },
    fileList,
    onChange: ({ fileList: newFileList }) => {
      // Only keep the last uploaded file
      if (newFileList.length > 1) {
        newFileList = [newFileList[newFileList.length - 1]];
      }
      setFileList(newFileList);
    },
    onRemove: () => {
      setFileList([]);
    },
    accept: "image/jpeg,image/jpg,image/gif,image/png", // Specific MIME types
    multiple: false, // Only allow single file
  };

  // Move filteredData calculation here, before the export functions
  const filteredData = collections.filter(
    (item) =>
      item.companyAccountName
        ?.toLowerCase()
        .includes(searchQuery.toLowerCase()) ||
      item.note?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.amount.toString().includes(searchQuery)
  );

  // Export PDF Functionality
  const handleExportPdf = () => {
    if (!selectedTransportperforma) return;

    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text(
      `Payment Collections - ${
        selectedTransportperforma.referenceNumber || ""
      }`,
      14,
      15
    );

    const headers = [
      ["Company Account", "Amount", "Settled Date", "Status", "Note"],
    ];
    const data = filteredData.map((item) => [
      item.companyAccountName || "",
      `ETB ${item.amount.toLocaleString()}`,
      item.settledDate,
      item.status ? "Approved" : "Pending",
      item.note || "",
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
        0: { cellWidth: 40 },
        1: { cellWidth: 30 },
        2: { cellWidth: 30 },
        3: { cellWidth: 25 },
        4: { cellWidth: 45 },
      },
    });

    doc.save(
      `payment-collections-${
        selectedTransportperforma.referenceNumber || "report"
      }.pdf`
    );
  };

  // Export CSV Functionality
  const handleExportCsv = () => {
    if (csvLinkRef.current) {
      csvLinkRef.current.link.click();
    }
  };

  // Print Functionality
  const handlePrint = () => {
    if (!selectedTransportperforma) return;

    const printStyles = `
      <style>
        @page { size: auto; margin: 5mm; }
        body { margin: 0; padding: 20px; font-family: Arial, sans-serif; }
        h1 { text-align: center; margin-bottom: 20px; color: #333; }
        table { width: 100%; border-collapse: collapse; }
        th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
        th { background-color: #f2f2f2; font-weight: bold; }
        .status-approved { color: green; }
        .status-pending { color: orange; }
        .no-print { display: none; }
      </style>
    `;

    const currentData = filteredData.map((item) => [
      item.companyAccountName || "",
      `ETB ${item.amount.toLocaleString()}`,
      item.settledDate,
      item.status ? "Approved" : "Pending",
      item.note || "",
    ]);

    const printContent = `
      <html>
        <head>
          <title>Payment Collections - ${
            selectedTransportperforma.referenceNumber || ""
          }</title>
          ${printStyles}
        </head>
        <body>
          <h1>Payment Collections - ${
            selectedTransportperforma.referenceNumber || ""
          }</h1>
          <table>
            <thead>
              <tr>
                <th>Company Account</th>
                <th>Amount</th>
                <th>Settled Date</th>
                <th>Status</th>
                <th>Note</th>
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
                  <td class="${
                    row[3] === "Approved" ? "status-approved" : "status-pending"
                  }">${row[3]}</td>
                  <td>${row[4]}</td>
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

  // CSV Data Preparation
  const csvData = filteredData.map((item) => ({
    companyAccount: item.companyAccountName || "",
    amount: item.amount,
    settledDate: item.settledDate,
    status: item.status ? "Approved" : "Pending",
    note: item.note || "",
  }));

  const csvHeaders = [
    { label: "Company Account", key: "companyAccount" },
    { label: "Amount", key: "amount" },
    { label: "Settled Date", key: "settledDate" },
    { label: "Status", key: "status" },
    { label: "Note", key: "note" },
  ];

  // Export Menu Items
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

  // Rest of your existing functions...
  const buildFormData = (values: any, isEdit = false) => {
    const formData = new FormData();
    formData.append("companyAccountId", values.companyAccountId);
    formData.append("amount", values.amount.toString());
    formData.append("settledDate", values.settledDate);
    if (selectedTransportperforma?.id) {
      formData.append("transportPerformaId", selectedTransportperforma.id);
    }
    if (values.note) formData.append("note", values.note);
    formData.append(
      "status",
      (isEdit && editingRecord
        ? editingRecord.status ?? false
        : false
      ).toString()
    );
    if (fileList[0]?.originFileObj) {
      formData.append("sleepAttachment", fileList[0].originFileObj);
    } else if (
      isEdit &&
      editingRecord?.sleepAttachment &&
      fileList.length === 0
    ) {
      // Keep existing attachment if no new file is uploaded
      formData.append("sleepAttachment", editingRecord.sleepAttachment);
    }
    return formData;
  };

  const handleAdd = async (values: any) => {
    if (!selectedTransportperforma?.id) {
      api.error({
        message: "Error",
        description: "No car performa selected",
      });
      return;
    }

    const formData = buildFormData(values);
    await createPaymentCollection(
      formData,
      () => {
        api.success({ message: "Success", description: "Payment added" });
        form.resetFields();
        setFileList([]);
        setViewMode("list");
        loadCollections();
      },
      (error) =>
        api.error({
          message: "Error",
          description: error?.message || "Failed to add",
        })
    );
  };

  const handleEdit = async (values: any) => {
    if (!editingRecord) return;
    const formData = buildFormData(values, true);
    await updatePaymentCollection(
      editingRecord.id,
      formData,
      () => {
        api.success({ message: "Success", description: "Payment updated" });
        form.resetFields();
        setFileList([]);
        setEditingRecord(null);
        setViewMode("list");
        loadCollections();
      },
      (error) =>
        api.error({
          message: "Error",
          description: error?.message || "Failed to update",
        })
    );
  };

  // Fixed status toggle functionality with confirmation modal
  const showStatusConfirmation = (record: PaymentCollection) => {
    setRecordToUpdateStatus(record);
    setStatusModalVisible(true);
  };

  const handleStatusToggle = async () => {
    if (!recordToUpdateStatus) return;

    const formData = new FormData();
    formData.append("companyAccountId", recordToUpdateStatus.companyAccountId);
    formData.append("amount", recordToUpdateStatus.amount.toString());
    formData.append("settledDate", recordToUpdateStatus.settledDate);
    formData.append(
      "transportPerformaId",
      recordToUpdateStatus.transportPerformaId || ""
    );
    if (recordToUpdateStatus.note)
      formData.append("note", recordToUpdateStatus.note);
    formData.append("status", (!recordToUpdateStatus.status).toString());
    if (recordToUpdateStatus.sleepAttachment) {
      formData.append("sleepAttachment", recordToUpdateStatus.sleepAttachment);
    }

    await updatePaymentCollection(
      recordToUpdateStatus.id,
      formData,
      () => {
        api.success({
          message: "Success",
          description: "Payment approved successfully",
        });
        setStatusModalVisible(false);
        setRecordToUpdateStatus(null);
        loadCollections();
      },
      (error) =>
        api.error({
          message: "Error",
          description: error?.message || "Failed to approve payment",
        })
    );
  };

  const handleCancelStatusUpdate = () => {
    setStatusModalVisible(false);
    setRecordToUpdateStatus(null);
  };

  // Fixed multi-delete function using multiHardDeletePaymentCollections
  const handleMultiDelete = async () => {
    if (selectedRowKeys.length === 0) return;
    setMultiDeleteModalVisible(true);
  };

  const handleConfirmMultiDelete = async () => {
    if (selectedRowKeys.length === 0) return;

    try {
      await multiHardDeletePaymentCollections(
        selectedRowKeys as string[],
        () => {
          api.success({
            message: "Deleted",
            description: `${selectedRowKeys.length} payment collection(s) removed successfully`,
          });
          setSelectedRowKeys([]);
          setMultiDeleteModalVisible(false);
          loadCollections();
        },
        (error) => {
          throw new Error(
            error?.message || "Failed to delete payment collections"
          );
        }
      );
    } catch (error: any) {
      api.error({
        message: "Error",
        description: error?.message || "Some payments failed to delete",
      });
    }
  };

  const handleCancelMultiDelete = () => {
    setMultiDeleteModalVisible(false);
  };

  // Fixed delete functions using custom modal state
  const showDeleteConfirm = (record: PaymentCollection) => {
    setRecordToDelete(record);
    setDeleteModalVisible(true);
  };

  const handleSingleDelete = async () => {
    if (!recordToDelete) return;

    try {
      await deletePaymentCollection(
        recordToDelete.id,
        () => {
          api.success({
            message: "Deleted",
            description: "Payment collection removed successfully",
          });
          setDeleteModalVisible(false);
          setRecordToDelete(null);
          loadCollections();
        },
        (error) => {
          throw new Error(
            error?.message || "Failed to delete payment collection"
          );
        }
      );
    } catch (error: any) {
      api.error({
        message: "Error",
        description: error?.message || "Failed to delete payment collection",
      });
    }
  };

  const handleCancelDelete = () => {
    setDeleteModalVisible(false);
    setRecordToDelete(null);
  };

  // Remove the duplicate filteredData declaration from here

  const paginatedData = filteredData.slice(
    (pageNumber - 1) * pageSize,
    pageNumber * pageSize
  );

  const columns = [
    {
      title: "Company Account",
      dataIndex: "companyAccountName",
      key: "companyAccountName",
    },
    {
      title: "Amount",
      dataIndex: "amount",
      key: "amount",
      render: (amount: number) => `ETB ${amount.toLocaleString()}`,
    },
    { title: "Note", dataIndex: "note", key: "note" },
    { title: "Settled Date", dataIndex: "settledDate", key: "settledDate" },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (val: boolean, record: PaymentCollection) =>
        val ? (
          <Tag color="green" icon={<CheckCircleOutlined />}>
            Approved
          </Tag>
        ) : (
          <Tooltip title="Click to approve this payment">
            <Tag
              color="orange"
              icon={<CloseCircleOutlined />}
              style={{ cursor: "pointer" }}
              onClick={() => showStatusConfirmation(record)}
            >
              Pending
            </Tag>
          </Tooltip>
        ),
    },
    {
      title: "Attachment",
      dataIndex: "sleepAttachment",
      key: "sleepAttachment",
      render: (sleepAttachment: string | undefined) =>
        sleepAttachment ? (
          <a
            href={`${fileUrl}${sleepAttachment}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <EyeOutlined /> View Attachment
          </a>
        ) : (
          "No Attachment"
        ),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_: any, record: PaymentCollection) => (
        <Space size="middle">
          {record.status === false && (
            <Tooltip title="Edit">
              <Button
                type="text"
                icon={<EditOutlined />}
                onClick={() => {
                  setEditingRecord(record);
                  form.setFieldsValue({
                    ...record,
                    settledDate: record.settledDate.split("T")[0], // Format date for input
                  });
                  if (record.sleepAttachment) {
                    setFileList([
                      {
                        uid: "-1",
                        name: "current-attachment",
                        status: "done",
                        url: `${fileUrl}${record.sleepAttachment}`,
                      },
                    ]);
                  } else {
                    setFileList([]);
                  }
                  setViewMode("edit");
                }}
              />
            </Tooltip>
          )}
          {record.status === false && (
            <Tooltip title="Delete">
              <Button
                type="text"
                danger
                icon={<DeleteOutlined />}
                onClick={() => showDeleteConfirm(record)}
              />
            </Tooltip>
          )}
        </Space>
      ),
    },
  ];

  const rowSelection = {
    selectedRowKeys,
    onChange: (newSelectedRowKeys: React.Key[]) => {
      setSelectedRowKeys(newSelectedRowKeys);
    },
  };

  // Show loading or error state if no selectedTransportperforma
  if (!selectedTransportperforma) {
    return (
      <Card>
        <Alert
          message="No Car Performa Selected"
          description="Please select a car performa to view payment collections."
          type="warning"
          showIcon
        />
      </Card>
    );
  }

  return (
    <Card
      title={`Payment Collections for ${
        selectedTransportperforma.referenceNumber || ""
      }`}
      extra={
        <Space>
          <Input
            placeholder="Search..."
            style={{ width: 200 }}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {selectedTransportperforma.totalPayemntUncollected != 0 && (
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={() => {
                setViewMode("new");
                setFileList([]);
                form.resetFields();
              }}
            >
              Add Payment
            </Button>
          )}

          {/* Multi Delete Button - Only shown when rows are selected */}
          {selectedRowKeys.length > 0 && (
            <Tooltip
              title={`Delete ${selectedRowKeys.length} selected payment(s)`}
            >
              <Button
                danger
                icon={<DeleteOutlined />}
                onClick={handleMultiDelete}
              >
                Delete Selected ({selectedRowKeys.length})
              </Button>
            </Tooltip>
          )}

          {/* Export Dropdown */}
          <Dropdown menu={{ items: exportMenuItems }} trigger={["click"]}>
            <Button>
              Export <DownOutlined />
            </Button>
          </Dropdown>

          <Button onClick={closeDetailattch} danger>
            Close
          </Button>
        </Space>
      }
    >
      {contextHolder}

      {/* Hidden CSV Link */}
      <CSVLink
        ref={csvLinkRef}
        data={csvData}
        headers={csvHeaders}
        filename={`payment-collections-${
          selectedTransportperforma.referenceNumber || "report"
        }.csv`}
        className="hidden-csv-link"
        style={{ display: "none" }}
        target="_blank"
      />

      {/* Status Update Confirmation Modal */}
      <Modal
        title="Confirm Approval"
        open={statusModalVisible}
        onOk={handleStatusToggle}
        onCancel={handleCancelStatusUpdate}
        okText="Yes, Approve"
        cancelText="Cancel"
        okType="primary"
      >
        <p>Are you sure you want to approve this payment?</p>
        {recordToUpdateStatus && (
          <div
            style={{
              background: "#f5f5f5",
              padding: "8px",
              borderRadius: "4px",
              marginTop: "8px",
            }}
          >
            <strong>Payment Details:</strong>
            <br />
            Company Account: {recordToUpdateStatus.companyAccountName}
            <br />
            Amount: ETB {recordToUpdateStatus.amount}
            <br />
            Date: {recordToUpdateStatus.settledDate}
          </div>
        )}
      </Modal>

      {/* Single Delete Confirmation Modal */}
      <Modal
        title="Confirm Delete"
        open={deleteModalVisible}
        onOk={handleSingleDelete}
        onCancel={handleCancelDelete}
        okText="Yes, Delete"
        cancelText="Cancel"
        okType="danger"
      >
        <p>Are you sure you want to delete this payment collection?</p>
        <p>This action cannot be undone.</p>
        {recordToDelete && (
          <div
            style={{
              background: "#f5f5f5",
              padding: "8px",
              borderRadius: "4px",
              marginTop: "8px",
            }}
          >
            <strong>Details:</strong>
            <br />
            Company Account: {recordToDelete.companyAccountName}
            <br />
            Amount: ETB {recordToDelete.amount}
            <br />
            Date: {recordToDelete.settledDate}
          </div>
        )}
      </Modal>

      {/* Multi Delete Confirmation Modal */}
      <Modal
        title="Confirm Multiple Delete"
        open={multiDeleteModalVisible}
        onOk={handleConfirmMultiDelete}
        onCancel={handleCancelMultiDelete}
        okText={`Yes, Delete ${selectedRowKeys.length} Items`}
        cancelText="Cancel"
        okType="danger"
      >
        <p>
          Are you sure you want to delete {selectedRowKeys.length} selected
          payment collections?
        </p>
        <p>This action cannot be undone.</p>
        <div
          style={{
            background: "#f5f5f5",
            padding: "8px",
            borderRadius: "4px",
            marginTop: "8px",
          }}
        >
          <strong>Selected Items: {selectedRowKeys.length}</strong>
          <br />
          <span style={{ fontSize: "12px", color: "#666" }}>
            This will permanently remove all selected payment collections.
          </span>
        </div>
      </Modal>

      {loading ? (
        <div style={{ textAlign: "center", padding: "50px" }}>
          <Spin size="large" />
          <div style={{ marginTop: "16px" }}>
            Loading payment collections...
          </div>
        </div>
      ) : (
        <>
          {viewMode === "list" && (
            <Table
              columns={columns}
              dataSource={paginatedData}
              rowKey="id"
              rowSelection={rowSelection}
              pagination={{
                current: pageNumber,
                pageSize,
                total: filteredData.length,
                onChange: (page, size) => {
                  setPageNumber(page);
                  setPageSize(size || 10);
                },
              }}
              loading={loading}
            />
          )}

          {(viewMode === "new" || viewMode === "edit") && (
            <Modal
              title={
                viewMode === "new"
                  ? "Add Payment Collection"
                  : "Edit Payment Collection"
              }
              open={true}
              onCancel={() => {
                setViewMode("list");
                setEditingRecord(null);
                setFileList([]);
                form.resetFields();
              }}
              footer={null}
              width={600}
            >
              <Form
                form={form}
                layout="vertical"
                onFinish={viewMode === "new" ? handleAdd : handleEdit}
              >
                <Form.Item
                  name="companyAccountId"
                  label="Company Account"
                  rules={[
                    { required: true, message: "Select company account" },
                  ]}
                >
                  <Select placeholder="Select Company Account">
                    {companyAccounts.map((acc) => (
                      <Select.Option key={acc.id} value={acc.id}>
                        {acc.name}
                      </Select.Option>
                    ))}
                  </Select>
                </Form.Item>
                <Form.Item
                  name="amount"
                  label="Amount"
                  rules={[
                    { required: true, message: "Enter amount" },
                    {
                      validator: (_, value) => {
                        if (
                          value &&
                          selectedTransportperforma?.totalPayemntUncollected !==
                            undefined
                        ) {
                          if (
                            value >
                            selectedTransportperforma.totalPayemntUncollected
                          ) {
                            return Promise.reject(
                              new Error(
                                `Amount cannot exceed uncollected total of ETB ${selectedTransportperforma.totalPayemntUncollected}`
                              )
                            );
                          }
                        }
                        return Promise.resolve();
                      },
                    },
                  ]}
                >
                  <InputNumber
                    min={0}
                    style={{ width: "100%" }}
                    placeholder="Enter amount"
                    formatter={(value) =>
                      ` ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                    }
                    parser={(value) => value?.replace(/\$\s?|(,*)/g, "") as any}
                  />
                </Form.Item>
                <Form.Item
                  name="settledDate"
                  label="Settled Date"
                  rules={[{ required: true, message: "Select settled date" }]}
                >
                  <Input type="date" style={{ width: "100%" }} />
                </Form.Item>
                <Form.Item name="note" label="Note">
                  <Input.TextArea rows={2} placeholder="Optional note" />
                </Form.Item>
                <Form.Item name="sleepAttachment" label="Sleep Attachment">
                  <Upload
                    {...uploadProps}
                    listType="picture"
                    maxCount={1} // Only allow one file
                  >
                    <Button icon={<UploadOutlined />}>
                      Upload Image (JPG, GIF, PNG Only) Max 1
                    </Button>
                  </Upload>
                  <div
                    style={{
                      fontSize: "12px",
                      color: "#999",
                      marginTop: "8px",
                    }}
                  >
                    Only one file is allowed. New uploads will replace existing
                    files.
                  </div>
                </Form.Item>
                <Form.Item>
                  <Button type="primary" htmlType="submit">
                    {viewMode === "new" ? "Submit" : "Update"}
                  </Button>
                  <Button
                    style={{ marginLeft: 8 }}
                    onClick={() => {
                      form.resetFields();
                      setFileList([]);
                    }}
                  >
                    Reset
                  </Button>
                </Form.Item>
              </Form>
            </Modal>
          )}
        </>
      )}
    </Card>
  );
};

const mapActionsToProps = {
  fetchByTransportPerform:
    actionPaymentCollectionCreators.fetchByTransportPerforma,
  createPaymentCollection:
    actionPaymentCollectionCreators.createPaymentCollection,
  updatePaymentCollection:
    actionPaymentCollectionCreators.updatePaymentCollection,
  deletePaymentCollection:
    actionPaymentCollectionCreators.deletePaymentCollection,
  multiHardDeletePaymentCollections:
    actionPaymentCollectionCreators.multiHardDeletePaymentCollections,
  fetchAllCompanyAccounts: actionCompanyAccountCreators.fetchCompanyAccount,
};

export default connect(null, mapActionsToProps)(PaymentCollection);
