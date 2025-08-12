import React from "react";
import { Card, Col, Row, Input, AutoComplete, InputNumber } from "antd";
import { connect } from "react-redux";
import { CAR } from "../../../state/actions/actionCar";

interface DetailCarProps {
  selectedCar: CAR;
  bodyTypeName: string;
  brandName: string;
  colorName: string;
  driveTypeName: string;
  fuelTypeName: string;
  bodyTypeOptions: { value: string; label: string }[];
  brandOptions: { value: string; label: string }[];
  colorOptions: { value: string; label: string }[];
  driveTypeOptions: { value: string; label: string }[];
  fuelTypeOptions: { value: string; label: string }[];
}

const DetailCar: React.FC<DetailCarProps> = ({
  selectedCar,
  bodyTypeName,
  brandName,
  colorName,
  driveTypeName,
  fuelTypeName,
  bodyTypeOptions,
  brandOptions,
  colorOptions,
  driveTypeOptions,
  fuelTypeOptions,
}) => {
  return (
    <div className="insidefrontcontainer">
      <Card title="Car Details">
        <Row gutter={16}>
          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Car Name
              </label>
              <Input
                value={selectedCar.carName}
                readOnly
                bordered
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Car Short Name
              </label>
              <Input
                value={selectedCar.carShortName}
                readOnly
                bordered
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Body Type
              </label>
              <AutoComplete
                options={bodyTypeOptions}
                value={bodyTypeName}
                onChange={(val) => console.log("Selected body type:", val)}
                style={{ width: "100%", background: "#f5f5f5" }}
              />
            </div>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Brand
              </label>
              <AutoComplete
                options={brandOptions}
                value={brandName}
                disabled
                style={{ width: "100%", background: "#f5f5f5" }}
              />
            </div>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Color
              </label>
              <AutoComplete
                options={colorOptions}
                value={colorName}
                disabled
                style={{ width: "100%", background: "#f5f5f5" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Engine Description
              </label>
              <Input.TextArea
                rows={2}
                value={selectedCar.engineDescription}
                readOnly
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>
          </Col>

          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Drive Type
              </label>
              <AutoComplete
                options={driveTypeOptions}
                value={driveTypeName}
                disabled
                style={{ width: "100%", background: "#f5f5f5" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Fuel Type
              </label>
              <AutoComplete
                options={fuelTypeOptions}
                value={fuelTypeName}
                disabled
                style={{ width: "100%", background: "#f5f5f5" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Battery Capacity
              </label>
              <Input
                value={selectedCar.batteryCapacity}
                readOnly
                bordered
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Battery Fuel Range
              </label>
              <Input
                value={selectedCar.batteryFuelRange}
                readOnly
                bordered
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Top Speed
              </label>
              <Input
                value={selectedCar.topSpeed}
                readOnly
                bordered
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Year
              </label>
              <Input
                value={selectedCar.year}
                readOnly
                bordered
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Transmission
              </label>
              <Input
                value={selectedCar.transmission}
                readOnly
                bordered
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Number of Seats
              </label>
              <InputNumber
                value={selectedCar.noOfSeat ? Number(selectedCar.noOfSeat) : undefined}
                readOnly
                style={{ width: '100%', background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Other Specifications
              </label>
              <Input.TextArea
                rows={2}
                value={selectedCar.otherSpec}
                readOnly
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>
          </Col>
        </Row>
      </Card>
    </div>
  );
};

const mapStateToProps = (state: any, ownProps: any) => {
  const selectedCar: CAR = ownProps.selectedCar;

  // Get names from entities
  const bodyTypeEntities = state.carBodyType?.entities || {};
  const brandEntities = state.carBrand?.entities || {};
  const colorEntities = state.carColor?.entities || {};
  const driveTypeEntities = state.carDriveType?.entities || {};
  const fuelTypeEntities = state.fuelType?.entities || {};

  const bodyType = bodyTypeEntities[selectedCar.CarBodyTypeId];
  const brand = brandEntities[selectedCar.CarBrandId];
  const color = colorEntities[selectedCar.CarColorId];
  const driveType = driveTypeEntities[selectedCar.CarDriveTypeId];
  const fuelType = fuelTypeEntities[selectedCar.FuelTypeId];

  // Prepare options for dropdowns
  const bodyTypeOptions = Object.values(bodyTypeEntities).map((type: any) => ({
    value: type.id,
    label: type.CarBodyType,
  }));

  const brandOptions = Object.values(brandEntities).map((brand: any) => ({
    value: brand.id,
    label: brand.brandName,
  }));

  const colorOptions = Object.values(colorEntities).map((color: any) => ({
    value: color.id,
    label: color.colorName,
  }));

  const driveTypeOptions = Object.values(driveTypeEntities).map((type: any) => ({
    value: type.id,
    label: type.driveTypeName,
  }));

  const fuelTypeOptions = Object.values(fuelTypeEntities).map((type: any) => ({
    value: type.id,
    label: type.name,
  }));

  return {
    selectedCar,
    bodyTypeName: bodyType ? bodyType.CarBodyType : "Unknown Body Type",
    brandName: brand ? brand.brandName : "Unknown Brand",
    colorName: color ? color.colorName : "Unknown Color",
    driveTypeName: driveType ? driveType.driveTypeName : "Unknown Drive Type",
    fuelTypeName: fuelType ? fuelType.name : "Unknown Fuel Type",
    bodyTypeOptions,
    brandOptions,
    colorOptions,
    driveTypeOptions,
    fuelTypeOptions,
  };
};

export default connect(mapStateToProps)(DetailCar);