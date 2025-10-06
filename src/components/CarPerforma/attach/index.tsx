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
  Select,
  Modal,
  message,
} from "antd";
import { connect } from "react-redux";
import * as actionCarCreators from "../../../state/actionCreators/carActions";
import * as actionCarPerformaCreators from "../../../state/actionCreators/carperformaAction";
import * as actionGRNCreators from "../../../state/actionCreators/grnActions";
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
  fetchAvailableGRNItems: (
    carId: string,
    onSuccess: (data: any[]) => void,
    onError: (err: any) => void
  ) => void;
  updateCarPerforma: (
    id: string,
    data: Partial<CarPerformaDetail>,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
}

const CarPerformaSpecUpdate: React.FC<DetailCarPerformaProps> = ({
  selectedCarperforma,
  closeDetailattch,
  fetchAllCars,
  fetchAvailableGRNItems,
  updateCarPerforma,
}) => {
  const [form] = Form.useForm();
  const [carIdMap, setCarIdMap] = useState<Record<string, string>>({});
  const [grnMap, setGrnMap] = useState<
    Record<string, { motorNo: string; modelNo: string; chassisNo: string }[]>
  >({});
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSaveButtons, setShowSaveButtons] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [initialDetailsState, setInitialDetailsState] = useState<
    Record<string, boolean>
  >({});
  const [currentDetailsState, setCurrentDetailsState] = useState<
    Record<string, boolean>
  >({});
  const navigate = useNavigate();

  // Check if all details are filled
  const checkAllDetailsFilled = (carItems: any[]) => {
    if (!carItems || carItems.length === 0) return false;

    return carItems.every((carItem) => {
      if (!carItem.details || carItem.details.length !== carItem.quantity) {
        return false;
      }

      return carItem.details.every(
        (detail: CarItemDetailDto) =>
          detail.motorNo && detail.modelNo && detail.chassisNo
      );
    });
  };

  // Check if detail was pre-filled on load
  const isDetailPreFilled = (carIndex: number, detailIndex: number) => {
    const key = `${carIndex}-${detailIndex}`;
    return currentDetailsState[key] || false;
  };

  // Update current details state based on form values
  const updateCurrentDetailsState = () => {
    const carItems = form.getFieldValue("carItems") || [];
    const newCurrentDetails: Record<string, boolean> = {};

    carItems.forEach((carItem: CarItem, carIndex: number) => {
      if (carItem.details) {
        carItem.details.forEach(
          (detail: CarItemDetailDto, detailIndex: number) => {
            const key = `${carIndex}-${detailIndex}`;
            // If it was initially pre-filled OR currently has all fields filled
            const isCurrentlyFilled = !!(
              detail.motorNo &&
              detail.modelNo &&
              detail.chassisNo
            );
            newCurrentDetails[key] =
              initialDetailsState[key] || isCurrentlyFilled;
          }
        );
      }
    });

    setCurrentDetailsState(newCurrentDetails);
  };

  // Get already selected motor numbers for a specific car
  const getAlreadySelectedMotorNos = (
    carIndex: number,
    currentDetailIndex: number
  ) => {
    const carItems = form.getFieldValue("carItems") || [];
    const currentCar = carItems[carIndex];
    if (!currentCar || !currentCar.details) return [];

    const selectedMotorNos: string[] = [];
    currentCar.details.forEach((detail: CarItemDetailDto, index: number) => {
      if (index !== currentDetailIndex && detail.motorNo) {
        selectedMotorNos.push(detail.motorNo);
      }
    });
    return selectedMotorNos;
  };

  // fetch cars for carName
  useEffect(() => {
    fetchAllCars((data) => {
      const nameMap: Record<string, string> = {};
      data.forEach((c: any) => {
        nameMap[c.id] = c.carName;
      });
      setCarIdMap(nameMap);

      selectedCarperforma.carItems.forEach((ci) => {
        if (ci.carId) {
          fetchAvailableGRNItems(
            ci.carId,
            (items) => {
              setGrnMap((prev) => ({ ...prev, [ci.carId]: items }));
            },
            console.error
          );
        }
      });

      const initialDetails: Record<string, boolean> = {};
      selectedCarperforma.carItems.forEach((carItem, carIndex) => {
        if (carItem.details) {
          carItem.details.forEach((detail, detailIndex) => {
            if (detail.motorNo && detail.modelNo && detail.chassisNo) {
              const key = `${carIndex}-${detailIndex}`;
              initialDetails[key] = true;
            }
          });
        }
      });
      setInitialDetailsState(initialDetails);
      setCurrentDetailsState(initialDetails);

      setLoading(false);
    }, console.error);
  }, [fetchAllCars, fetchAvailableGRNItems, selectedCarperforma.carItems]);

  const handleAddDetail = (carIndex: number) => {
    const items = [...form.getFieldValue("carItems")];
    const car = items[carIndex];
    if (!car.details) car.details = [];
    if (car.details.length < car.quantity) {
      car.details.push({ motorNo: "", modelNo: "", chassisNo: "" });
    }
    form.setFieldsValue({ carItems: items });
    setShowSaveButtons(true);
    // Update current state after adding detail
    setTimeout(updateCurrentDetailsState, 0);
  };

  const handleRemoveDetail = (carIndex: number, detailIndex: number) => {
    const items = [...form.getFieldValue("carItems")];
    items[carIndex].details?.splice(detailIndex, 1);
    form.setFieldsValue({ carItems: items });
    setShowSaveButtons(true);
    // Update current state after removing detail
    setTimeout(updateCurrentDetailsState, 0);
  };

  // when user selects a motorNo
  const handleMotorSelect = (
    carIndex: number,
    detailIndex: number,
    motorNo: string
  ) => {
    const carId = form.getFieldValue(["carItems", carIndex, "carId"]);
    const options = grnMap[carId] || [];
    const found = options.find((c) => c.motorNo === motorNo);

    if (found) {
      const items = [...form.getFieldValue("carItems")];
      if (!items[carIndex].details) items[carIndex].details = [];
      items[carIndex].details[detailIndex] = {
        ...items[carIndex].details[detailIndex],
        motorNo: found.motorNo,
        modelNo: found.modelNo,
        chassisNo: found.chassisNo,
      };
      form.setFieldsValue({ carItems: items });
      setShowSaveButtons(true);
      // Update current state after motor selection
      setTimeout(updateCurrentDetailsState, 0);
    }
  };

  const handleSaveChanges = () => {
    console.log("Save Changes button clicked");

    // Validate form first
    form
      .validateFields()
      .then((values) => {
        const allDetailsFilled = checkAllDetailsFilled(values.carItems || []);
        console.log("All details filled:", allDetailsFilled);

        if (!allDetailsFilled) {
          message.error("Please fill all car item details before saving");
          return;
        }

        // Show modal if validation passes
        setShowModal(true);
      })
      .catch((error) => {
        console.error("Form validation failed:", error);
        message.error("Please fill all required fields correctly");
      });
  };

  const handleModalOk = () => {
    setShowModal(false);
    // Use form.submit() to trigger the onFinish handler
    form.submit();
  };

  const handleModalCancel = () => {
    setShowModal(false);
  };

  const onFinish = async (values: any) => {
    setIsSubmitting(true);
    try {
      console.log("Form submitted with values:", values);

      // Prepare data exactly like the original code - send ALL data with updated carItems
      const updateData = {
        ...selectedCarperforma, // Send all original data
        carItems: values.carItems, // Only update the carItems with new details
      };

      console.log("Update data being sent:", updateData);

      await updateCarPerforma(
        selectedCarperforma.id,
        updateData,
        () => {
          console.log("Update successful!");
          message.success("Car performa updated successfully!");
          // Update the initial state to reflect the new saved state
          const newInitialDetails: Record<string, boolean> = {};
          values.carItems.forEach((carItem: CarItem, carIndex: number) => {
            if (carItem.details) {
              carItem.details.forEach(
                (detail: CarItemDetailDto, detailIndex: number) => {
                  if (detail.motorNo && detail.modelNo && detail.chassisNo) {
                    const key = `${carIndex}-${detailIndex}`;
                    newInitialDetails[key] = true;
                  }
                }
              );
            }
          });
          setInitialDetailsState(newInitialDetails);
          setCurrentDetailsState(newInitialDetails);
          setShowSaveButtons(false);

          // Navigate and reload if readonly still not working
          navigate("/carPerforma");
          window.location.reload();

          closeDetailattch();
        },
        (error) => {
          console.error("Update error:", error);
          message.error("Failed to update car performa");
        }
      );
    } catch (error) {
      console.error("Update catch error:", error);
      message.error("Update failed");
    } finally {
      setIsSubmitting(false);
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
          onValuesChange={() => {
            // Update current details state when form values change
            setTimeout(updateCurrentDetailsState, 0);
          }}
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
              fields.map((field, carIndex) => {
                const currentCarDetails =
                  form.getFieldValue(["carItems", carIndex, "details"]) || [];
                const isAllDetailsFilled = currentCarDetails.every(
                  (detail: CarItemDetailDto, index: number) =>
                    isDetailPreFilled(carIndex, index)
                );

                return (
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
                          name={[field.name, "quantity"]}
                          label="Quantity"
                        >
                          <Input disabled />
                        </Form.Item>
                      </Col>
                      <Col span={6}>
                        <Form.Item
                          name={[field.name, "unitPrice"]}
                          label="Unit Price"
                        >
                          <Input disabled />
                        </Form.Item>
                      </Col>
                      <Col span={6}>
                        <Form.Item
                          name={[field.name, "totalPrice"]}
                          label="Total Price"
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
                              key: `${carIndex}-${idx}`,
                            }))}
                            pagination={false}
                            columns={[
                              {
                                title: "Motor No",
                                render: (_, df) => {
                                  const carId = form.getFieldValue([
                                    "carItems",
                                    carIndex,
                                    "carId",
                                  ]);
                                  const options = grnMap[carId] || [];
                                  const isPreFilled = isDetailPreFilled(
                                    carIndex,
                                    df.name
                                  );
                                  const alreadySelected =
                                    getAlreadySelectedMotorNos(
                                      carIndex,
                                      df.name
                                    );

                                  const availableOptions = options.filter(
                                    (o) => !alreadySelected.includes(o.motorNo)
                                  );

                                  return (
                                    <Form.Item
                                      name={[df.name, "motorNo"]}
                                      style={{ margin: 0 }}
                                    >
                                      <Select
                                        placeholder="Select Motor No"
                                        onChange={(val) =>
                                          handleMotorSelect(
                                            carIndex,
                                            df.name,
                                            val
                                          )
                                        }
                                        options={availableOptions.map((o) => ({
                                          value: o.motorNo,
                                          label: o.motorNo,
                                        }))}
                                        disabled={isPreFilled}
                                      />
                                    </Form.Item>
                                  );
                                },
                              },
                              {
                                title: "Model No",
                                render: (_, df) => {
                                  const isPreFilled = isDetailPreFilled(
                                    carIndex,
                                    df.name
                                  );
                                  return (
                                    <Form.Item
                                      name={[df.name, "modelNo"]}
                                      style={{ margin: 0 }}
                                    >
                                      <Input
                                        placeholder="Model No"
                                        readOnly
                                        disabled={isPreFilled}
                                      />
                                    </Form.Item>
                                  );
                                },
                              },
                              {
                                title: "Chassis No",
                                render: (_, df) => {
                                  const isPreFilled = isDetailPreFilled(
                                    carIndex,
                                    df.name
                                  );
                                  return (
                                    <Form.Item
                                      name={[df.name, "chassisNo"]}
                                      style={{ margin: 0 }}
                                    >
                                      <Input
                                        placeholder="Chassis No"
                                        readOnly
                                        disabled={isPreFilled}
                                      />
                                    </Form.Item>
                                  );
                                },
                              },
                              {
                                title: "Action",
                                render: (_, df) => {
                                  const isPreFilled = isDetailPreFilled(
                                    carIndex,
                                    df.name
                                  );
                                  if (isPreFilled) return null;
                                  return (
                                    <Button
                                      danger
                                      size="small"
                                      onClick={() =>
                                        handleRemoveDetail(carIndex, df.name)
                                      }
                                    >
                                      Remove
                                    </Button>
                                  );
                                },
                              },
                            ]}
                          />

                          {!isAllDetailsFilled && (
                            <Button
                              type="dashed"
                              onClick={() => handleAddDetail(carIndex)}
                              style={{ marginTop: 10 }}
                            >
                              + Add Detail
                            </Button>
                          )}
                        </>
                      )}
                    </Form.List>
                  </Card>
                );
              })
            }
          </Form.List>

          {/* Save Changes Button */}
          {showSaveButtons && (
            <div style={{ marginTop: 16 }}>
              <Button
                type="primary"
                onClick={handleSaveChanges}
                loading={isSubmitting}
                style={{ marginRight: 8 }}
              >
                Save Changes
              </Button>
              <Button onClick={closeDetailattch}>Back</Button>
            </div>
          )}

          {!showSaveButtons && (
            <div style={{ marginTop: 16 }}>
              <Button onClick={closeDetailattch}>Back</Button>
            </div>
          )}
        </Form>
      </Card>

      {/* Confirmation Modal */}
      <Modal
        title="Confirm Update"
        open={showModal}
        onOk={handleModalOk}
        onCancel={handleModalCancel}
        okText="Yes, Update"
        cancelText="Cancel"
        confirmLoading={isSubmitting}
      >
        <p>
          Once you update, this action cannot be undone. Are you sure you want
          to proceed?
        </p>
      </Modal>
    </div>
  );
};

const mapStateToProps = (state: any) => ({});

export default connect(mapStateToProps, {
  fetchAllCars: actionCarCreators.fetchCar,
  fetchAvailableGRNItems: actionGRNCreators.fetchAvailableGRNItemsOnly,
  updateCarPerforma: actionCarPerformaCreators.updateCarPerforma,
})(CarPerformaSpecUpdate);
