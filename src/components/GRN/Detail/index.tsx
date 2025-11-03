import React, { useEffect, useState, useCallback } from "react";
import {
  Card,
  Col,
  Row,
  Input,
  AutoComplete,
  Spin,
  Alert,
  Button,
  Form,
  Select,
} from "antd";
import { connect } from "react-redux";
import { GRN } from "../../../state/actions/actionGRN";
import * as actionCarCreators from "../../../state/actionCreators/carActions";
import * as actionCompanyCreators from "../../../state/actionCreators/companyActions";
import * as actionBranchCreators from "../../../state/actionCreators/branchActions";
import * as actionGRNCreators from "../../../state/actionCreators/grnActions";
import { useNavigate } from "react-router-dom";
import { fileUrl } from "../../../AppURI";

const { Option } = Select;
interface NotifyState {
  isOpen: boolean;
  message: string;
  type: "success" | "error" | "info" | "warning";
}
// Define interfaces based on your exact API response
interface GrnItem {
  grnId: string;
  itemDescription: string | null;
  carId: string;
  quantity: number;
  totalCost: number;
  sallingPrice: number;
  motorNo: string;
  modelNo: string;
  chassisNo: string;
  soldStatus: string | null;
  transferedBranchId: string;
}

interface CarDetail {
  id: string;
  carName: string;
}

interface CompanyDetail {
  id: string;
  name: string;
}

interface BranchDetail {
  id: string;
  branchName: string;
}

// Add updateGRN to your props interface
interface DetailGRNProps {
  selectedGRN: GRN;
  closeedit: () => void;
  onSuccess?: () => void;
  viewMode: string;
  fetchAllCars: (
    onSuccess: (data: any) => void,
    onError: (err: any) => void
  ) => void;
  fetchAllCompanies: (
    onSuccess: (data: any) => void,
    onError: (err: any) => void
  ) => void;
  fetchAllBranches: (
    onSuccess: (data: any) => void,
    onError: (err: any) => void
  ) => void;
  updateGRN: (
    id: string,
    data: any,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
}

const DetailGRN: React.FC<DetailGRNProps> = ({
  selectedGRN,
  closeedit,
  onSuccess,
  fetchAllCars,
  fetchAllCompanies,
  fetchAllBranches,
  updateGRN,
}) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [cars, setCars] = useState<Record<string, CarDetail>>({});
  const [companies, setCompanies] = useState<Record<string, CompanyDetail>>({});
  const [branches, setBranches] = useState<Record<string, BranchDetail>>({});
  const navigate = useNavigate();
  const [notify, setNotify] = useState<NotifyState>({
    isOpen: false,
    message: "",
    type: "info",
  });
  const [submitting, setSubmitting] = useState(false);
  // Add status update state
  const [form] = Form.useForm();
  const [showRejectionReason, setShowRejectionReason] = useState(false);

  const handleSelectChange = (value: boolean) => {
    setShowRejectionReason(value === false);
  };

