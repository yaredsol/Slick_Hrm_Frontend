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

// Original CancellationPolicy from your entities
interface CancellationPolicy {
  id: string;
  policyName: string;
  policyDescription: string;
}

// The form values type expected by CreateCancellationPolicy
interface CancellationPolicyFormValues {
  id?: string;
  policyName: string;
  description: string;
  penaltyPercentage: number;
  daysBeforeCancellationAllowed: number;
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

  // Map CancellationPolicy entity to CancellationPolicyFormValues for the form component
  const mapPolicyToFormValues = (
    policy: CancellationPolicy
  ): CancellationPolicyFormValues => ({
    id: policy.id,
    policyName: policy.policyName,
    description: policy.policyDescription || "",
    penaltyPercentage: 0, // Set default or adjust as per your data
    daysBeforeCancellationAllowed: 0, // Set default or adjust as per your data
  });

  const dataSource = activeIds
    .map((id) => ({ ...entities[id], id }))
    .filter((policy) => {
      if (!searchQuery) return true;
      return (
        policy.policyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        policy.policyDescription?.toLowerCase().includes(searchQuery.toLowerCase())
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

  // Rest of your export and print handlers (omitted here for brevity)...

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

  const columns = [
    {
      title: "Policy Name",
      dataIndex: "policyName",
      key: "policyName",
    },
    {
      title: "Policy Description",
      dataIndex: "policyDescription",
      key: "policyDescription",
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

  // exportMenuItems code omitted for brevity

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

      {/* CSVLink and Modal omitted for brevity */}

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
              {/* Export dropdown, Create Policy, Delete Selected, Trash button */}
            </Space>
          )
        }
      >
        {viewMode === "list" && (
          <>
            <Input
              placeholder="Search by policy name or description"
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
  entities: state.CANCELLATION_POLICY_REDUCER.entities,
  activeIds: state.CANCELLATION_POLICY_REDUCER.activeIds,
  loading: state.CANCELLATION_POLICY_REDUCER.loading,
  totalCount: state.CANCELLATION_POLICY_REDUCER.totalCount,
  trashCount: state.CANCELLATION_POLICY_REDUCER.trashCount,
});

const mapActionsToProps = {
  fetchAllCancellationPolicies: actionCreators.fetchAllCancellationPolicies,
  Delete: actionCreators.deleteCancellationPolicy,
  multiSoftDeleteCancellationPolicies:
    actionCreators.multiSoftDeleteCancellationPolicies,
  fetchCount: actionCreators.fetchCount,
};

export default connect(
  mapStateToProps,
  mapActionsToProps
)(CancellationPolicyPage);
