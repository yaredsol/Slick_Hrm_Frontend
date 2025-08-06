import React, { useEffect, useRef } from "react";
import { Button, Card, Form, Input, notification, Row, Col } from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { connect } from "react-redux";
import { CARBRAND } from "../../../state/actions/actionCarBrand";
import * as carBrandActions from "../../../state/actionCreators/carBrandActions";

interface CarBrandFormValues {
  id: string;
  brandName: string;
  description: string;
  daysUntilHardDelete: number;
}

interface CreateCarBrandProps {
  viewMode: "new" | "edit";
  selectedCarBrand?: CarBrandFormValues;
  closeedit: () => void;
  onSuccess?: () => void;
  createCarBrand: (
    data: CARBRAND,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
  updateCarBrand: (
    id: string,
    data: Partial<CARBRAND>,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
}

const initialFieldValues: CarBrandFormValues = {
  id:"",
  brandName: "",
  description: "",
  daysUntilHardDelete: 45,
};

const CreateCarBrand: React.FC<CreateCarBrandProps> = ({
  viewMode = "new",
  selectedCarBrand,
  closeedit,
  onSuccess,
  createCarBrand,
  updateCarBrand,
}) => {
  const [form] = Form.useForm();
  const [api, contextHolder] = notification.useNotification();
  const initialValues = useRef<CarBrandFormValues>(initialFieldValues);
  

 
   // Initialize form values
   useEffect(() => {
     if (viewMode === "edit" && selectedCarBrand) {
       const editValues = {
         id: selectedCarBrand?.id,
         brandName: selectedCarBrand.brandName,
         description:selectedCarBrand.description,
         daysUntilHardDelete: selectedCarBrand.daysUntilHardDelete,
       };
       initialValues.current = editValues;
       form.setFieldsValue(editValues);
     } else {
       const newValues = {
         ...initialFieldValues,
         id: generateTempId(),
       };
       initialValues.current = newValues;
       form.setFieldsValue(newValues);
     }
   }, [form, viewMode, selectedCarBrand]);

     const generateTempId = (): string => {
    return `temp-${Math.random().toString(36).substr(2, 9)}`;
  };
 
  const handleError = (error: any) => {
    api.error({
      message: "Error",
      description: error?.message || "An error occurred",
      placement: "topRight",
      duration: 4.5,
    });
  };

  const onFinish = async (values: CarBrandFormValues) => {
  try {
    const Carbranddata: CARBRAND = {
      id: values.id,
      brandName: values.brandName,
      description: values.description || "",
      daysUntilHardDelete: values.daysUntilHardDelete,
    };

    if (viewMode === "new") {
      await createCarBrand(Carbranddata, () => {
        onSuccess?.();
        closeedit();
        form.resetFields();
      }, handleError);
    } else {
      await updateCarBrand(
        values.id,
        Carbranddata,
        () => {
          onSuccess?.();
          closeedit();
        },
        handleError
      );
    }
  } catch (error) {
    handleError(error);
  }
};


const handleReset = () => {
    if (viewMode === "edit" && selectedCarBrand) {
      form.setFieldsValue({
        ...initialFieldValues,
        id: selectedCarBrand.id,
      });
    } else {
      form.setFieldsValue({
        ...initialFieldValues,
        id: generateTempId(),
      });
    }
  };
  return (
    <div className="insidefrontcontainer">
      {contextHolder}
      <Card
        title={viewMode === "new" ? "Create Car Brand" : "Update Car Brand"}
        extra={
          <Button
            type="text"
            icon={<CloseCircleOutlined />}
            onClick={() => {
              closeedit();
              handleReset();
            }}
          />
        }
      >
       <Form
                 form={form}
                 layout="vertical"
                 className="formcss"
                 onFinish={onFinish}
                 initialValues={initialValues.current}
               >
                 {/* Hidden ID field - required but not visible to users */}
                 <Form.Item name="id" hidden>
                   <Input type="hidden" />
        </Form.Item>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="brandName"
                label="Brand Name"
                rules={[
                  { required: true, message: "Please enter brand name!" },
                  {
                    pattern: /^[a-zA-Z\s]*$/,
                    message: "Use only letters and spaces!",
                  },
                ]}
              >
                <Input placeholder="Enter brand name" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="description" label="Description">
                <Input.TextArea rows={3} placeholder="Enter description" />
              </Form.Item>
              <Form.Item>
                <Button
                  type="primary"
                  htmlType="submit"
                  style={{ marginRight: 8 }}
                >
                  {viewMode === "new" ? "Submit" : "Update"}
                </Button>
                <Button htmlType="button" onClick={handleReset}>
                  Reset
                </Button>
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Card>
    </div>
  );
};

const mapStateToProps = (state: any) => ({});

const mapDispatchToProps = {
  createCarBrand: carBrandActions.createCarBrand,
  updateCarBrand: carBrandActions.updateCarBrand,
};

export default connect(mapStateToProps, mapDispatchToProps)(CreateCarBrand);
