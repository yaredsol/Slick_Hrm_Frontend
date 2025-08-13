import React from "react";
import { Card, Col, Row, Input, AutoComplete, InputNumber } from "antd";
import { connect } from "react-redux";
import { CAR } from "../../../state/actions/actionCar";

interface DetailCarProps {
  selectedCar: CAR;
}

const DetailCar: React.FC<DetailCarProps> = ({
  selectedCar,
}) => {
  console.log("selected car",selectedCar)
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
                 value={selectedCar.CarBodyTypeId}
                  disabled
                  style={{ width: "100%", background: "#f5f5f5" }}
                />
              </div>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Brand
              </label>
             <AutoComplete
                 value={selectedCar.CarBrandId}
                  disabled
                  style={{ width: "100%", background: "#f5f5f5" }}
                />
              </div>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Color
              </label>
              <AutoComplete
                 value={selectedCar.CarColorId}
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
                 value={selectedCar.CarDriveTypeId}
                  disabled
                  style={{ width: "100%", background: "#f5f5f5" }}
                />
              </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Fuel Type
              </label>
              <AutoComplete
                 value={selectedCar.FuelTypeId}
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

};

export default connect(mapStateToProps)(DetailCar);