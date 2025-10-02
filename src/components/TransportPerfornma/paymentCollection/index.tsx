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
import { CollectionQuery } from "../../../shared/models/collection-query.model";
import { fileUrl } from "../../../AppURI";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { CSVLink } from "react-csv";
import type { MenuProps } from "antd";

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

interface CarPerforma {
  id: string;
  referenceNumber?: string;
}

interface PaymentCollectionProps {
  fetchPaymentCollections: (
    onSuccess: (data: PaymentCollection[]) => void,
    onError: (error: any) => void,
    request: CollectionQuery
  ) => Promise<void>;
  createPaymentCollection: (
    data: FormData,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
  updatePaymentCollection: (
    id: string,
    data: FormData,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
  deletePaymentCollection: (
    id: string,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
  fetchAllCompanyAccounts: (onSuccess: any, onError: any) => Promise<void>;
  closeDetailattch: () => void;
  selectedCarSales: CarPerforma;
}

type ViewMode = "list" | "new" | "edit";

const PaymentCollection: React.FC<PaymentCollectionProps> = ({
  fetchPaymentCollections,
  createPaymentCollection,
  updatePaymentCollection,
  deletePaymentCollection,
  fetchAllCompanyAccounts,
  closeDetailattch,
  selectedCarSales,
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
  const [request, setRequest] = useState<CollectionQuery>({
    pageNumber: 1,
    pageSize: 10,
  });
  const [fileList, setFileList] = useState<any[]>([]);
  const csvLinkRef = useRef<any>(null);

  useEffect(() => {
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
  }, [request]);

  const loadCollections = () => {
    fetchPaymentCollections(
      (data: PaymentCollection[]) =>
        setCollections(
          data.filter((c) => c.transportPerformaId === selectedCarSales.id)
        ),
      () =>
        api.error({
          message: "Error",
          description: "Failed to fetch payment collections",
        }),
      request
    );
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
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text(
      `Payment Collections - ${selectedCarSales.referenceNumber || ""}`,
      14,
      15
    );

    const headers = [
      ["Company Account", "Amount", "Settled Date", "Status", "Note"],
    ];
    const data = filteredData.map((item) => [
      item.companyAccountName || "",
      `$${item.amount.toLocaleString()}`,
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
      `payment-collections-${selectedCarSales.referenceNumber || "report"}.pdf`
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
      `$${item.amount.toLocaleString()}`,
      item.settledDate,
      item.status ? "Approved" : "Pending",
      item.note || "",
    ]);

    const printContent = `
      <html>
        <head>
          <title>Payment Collections - ${
            selectedCarSales.referenceNumber || ""
          }</title>
          ${printStyles}
        </head>
        <body>
          <h1>Payment Collections - ${
            selectedCarSales.referenceNumber || ""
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
    formData.append("transportPerformaId", selectedCarSales.id);
    if (values.note) formData.append("note", values.note);
    formData.append(
      "status",
      (isEdit && editingRecord
        ? editingRecord.status ?? false
        : false
      ).toString()
    );
    if (fileList[0]) {
      formData.append("sleepAttachment", fileList[0].originFileObj);
    } else if (isEdit && editingRecord?.sleepAttachment) {
      formData.append("sleepAttachment", editingRecord.sleepAttachment);
    }
    return formData;
  };

  const handleAdd = async (values: any) => {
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

  const handleStatusToggle = async (record: PaymentCollection) => {
    Modal.confirm({
      title: "Confirm Approval",
      content: `Are you sure you want to approve this payment of $${record.amount}?`,
      okText: "Yes, Approve",
      okType: "primary",
      cancelText: "Cancel",
      onOk: async () => {
        const formData = new FormData();
        formData.append("companyAccountId", record.companyAccountId);
        formData.append("amount", record.amount.toString());
        formData.append("settledDate", record.settledDate);
        formData.append(
          "transportPerformaId",
          record.transportPerformaId || ""
        );
        if (record.note) formData.append("note", record.note);
        formData.append("status", (!record.status).toString());
        if (record.sleepAttachment) {
          formData.append("sleepAttachment", record.sleepAttachment);
        }

        await updatePaymentCollection(
          record.id,
          formData,
          () => {
            api.success({
              message: "Success",
              description: "Payment approved successfully",
            });
            loadCollections();
          },
          (error) =>
            api.error({
              message: "Error",
              description: error?.message || "Failed to approve payment",
            })
        );
      },
    });
  };

  const handleMultiDelete = async () => {
    if (selectedRowKeys.length === 0) return;

    Modal.confirm({
      title: `Are you sure you want to delete ${selectedRowKeys.length} selected payment collection(s)?`,
      content: "This action cannot be undone.",
      okText: "Yes, Delete",
      okType: "danger",
      cancelText: "Cancel",
      onOk: async () => {
        const deletePromises = selectedRowKeys.map((id) =>
          deletePaymentCollection(
            id as string,
            () => {},
            (error) => {
              api.error({
                message: "Error",
                description:
                  error?.message || "Failed to delete payment collection",
              });
            }
          )
        );

        try {
          await Promise.all(deletePromises);
          api.success({
            message: "Deleted",
            description: `${selectedRowKeys.length} payment collection(s) removed successfully`,
          });
          setSelectedRowKeys([]);
          loadCollections();
        } catch (error) {
          api.error({
            message: "Error",
            description: "Some payments failed to delete",
          });
        }
      },
    });
  };

  const handleSingleDelete = async (record: PaymentCollection) => {
    Modal.confirm({
      title: "Are you sure you want to delete this payment collection?",
      content: "This action cannot be undone.",
      okText: "Yes, Delete",
      okType: "danger",
      cancelText: "Cancel",
      onOk: async () => {
        await deletePaymentCollection(
          record.id,
          () => {
            api.success({
              message: "Deleted",
              description: "Payment collection removed successfully",
            });
            loadCollections();
          },
          (error) =>
            api.error({
              message: "Error",
              description:
                error?.message || "Failed to delete payment collection",
            })
        );
      },
    });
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
    { title: "Amount", dataIndex: "amount", key: "amount" },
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
          <Tag
            color="orange"
            icon={<CloseCircleOutlined />}
            style={{ cursor: "pointer" }}
            onClick={() => handleStatusToggle(record)}
          >
            Pending
          </Tag>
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
            <EyeOutlined />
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
                  form.setFieldsValue(record);
                  if (record.sleepAttachment) {
                    setFileList([
                      {
                        uid: "1",
                        name: record.sleepAttachment,
                        status: "done",
                        url: `${fileUrl}${record.sleepAttachment}`,
                      },
                    ]);
                  }
                  setViewMode("edit");
                }}
              />
            </Tooltip>
          )}
          <Tooltip title="Delete">
            <Button
              type="text"
              danger
              icon={<DeleteOutlined />}
              onClick={() => handleSingleDelete(record)}
            />
          </Tooltip>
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

  return (
    <Card
      title={`Payment Collections for ${
        selectedCarSales.referenceNumber || ""
      }`}
      extra={
        <Space>
          <Input
            placeholder="Search..."
            style={{ width: 200 }}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => setViewMode("new")}
          >
            Add Payment
          </Button>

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
          selectedCarSales.referenceNumber || "report"
        }.csv`}
        className="hidden-csv-link"
        style={{ display: "none" }}
        target="_blank"
      />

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
              setRequest((prev) => ({
                ...prev,
                pageNumber: page,
                pageSize: size || 10,
              }));
            },
          }}
        />
      )}

      {/* Rest of your modal code remains the same */}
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
        >
          <Form
            form={form}
            layout="vertical"
            onFinish={viewMode === "new" ? handleAdd : handleEdit}
          >
            <Form.Item
              name="companyAccountId"
              label="Company Account"
              rules={[{ required: true, message: "Select company account" }]}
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
              rules={[{ required: true, message: "Enter amount" }]}
            >
              <InputNumber
                min={0}
                style={{ width: "100%" }}
                placeholder="Enter amount"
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
                beforeUpload={() => false}
                fileList={fileList}
                onChange={({ fileList }) => setFileList(fileList)}
                accept="image/*"
                listType="picture"
              >
                <Button icon={<UploadOutlined />}>Upload</Button>
              </Upload>
            </Form.Item>
            <Form.Item>
              <Button type="primary" htmlType="submit">
                {viewMode === "new" ? "Submit" : "Update"}
              </Button>
              <Button
                style={{ marginLeft: 8 }}
                onClick={() => form.resetFields()}
              >
                Reset
              </Button>
            </Form.Item>
          </Form>
        </Modal>
      )}
    </Card>
  );
};

const mapActionsToProps = {
  fetchPaymentCollections:
    actionPaymentCollectionCreators.fetchPaymentCollection,
  createPaymentCollection:
    actionPaymentCollectionCreators.createPaymentCollection,
  updatePaymentCollection:
    actionPaymentCollectionCreators.updatePaymentCollection,
  deletePaymentCollection:
    actionPaymentCollectionCreators.deletePaymentCollection,
  fetchAllCompanyAccounts: actionCompanyAccountCreators.fetchCompanyAccount,
};

export default connect(null, mapActionsToProps)(PaymentCollection);
