// // components/Carsale/CreateCarsale.tsx

// import React, { useEffect, useState, useRef } from "react";
// import {
//   Button,
//   Card,
//   Form,
//   Input,
//   InputNumber,
//   notification,
//   Row,
//   Col,
//   AutoComplete,
//   Spin,
//   Select,
// } from "antd";
// import { CloseCircleOutlined } from "@ant-design/icons";
// import { connect } from "react-redux";
// import * as actionCreators from "../../../state/actionCreators/carsaleActions";
// import { CAR_SALE } from "../../../state/actions/actionCarsale";
// import * as actionCarCreators from "../../../state/actionCreators/carActions";
// // import * as actionChassisCreators from "../../../state/actionCreators/chassisActions";

// interface CarsaleFormValues {
//   id?: string;
//   carId: string;
//   carName: string;
//   unitPrice: number;
//   motorNumber: string;
//   modelNumber: string;
//   chancyNumber: string;
// }

// interface CreateCarsaleProps {
//   viewMode: "new" | "edit";
//   selectedCarsale?: CarsaleFormValues;
//   closeedit: () => void;
//   onSuccess?: () => void;
//   createCarsale: (
//     data: CAR_SALE,
//     onSuccess: () => void,
//     onError: (error: any) => void
//   ) => Promise<void>;
//   updateCarsale: (
//     id: string,
//     data: Partial<CAR_SALE>,
//     onSuccess: () => void,
//     onError: (error: any) => void
//   ) => Promise<void>;
//   fetchCar: (
//     onSuccess: (data: any) => void,
//     onError: (error: any) => void
//   ) => Promise<void>;
//   fetchChassisByCarId: (
//     carId: string,
//     onSuccess: (data: any[]) => void,
//     onError: (error: any) => void
//   ) => Promise<void>;
// }

// const initialFieldValues: CarsaleFormValues = {
//   carId: "",
//   carName: "",
//   unitPrice: 0,
//   motorNumber: "",
//   modelNumber: "",
//   chancyNumber: "",
// };

// const CreateCarsale: React.FC<CreateCarsaleProps> = ({
//   viewMode = "new",
//   selectedCarsale,
//   closeedit,
//   onSuccess,
//   createCarsale,
//   updateCarsale,
//   fetchCar,
//   fetchChassisByCarId,
// }) => {
//   const [form] = Form.useForm();
//   const [api, contextHolder] = notification.useNotification();
//   const initialValues = useRef<CarsaleFormValues>(initialFieldValues);

//   const [fetchCarOptions, setCarOptions] = useState<
//     { value: string; label: string }[]
//   >([]);
//   const [chassisOptions, setChassisOptions] = useState<
//     { value: string; label: string; motorNumber: string; modelNumber: string }[]
//   >([]);
//   const [isLoading, setIsLoading] = useState(false);
//   const [selectedCarLabel, setSelectedCarLabel] = useState<string>("");

//   // Fetch cars
//   useEffect(() => {
//     setIsLoading(true);
//     fetchCar(
//       (data) => {
//         const options = Array.isArray(data)
//           ? data.map((car: { id: string; carName: string }) => ({
//               value: car.id,
//               label: car.carName,
//             }))
//           : [];
//         setCarOptions(options);
//         setIsLoading(false);

//         if (viewMode === "edit" && selectedCarsale?.carId) {
//           const selectedOption = options.find(
//             (option) => option.value === selectedCarsale.carId
//           );
//           if (selectedOption) {
//             form.setFieldsValue({
//               carId: selectedOption.value,
//               carName: selectedOption.label,
//             });
//             setSelectedCarLabel(selectedOption.label);
//             // Fetch chassis if editing
//             fetchChassisForCar(selectedOption.value);
//           }
//         }
//       },
//       (error) => {
//         console.error("Error details:", error);
//         api.error({
//           message: "Error",
//           description: error?.message || "Failed to fetch Cars",
//           placement: "topRight",
//           duration: 4.5,
//         });
//         setCarOptions([]);
//         setIsLoading(false);
//       }
//     );
//   }, [fetchCar, viewMode, selectedCarsale, form, api]);

