import React, { useEffect, useState, useRef } from "react";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/cancellationpolicyAction";
import {
  Card,
  Table,
  Button,
  Input,
  Space,
  notification,
  Dropdown,
  Modal,
  Tag,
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
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { CSVLink } from "react-csv";
import { CollectionQuery } from "../../../shared/models/collection-query.model";
import CreateCancellationPolicy from "../Create";
import DetailCancellationPolicy from "../Detail";
import Recovery from "../Recovery";
import type { MenuProps } from "antd";

interface CancellationPolicy {
  id: string;
  TransportPerforma: string;
  CancilationPolcy: string;
  daysUntilHardDelete: number;
}

interface CancellationPolicyFormValues {
  id: string;
  TransportPerforma: string;
  CancilationPolcy: string;
  daysUntilHardDelete: number;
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

interface CancellationPolicyProps {
  entities: Record<string, CancellationPolicy>;
  activeIds: string[];
  loading: boolean;
  totalCount: number;
  trashCount: number;
  fetchCount: (onSuccess: () => void, onError: (error: any) => void) => void;
  fetchAllCancellationPolicies: (
    success: () => void,
    error: (error: any) => void,
    request: CollectionQuery
  ) => void;
  Delete: (
    id: string,
    success: () => void,
    error: (error: any) => void
  ) => void;
  multiSoftDeleteCancellationPolicies: (
    ids: string[],
    success: () => void,
    error: (error: any) => void
  ) => void;
}

const transportPerformaColors: Record<string, string> = {
  Standard: "blue",
  Express: "orange",
  Premium: "gold",
};

const cancellationPolicyColors: Record<string, string> = {
  Flexible: "green",
  Moderate: "orange",
  Strict: "red",
};

const CancellationPolicyPage: React.FC<CancellationPolicyProps> = ({
  entities,
  activeIds,
  loading,
  totalCount,
  fetchCount,
  trashCount,
  fetchAllCancellationPolicies,
  Delete,
  multiSoftDeleteCancellationPolicies,
}) => {
  const [pageSize, setPageSize] = useState(10);
  const [pageNumber, setPageNumber] = useState(1);
  const [viewMode, setViewMode] = useState<
    "list" | "new" | "edit" | "detail" | "recover"
  >("list");
  const [selectedPolicy, setSelectedPolicy] = useState<CancellationPolicy | null>(
    null
  );
  const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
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
  const [request, setRequest] = useState<CollectionQuery>({
    pageNumber: 1,
    pageSize: 10,
    filters: [],
  });
  const [api, contextHolder] = notification.useNotification();
  const csvLinkRef = useRef<any>(null);

  const mapPolicyToFormValues = (
    policy: CancellationPolicy
  ): CancellationPolicyFormValues => ({
    id: policy.id,
    TransportPerforma: policy.TransportPerforma,
    CancilationPolcy: policy.CancilationPolcy,
    daysUntilHardDelete: policy.daysUntilHardDelete,
  });

  const dataSource = activeIds
    .map((id) => ({ ...entities[id], id }))
    .filter((policy) => {
      if (!searchQuery) return true;
      return (
        policy.TransportPerforma.toLowerCase().includes(searchQuery.toLowerCase()) ||
        policy.CancilationPolcy.toLowerCase().includes(searchQuery.toLowerCase())
      );
    });

  const refreshData = () => {
    fetchAllCancellationPolicies(onFetchAllSuccess, onFetchAllError, request);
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
      message: "Cancellation policy deleted successfully!",
      type: "success",
    });
  };

  const DeleteError = (error: any) => {
    setNotify({
      isOpen: true,
      message: error?.message || "Failed to delete policy",
      type: "error",
    });
  };

  const onDelete = (id: string) => {
    setConfirmDialog({ isOpen: false, title: "", subTitle: "" });
    Delete(id, DeleteSuccess, DeleteError);
  };

  const showDeleteConfirm = (id: string) => {
    setConfirmDialog({
      isOpen: true,
      title: "Are you sure you want to delete this policy?",
      subTitle:
        "The policy will be moved to Trash for 45 days and can be recovered.",
      onConfirm: () => onDelete(id),
    });
  };

  const onBulkDelete = () => {
    if (selectedRowKeys.length === 0) return;
    setConfirmDialog({
      isOpen: false,
      title: "",
      subTitle: "",
    });
    multiSoftDeleteCancellationPolicies(selectedRowKeys, DeleteSuccess, DeleteError);
  };

  const showBulkDeleteConfirm = () => {
    setConfirmDialog({
      isOpen: true,
      title: `Delete ${selectedRowKeys.length} selected policies?`,
      subTitle:
        "The policies will be moved to Trash for 45 days and can be recovered.",
      onConfirm: onBulkDelete,
    });
  };

  const exportMenuItems: MenuProps['items'] = [
    {
      key: 'pdf',
      icon: <FilePdfOutlined />,
      label: 'Export as PDF',
      onClick: () => generatePDF(),
    },
    {
      key: 'excel',
      icon: <FileExcelOutlined />,
      label: 'Export as Excel',
      onClick: () => csvLinkRef.current?.link.click(),
    },
    {
      key: 'print',
      icon: <PrinterOutlined />,
      label: 'Print',
      onClick: () => window.print(),
    },
  ];

  const generatePDF = () => {
    const doc = new jsPDF();
    doc.text('Cancellation Policies', 14, 16);
    autoTable(doc, {
      head: [['Transport Performa', 'Cancellation Policy', 'Days Until Hard Delete']],
      body: dataSource.map(policy => [
        policy.TransportPerforma,
        policy.CancilationPolcy,
        policy.daysUntilHardDelete.toString(),
      ]),
      startY: 20,
    });
    doc.save('cancellation_policies.pdf');
  };

  const columns = [
    {
      title: "Transport Performa",
      dataIndex: "TransportPerforma",
      key: "TransportPerforma",
      render: (value: string) => (
        <Tag color={transportPerformaColors[value] || 'default'}>
          {value}
        </Tag>
      ),
    },
    {
      title: "Cancellation Policy",
      dataIndex: "CancilationPolcy",
      key: "CancilationPolcy",
      render: (value: string) => (
        <Tag color={cancellationPolicyColors[value] || 'default'}>
          {value}
        </Tag>
      ),
    },
    {
      title: "Days Until Hard Delete",
      dataIndex: "daysUntilHardDelete",
      key: "daysUntilHardDelete",
      render: (value: number) => `${value} days`,
    },
    {
      title: "Actions",
      key: "actions",
      render: (_: any, record: CancellationPolicy) => (
        <Space>
          <Button
            icon={<EditOutlined />}
            onClick={() => {
              setSelectedPolicy(record);
              setViewMode("edit");
            }}
          />
          <Button
            icon={<InfoCircleOutlined />}
            onClick={() => {
              setSelectedPolicy(record);
              setViewMode("detail");
            }}
          />
          <Button
            danger
            icon={<DeleteOutlined />}
            onClick={() => showDeleteConfirm(record.id)}
          />
        </Space>
      ),
    },
  ];

  const rowSelection = {
    selectedRowKeys,
    onChange: (keys: React.Key[]) => setSelectedRowKeys(keys.map(String)),
  };

  const onFetchAllSuccess = () => {};
  const onFetchAllError = (error: any) => {
    setNotify({
      isOpen: true,
      message: error?.message || "Failed to fetch policies",
      type: "error",
    });
  };

  return (
    <div className="appcontainer">
      {contextHolder}

      <CSVLink
        data={dataSource.map(policy => ({
          'Transport Performa': policy.TransportPerforma,
          'Cancellation Policy': policy.CancilationPolcy,
          'Days Until Hard Delete': policy.daysUntilHardDelete,
        }))}
        filename="cancellation_policies.csv"
        ref={csvLinkRef}
        style={{ display: 'none' }}
      />

      <Modal
        title={confirmDialog.title}
        open={confirmDialog.isOpen}
        onOk={confirmDialog.onConfirm}
        onCancel={() =>
          setConfirmDialog({
            isOpen: false,
            title: "",
            subTitle: "",
          })
        }
        okText="Confirm"
        okType="danger"
        cancelText="Cancel"
      >
        <p>{confirmDialog.subTitle}</p>
      </Modal>

      <Card
        title="Cancellation Policies"
        extra={
          viewMode !== "list" ? (
            <Button
              type="text"
              icon={<CloseCircleOutlined />}
              onClick={() => setViewMode("list")}
            />
          ) : (
            <Space>
              <Dropdown menu={{ items: exportMenuItems }}>
                <Button>
                  Export <DownOutlined />
                </Button>
              </Dropdown>
              <Button
                type="primary"
                icon={<PlusOutlined />}
                onClick={() => setViewMode("new")}
              >
                Create Policy
              </Button>
              {selectedRowKeys.length > 0 && (
                <Button
                  danger
                  icon={<DeleteOutlined />}
                  onClick={showBulkDeleteConfirm}
                >
                  Delete Selected
                </Button>
              )}
              <Button
                icon={<RestOutlined />}
                onClick={() => setViewMode("recover")}
              >
                Trash ({trashCount})
              </Button>
            </Space>
          )
        }
      >
        {viewMode === "list" && (
          <>
            <Input
              placeholder="Search by transport performa or policy type"
              prefix={<SearchOutlined />}
              onChange={(e) => onSearch(e.target.value)}
              style={{ marginBottom: 16, width: 300 }}
              allowClear
            />
            <Table
              loading={loading}
              rowKey="id"
              size="small"
              dataSource={dataSource}
              columns={columns}
              rowSelection={rowSelection}
              pagination={{
                current: pageNumber,
                pageSize,
                total: totalCount,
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
              locale={{ emptyText: "No policies found" }}
            />
          </>
        )}

        {viewMode === "new" && (
          <CreateCancellationPolicy
            viewMode="new"
            closeedit={() => setViewMode("list")}
            onSuccess={() => {
              refreshData();
              setNotify({
                isOpen: true,
                message: "Policy created successfully!",
                type: "success",
              });
            }}
          />
        )}

        {viewMode === "edit" && selectedPolicy && (
          <CreateCancellationPolicy
            viewMode="edit"
            closeedit={() => setViewMode("list")}
            selectedPolicy={mapPolicyToFormValues(selectedPolicy)}
            onSuccess={() => {
              refreshData();
              setNotify({
                isOpen: true,
                message: "Policy updated successfully!",
                type: "success",
              });
            }}
          />
        )}

        {viewMode === "detail" && selectedPolicy && (
          <DetailCancellationPolicy
            closeedit={() => setViewMode("list")}
            selectedPolicy={selectedPolicy}
          />
        )}

        {viewMode === "recover" && (
          <Recovery
            closeedit={() => setViewMode("list")}
            viewMode="recover"
            onSuccess={refreshData}
          />
        )}
      </Card>
    </div>
  );
};

const mapStateToProps = (state: any) => ({
  entities: state.CANCELLATIONPOLICY_REDUCER.entities,
  activeIds: state.CANCELLATIONPOLICY_REDUCER.activeIds,
  loading: state.CANCELLATIONPOLICY_REDUCER.loading,
  totalCount: state.CANCELLATIONPOLICY_REDUCER.totalCount,
  trashCount: state.CANCELLATIONPOLICY_REDUCER.trashCount,
});

const mapActionsToProps = {
  fetchAllCancellationPolicies: actionCreators.fetchAllCancellationPolicies,
  Delete: actionCreators.deleteCancellationPolicy,
  multiSoftDeleteCancellationPolicies:actionCreators.multiSoftDeleteCancellationPolicies,
  fetchCount: actionCreators.fetchCount,
};

export default connect(
  mapStateToProps,
  mapActionsToProps
)(CancellationPolicyPage);