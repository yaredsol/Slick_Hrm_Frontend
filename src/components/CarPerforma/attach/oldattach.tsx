import React, { useEffect, useState } from "react";
import {
  Card,
  Divider,
  Form,
  Button,
  Spin,
  Input,
  Col,
  Row,
  Table,
} from "antd";
import { connect } from "react-redux";
import * as actionCarCreators from "../../../state/actionCreators/carActions";
import * as actionCarPerformaCreators from "../../../state/actionCreators/carperformaAction";
import { useNavigate } from "react-router-dom";

// Interfaces
interface CarItemDetailDto {
  motorNo?: string;
  modelNo: string;
  chassisNo: string;
}

interface CarItem {
  carId: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  carName?: string;
  details?: CarItemDetailDto[];
}

interface CarPerformaDetail {
  id: string;
  invoiceNumber: string;
  carItems: CarItem[];
  customerId?: string;
  toCompanyIdId?: string;
  onBehalfCompanyId: string;
  companyAccountIds?: string[];
  cancellationPolicyIds?: string[];
  paymentMethodIds?: string[];
  specialInstructionIds?: string[];
  termAndConditionIds?: string[];
  checkedStatus?: boolean;
  authorizedStatus?: boolean;
  approvedStatus?: boolean;
  rejectionReason?: string;
}

interface DetailCarPerformaProps {
  selectedCarperforma: CarPerformaDetail;
  closeDetailattch: () => void;
  fetchAllCars: (
    onSuccess: (data: any) => void,
    onError: (err: any) => void
  ) => void;
  updateCarPerforma: (
    id: string,
    data: Partial<CarPerformaDetail>,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
}

const DetailCarPerforma: React.FC<DetailCarPerformaProps> = ({
  selectedCarperforma,
  closeDetailattch,
  fetchAllCars,
  updateCarPerforma,
}) => {
  const [form] = Form.useForm();
  const [carIdMap, setCarIdMap] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // fetch cars for carName mapping
  useEffect(() => {
    fetchAllCars((data) => {
      const map: Record<string, string> = {};
      data.forEach((c: any) => (map[c.id] = c.carName));
      setCarIdMap(map);
      setLoading(false);
    }, console.error);
  }, [fetchAllCars]);

  const handleAddDetail = (carIndex: number) => {
    const items = [...form.getFieldValue("carItems")];
    const car = items[carIndex];
    if (!car.details) car.details = [];
    if (car.details.length < car.quantity) {
      car.details.push({ motorNo: "", modelNo: "", chassisNo: "" });
    }
    form.setFieldsValue({ carItems: items });
  };

  const handleRemoveDetail = (carIndex: number, detailIndex: number) => {
    const items = [...form.getFieldValue("carItems")];
    items[carIndex].details?.splice(detailIndex, 1);
    form.setFieldsValue({ carItems: items });
  };

  const onFinish = async (values: any) => {
    try {
      await updateCarPerforma(
        selectedCarperforma.id,
        {
          ...selectedCarperforma,
          carItems: values.carItems,
        },
        () => {
          navigate("/carPerforma");
          window.location.reload();
        },
        console.error
      );
    } catch (err) {
      console.error("Update error:", err);
    }
  };

  if (loading) return <Spin />;

  return (
    <div className="insidefrontcontainer">
      <Card>
        <h2>Car Performa Details with Items</h2>
        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          initialValues={{
            carItems: selectedCarperforma.carItems.map((ci) => ({
              ...ci,
              carName: carIdMap[ci.carId] || ci.carId,
              details:
                ci.details && ci.details.length > 0
                  ? ci.details
                  : Array.from({ length: ci.quantity }).map(() => ({
                      motorNo: "",
                      modelNo: "",
                      chassisNo: "",
                    })),
            })),
          }}
        >
          <Form.List name="carItems">
            {(fields) =>
              fields.map((field, carIndex) => (
                <Card
                  key={field.key}
                  style={{ marginBottom: 16, border: "1px solid #ddd" }}
                  title={`Car: ${
                    carIdMap[
                      form.getFieldValue(["carItems", carIndex, "carId"])
                    ] ||
                    form.getFieldValue(["carItems", carIndex, "carName"]) ||
                    "Unknown Car"
                  }`}
                >
                  <Row gutter={16}>
                    <Col span={6}>
                      <Form.Item
                        label="Quantity"
                        name={[field.name, "quantity"]}
                      >
                        <Input disabled />
                      </Form.Item>
                    </Col>
                    <Col span={6}>
                      <Form.Item
                        label="Unit Price"
                        name={[field.name, "unitPrice"]}
                      >
                        <Input disabled />
                      </Form.Item>
                    </Col>
                    <Col span={6}>
                      <Form.Item
                        label="Total Price"
                        name={[field.name, "totalPrice"]}
                      >
                        <Input disabled />
                      </Form.Item>
                    </Col>
                  </Row>

                  <Divider>Car Item Details</Divider>
                  <Form.List name={[field.name, "details"]}>
                    {(detailFields) => (
                      <>
                        <Table
                          dataSource={detailFields.map((df, idx) => ({
                            ...df,
                            key: `${carIndex}-${idx}`, // always last, so it overrides
                          }))}
                          pagination={false}
                          columns={[
                            {
                              title: "Motor No",
                              render: (_, df) => (
                                <Form.Item
                                  name={[df.name, "motorNo"]}
                                  style={{ margin: 0 }}
                                >
                                  <Input placeholder="Motor No" />
                                </Form.Item>
                              ),
                            },
                            {
                              title: "Model No",
                              render: (_, df) => (
                                <Form.Item
                                  name={[df.name, "modelNo"]}
                                  rules={[{ required: true }]}
                                  style={{ margin: 0 }}
                                >
                                  <Input placeholder="Model No" />
                                </Form.Item>
                              ),
                            },
                            {
                              title: "Chassis No",
                              render: (_, df) => (
                                <Form.Item
                                  name={[df.name, "chassisNo"]}
                                  rules={[{ required: true }]}
                                  style={{ margin: 0 }}
                                >
                                  <Input placeholder="Chassis No" />
                                </Form.Item>
                              ),
                            },
                            {
                              title: "Action",
                              render: (_, df) => (
                                <Button
                                  danger
                                  size="small"
                                  onClick={() =>
                                    handleRemoveDetail(carIndex, df.name)
                                  }
                                >
                                  Remove
                                </Button>
                              ),
                            },
                          ]}
                        />
                        <Button
                          type="dashed"
                          onClick={() => handleAddDetail(carIndex)}
                          style={{ marginTop: 10 }}
                        >
                          + Add Detail
                        </Button>
                      </>
                    )}
                  </Form.List>
                </Card>
              ))
            }
          </Form.List>

          <Form.Item>
            <Button type="primary" htmlType="submit">
              Save Changes
            </Button>
            <Button onClick={closeDetailattch} style={{ marginLeft: 8 }}>
              Back
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

const mapStateToProps = (state: any) => ({});

export default connect(mapStateToProps, {
  fetchAllCars: actionCarCreators.fetchCar,
  updateCarPerforma: actionCarPerformaCreators.updateCarPerforma,
})(DetailCarPerforma);