//   // Initialize form values
//   useEffect(() => {
//     if (viewMode === "edit" && selectedCarsale) {
//       const transformedCarsale: CarsaleFormValues = {
//         id: selectedCarsale.id,
//         carId: selectedCarsale.carId ?? "",
//         carName: selectedCarsale.carName ?? "",
//         unitPrice: selectedCarsale.unitPrice ?? 0,
//         motorNumber: selectedCarsale.motorNumber ?? "",
//         modelNumber: selectedCarsale.modelNumber ?? "",
//         chancyNumber: selectedCarsale.chancyNumber ?? "",
//       };
//       initialValues.current = transformedCarsale;
//       form.setFieldsValue(transformedCarsale);
//     } else {
//       const newValues = {
//         ...initialFieldValues,
//         id: generateTempId(),
//       };
//       initialValues.current = newValues;
//       form.setFieldsValue(initialFieldValues);
//     }
//   }, [form, viewMode, selectedCarsale]);

//   // Helper function to generate temporary ID for new records
//   const generateTempId = (): string => {
//     return `temp-${Math.random().toString(36).substr(2, 9)}`;
//   };

//   const handleError = (error: any) => {
//     api.error({
//       message: "Error",
//       description: error?.message || "An error occurred",
//       placement: "topRight",
//       duration: 4.5,
//     });
//   };

//   // Fetch chassis list for a car
//   const fetchChassisForCar = (carId: string) => {
//     fetchChassisByCarId(
//       carId,
//       (data) => {
//         const options = data.map(
//           (chassis: {
//             chassisNumber: string;
//             motorNumber: string;
//             modelNumber: string;
//           }) => ({
//             value: chassis.chassisNumber,
//             label: chassis.chassisNumber,
//             motorNumber: chassis.motorNumber,
//             modelNumber: chassis.modelNumber,
//           })
//         );
//         setChassisOptions(options);
//       },
//       handleError
//     );
//   };

//   const onFinish = async (values: CarsaleFormValues) => {
//     try {
//       const carsaleData: CAR_SALE = {
//         id:
//           viewMode === "edit" && selectedCarsale?.id ? selectedCarsale.id : "",
//         carId: values.carId,
//         carName: values.carName,
//         unitPrice: values.unitPrice,
//         motorNumber: values.motorNumber,
//         modelNumber: values.modelNumber,
//         chancyNumber: values.chancyNumber,
//       };

//       if (viewMode === "new") {
//         await createCarsale(
//           carsaleData,
//           () => {
//             if (onSuccess) onSuccess();
//             closeedit();
//             form.resetFields();
//             setSelectedCarLabel("");
//           },
//           handleError
//         );
//       } else if (selectedCarsale?.id) {
//         await updateCarsale(
//           selectedCarsale.id,
//           carsaleData,
//           () => {
//             if (onSuccess) onSuccess();
//             closeedit();
//             setSelectedCarLabel("");
//           },
//           handleError
//         );
//       }
//     } catch (error) {
//       handleError(error);
//     }
//   };

//   const handleReset = () => {
//     if (viewMode === "edit" && selectedCarsale) {
//       form.setFieldsValue({
//         ...initialFieldValues,
//         id: selectedCarsale.id,
//       });
//       setSelectedCarLabel("");
//     } else {
//       form.setFieldsValue({
//         ...initialFieldValues,
//         id: generateTempId(),
//       });
//       setSelectedCarLabel("");
//     }
//   };

//   const handleCarChange = (value: string, option: any) => {
//     form.setFieldsValue({ carId: value, carName: option.label });
//     setSelectedCarLabel(option.label);
//     fetchChassisForCar(value);
//   };

//   const handleChassisSelect = (value: string, option: any) => {
//     form.setFieldsValue({
//       chancyNumber: value,
//       motorNumber: option.motorNumber,
//       modelNumber: option.modelNumber,
//     });
//   };