  const onFinish = async (values: any) => {
    setSubmitting(true); // Start loading
    const id = (selectedGRN as any).id;

    if (!id) return;

    try {
      await updateGRN(
        id,
        {
          ...selectedGRN, // This adds all properties from selectedGRN
          status: values.status,
          rejectionReason: values.rejectionReason || "",
        },
        () => {
          form.resetFields();
          setShowRejectionReason(false);
          onSuccess?.();
          closeedit();
        },
        (error: any) => {
          console.error("Status update error:", error);
        }
      );
    } catch (error) {
      console.error("Unexpected error:", error);
    } finally {
      setSubmitting(false); // Stop loading regardless of success/error
    }
  };

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      await Promise.all([
        new Promise<void>((resolve, reject) => {
          fetchAllCars((data) => {
            const carMap: Record<string, CarDetail> = {};
            data.forEach((car: CarDetail) => {
              carMap[car.id] = car;
            });
            setCars(carMap);
            resolve();
          }, reject);
        }),
        new Promise<void>((resolve, reject) => {
          fetchAllCompanies((data) => {
            const companyMap: Record<string, CompanyDetail> = {};
            data.forEach((company: CompanyDetail) => {
              companyMap[company.id] = company;
            });
            setCompanies(companyMap);
            resolve();
          }, reject);
        }),
        new Promise<void>((resolve, reject) => {
          fetchAllBranches((data) => {
            const branchMap: Record<string, BranchDetail> = {};
            data.forEach((branch: BranchDetail) => {
              branchMap[branch.id] = branch;
            });
            setBranches(branchMap);
            resolve();
          }, reject);
        }),
      ]);
    } catch (err) {
      setError("Failed to load data. Please try again.");
      console.error("Error loading data:", err);
    } finally {
      setLoading(false);
    }
  }, [fetchAllCars, fetchAllCompanies, fetchAllBranches]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  if (loading)
    return (
      <div
        className="insidefrontcontainer"
        style={{ textAlign: "center", padding: "50px" }}
      >
        <Spin size="large" />
        <div>Loading GRN details...</div>
      </div>
    );

  if (error)
    return (
      <div className="insidefrontcontainer">
        <Alert
          message="Error"
          description={error}
          type="error"
          showIcon
          action={
            <Button size="small" onClick={fetchData}>
              Retry
            </Button>
          }
        />
        <div style={{ marginTop: 20 }}>
          <Button type="primary" onClick={closeedit}>
            Back
          </Button>
        </div>
      </div>
    );

  // Safe access to properties with fallbacks
  const grnData = selectedGRN as any;

  return (
    <div className="insidefrontcontainer">
      <Card title="GRN Details">
        <Row gutter={16}>
          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                GRN Number
              </label>
              <Input
                value={grnData.grnNumber || "N/A"}
                readOnly
                bordered
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Transport Invoice No
              </label>
              <Input
                value={grnData.transportInvoiceNo || "N/A"}
                readOnly
                bordered
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Company
              </label>
              <AutoComplete
                value={grnData.companyName || "N/A"}
                disabled
                style={{ width: "100%", background: "#f5f5f5" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Total Quantity
              </label>
              <Input
                value={
                  grnData.totalQuantity ? grnData.totalQuantity.toString() : "0"
                }
                readOnly
                bordered
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>
          </Col>

          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Branch Name
              </label>
              <Input
                value={grnData.branchName || "N/A"}
                readOnly
                bordered
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>
            <div style={{ marginBottom: 16 }}>
              {grnData?.signedDocument && (
                <div style={{ marginBottom: 16 }}>
                  <label style={{ display: "block", marginBottom: 4 }}>
                    Signed Document
                  </label>
                  <a
                    href={`${fileUrl}${grnData.signedDocument}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: "inline-block",
                      padding: "8px 16px",
                      background: "#1890ff",
                      color: "white",
                      borderRadius: "4px",
                      textDecoration: "none",
                    }}
                  >
                    View Document
                  </a>
                </div>
              )}
            </div>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Status
              </label>
              <Input
                value={grnData.status || "N/A"}
                readOnly
                bordered
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>
            {grnData.status === false && (
              <div style={{ marginBottom: 16 }}>
                <label style={{ display: "block", marginBottom: 4 }}>
                  RejectionStatus
                </label>
                <Input
                  value={grnData.rejectionReason || "N/A"}
                  readOnly
                  bordered
                  style={{
                    background: "#f5f5f5",
                    color: "rgba(0, 0, 0, 0.85)",
                  }}
                />
              </div>
            )}
          </Col>
        </Row>

        {/* GRN Items Section */}
        {grnData.grnItems && grnData.grnItems.length > 0 && (
          <div style={{ marginTop: 20 }}>
            <h3>GRN Items</h3>
            {(grnData.grnItems as GrnItem[]).map(
              (item: GrnItem, index: number) => (
                <Card
                  key={`${item.carId}-${item.motorNo}-${index}`}
                  title={`Item ${index + 1}`}
                  style={{ marginBottom: 16 }}
                >
                  <Row gutter={16}>
                    <Col span={12}>
                      <div style={{ marginBottom: 16 }}>
                        <label style={{ display: "block", marginBottom: 4 }}>
                          Car Name
                        </label>
                        <Input
                          value={cars[item.carId]?.carName || "N/A"}
                          readOnly
                          bordered
                          style={{
                            background: "#f5f5f5",
                            color: "rgba(0, 0, 0, 0.85)",
                          }}
                        />
                      </div>

                      <div style={{ marginBottom: 16 }}>
                        <label style={{ display: "block", marginBottom: 4 }}>
                          Motor Number
                        </label>
                        <Input
                          value={item.motorNo || "N/A"}
                          readOnly
                          bordered
                          style={{
                            background: "#f5f5f5",
                            color: "rgba(0, 0, 0, 0.85)",
                          }}
                        />
                      </div>

                      <div style={{ marginBottom: 16 }}>
                        <label style={{ display: "block", marginBottom: 4 }}>
                          Model Number
                        </label>
                        <Input
                          value={item.modelNo || "N/A"}
                          readOnly
                          bordered
                          style={{
                            background: "#f5f5f5",
                            color: "rgba(0, 0, 0, 0.85)",
                          }}
                        />
                      </div>
                    </Col>

                    <Col span={12}>
                      <div style={{ marginBottom: 16 }}>
                        <label style={{ display: "block", marginBottom: 4 }}>
                          Chassis Number
                        </label>
                        <Input
                          value={item.chassisNo || "N/A"}
                          readOnly
                          bordered
                          style={{
                            background: "#f5f5f5",
                            color: "rgba(0, 0, 0, 0.85)",
                          }}
                        />
                      </div>

                      <div style={{ marginBottom: 16 }}>
                        <label style={{ display: "block", marginBottom: 4 }}>
                          Quantity
                        </label>
                        <Input
                          value={item.quantity ? item.quantity.toString() : "0"}
                          readOnly
                          bordered
                          style={{
                            background: "#f5f5f5",
                            color: "rgba(0, 0, 0, 0.85)",
                          }}
                        />
                      </div>

                      <div style={{ marginBottom: 16 }}>
                        <label style={{ display: "block", marginBottom: 4 }}>
                          Total Cost
                        </label>
                        <Input
                          value={
                            item.totalCost
                              ? `ETB ${item.totalCost.toLocaleString()}`
                              : "0"
                          }
                          readOnly
                          bordered
                          style={{
                            background: "#f5f5f5",
                            color: "rgba(0, 0, 0, 0.85)",
                          }}
                        />
                      </div>
                    </Col>
                  </Row>
                </Card>
              )
            )}
          </div>
        )}
      </Card>

      {/* Add Status Update Section Here - Only show when status is null */}
      {selectedGRN.status === null && (
        <div style={{ marginTop: 20, textAlign: "center" }}>
          <Form
            form={form}
            layout="vertical"
            onFinish={onFinish}
            initialValues={{
              status: undefined,
            }}
          >
            <Row gutter={16} justify="center">
              <Col span={8}>
                <Form.Item name="status" label="Update Status">
                  <Select
                    placeholder="Select status"
                    onChange={handleSelectChange}
                  >
                    <Option value={false}>Reject</Option>
                    <Option value={true}>Approve</Option>
                  </Select>
                </Form.Item>
              </Col>
            </Row>

            {showRejectionReason && (
              <Form.Item
                name="rejectionReason"
                label="Rejection Reason"
                rules={[
                  {
                    required: true,
                    message: "Please provide a reason for rejection!",
                  },
                ]}
              >
                <Input.TextArea
                  rows={3}
                  placeholder="Enter rejection reason"
                  style={{ maxWidth: 400, margin: "0 auto" }}
                />
              </Form.Item>
            )}

            <Form.Item>
              <Button
                type="primary"
                htmlType="submit"
                style={{ marginRight: 10 }}
                disabled={submitting}
              >
                Update Status
              </Button>
              <Button onClick={closeedit}>Back</Button>
            </Form.Item>
          </Form>
        </div>
      )}
    </div>
  );
};

const mapStateToProps = (state: any) => ({});

export default connect(mapStateToProps, {
  fetchAllCars: actionCarCreators.fetchCar,
  fetchAllCompanies: actionCompanyCreators.fetchCompany,
  fetchAllBranches: actionBranchCreators.fetchBranch,
  updateGRN: actionGRNCreators.updateGRN,
})(DetailGRN);