//   return (
//     <div className="insidefrontcontainer">
//       {contextHolder}
//       <Card
//         title={viewMode === "new" ? "Create Car Sale" : "Update Car Sale"}
//         extra={
//           <Button
//             type="text"
//             icon={<CloseCircleOutlined />}
//             onClick={() => {
//               closeedit();
//               handleReset();
//             }}
//           />
//         }
//       >
//         <Form
//           form={form}
//           layout="vertical"
//           className="formcss"
//           onFinish={onFinish}
//         >
//           <Row gutter={16}>
//             <Col span={12}>
//               <Form.Item
//                 name="carName"
//                 label="Car"
//                 rules={[
//                   {
//                     required: true,
//                     message: "Please select a Car!",
//                   },
//                 ]}
//               >
//                 <Spin spinning={isLoading}>
//                   <AutoComplete
//                     options={fetchCarOptions}
//                     onSelect={handleCarChange}
//                     onChange={(value, option) => {
//                       if (!value) {
//                         form.setFieldsValue({ carName: "" });
//                         setSelectedCarLabel("");
//                       } else if (!Array.isArray(option) && option) {
//                         form.setFieldsValue({ carName: option.value });
//                         setSelectedCarLabel(option.label);
//                       } else {
//                         setSelectedCarLabel(value);
//                       }
//                     }}
//                     value={selectedCarLabel}
//                     placeholder="Select Car"
//                     filterOption={(inputValue, option) =>
//                       option?.label
//                         ? String(option.label)
//                             .toUpperCase()
//                             .includes(String(inputValue).toUpperCase())
//                         : false
//                     }
//                     disabled={isLoading}
//                     notFoundContent={isLoading ? "Loading..." : "No Car found"}
//                   />
//                 </Spin>
//               </Form.Item>

//               <Form.Item
//                 name="unitPrice"
//                 label="Unit Price"
//                 rules={[
//                   { required: true, message: "Please input unit price!" },
//                   {
//                     type: "number",
//                     min: 0,
//                     message: "Price must be a positive number!",
//                   },
//                 ]}
//               >
//                 <InputNumber
//                   style={{ width: "100%" }}
//                   placeholder="Enter unit price"
//                   min={0}
//                   step={0.01}
//                   formatter={(value) =>
//                     `$ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",")
//                   }
//                   parser={(value) =>
//                     parseFloat(value?.replace(/\$\s?|(,*)/g, "") || "0") as 0
//                   }
//                 />
//               </Form.Item>

//               <Form.Item
//                 name="motorNumber"
//                 label="Motor Number"
//                 rules={[
//                   { required: true, message: "Please input motor number!" },
//                 ]}
//               >
//                 <Input placeholder="Enter motor number" />
//               </Form.Item>
//             </Col>

//             <Col span={12}>
//               <Form.Item
//                 name="modelNumber"
//                 label="Model Number"
//                 rules={[
//                   { required: true, message: "Please input model number!" },
//                 ]}
//               >
//                 <Input placeholder="Enter model number" />
//               </Form.Item>

//               <Form.Item
//                 name="chancyNumber"
//                 label="Chassis Number"
//                 rules={[
//                   {
//                     required: true,
//                     message: "Please select a chassis number!",
//                   },
//                 ]}
//               >
//                 <Select
//                   options={chassisOptions}
//                   onSelect={handleChassisSelect}
//                   placeholder="Select chassis number"
//                 />
//               </Form.Item>

//               <Form.Item>
//                 <Button
//                   type="primary"
//                   htmlType="submit"
//                   style={{ marginRight: 8 }}
//                 >
//                   {viewMode === "new" ? "Submit" : "Update"}
//                 </Button>
//                 <Button htmlType="button" onClick={handleReset}>
//                   Reset
//                 </Button>
//               </Form.Item>
//             </Col>
//           </Row>
//         </Form>
//       </Card>
//     </div>
//   );
// };

// const mapStateToProps = (state: any) => ({});

// const mapActionsToProps = {
//   createCarsale: actionCreators.createCarsale,
//   updateCarsale: actionCreators.updateCarsale,
//   fetchCar: actionCarCreators.fetchCar,
//   fetchChassisByCarId: actionChassisCreators.fetchChassisByCarId,
// };

// export default connect(mapStateToProps, mapActionsToProps)(CreateCarsale);
