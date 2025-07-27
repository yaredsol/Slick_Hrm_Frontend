import React, { useState, useEffect } from "react";
import { Grid, Button } from "@mui/material";
import { Form } from "../../../uicontrols/commonFormControls/Form";
import { makeStyles } from "tss-react/mui";
import { connect } from "react-redux";
import Controls from "../../../uicontrols/commonFormControls/Controls";
import { Card, Col, Row } from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { useFormik } from "formik";
import * as Yup from "yup";
import Notification from "../../../uicontrols/Notification";
import * as actionCreators from "../../../state/actionCreators/performaAction";
import * as actionBincard from "../../../state/actionCreators/binCardAction";
import AutocompleteComponent from "../../../uicontrols/commonFormControls/AutoComplete";
import { faLeaf } from "@fortawesome/free-solid-svg-icons";

interface CONTROL_STATE {
    performaInvoiceId: any
    stockCardListId: any
    unitPrice: any
    retailUnitPrice: any
    quantity: any
}

const initialFieldValues: CONTROL_STATE = {
    performaInvoiceId: "",
    stockCardListId: "",
    unitPrice: "",
    retailUnitPrice: "",
    quantity: "",
};

// *********** Code For:- The CSS code using useStyle***********
const useStyles = makeStyles<any>()((theme) => ({
    root: {
        "& .MuiTextField-root ": {
            margin: theme.spacing(1),
            Width: "40%",
        },
    },
    smMargin: {
        margin: theme.spacing(1),
    },
    divcontiner: {},
}));

const AddItemsList = ({ ...props }) => {
    const [viewModeList, setViewModeList] = useState("new");
    const [selectedProformaList, setselectedProformaList] = useState<any>(
        props.selectedProformaList
    );
    const [selectedProforma, setselectedProforma] = useState<any>(
        props.selectedProforma
    );
    const [resetKey, setResetKey] = React.useState(0);
    const { classes, cx } = useStyles({});
    const { className } = props;
    const [isLoading, setIsLoading] = useState(false);
    const [isSubmitLoading, setIsSubmitLoading] = useState(false);
    const itemOptions = props.bincardlistnamestate.map((item: any) => ({
        id: item.id,
        name: item.name
    }));

    const getSelectedItem = (value: string) =>
        itemOptions.find((option: { name: string; }) => option.name === value);

    useEffect(() => {
        setViewModeList(props.viewModeList);
        setselectedProformaList(props.selectedProformaList);
        if (props.viewModeList === "new") {
            formik.resetForm({
                values: initialFieldValues,
            });
        }
    }, [props.viewModeList, props.selectedProformaList]);



    const [notify, setNotify] = useState({
        isOpen: false,
        message: "",
        type: "",
    });

    const onUpdateSuccess = () => {
        setNotify({
            isOpen: true,
            message: "Success Alert:- Proforma Item is Updated successfully !",
            type: "primary",
        });
        setTimeout(() => {
            props.closeedit();
        }, 2000);
        setIsSubmitLoading(false);

    };

    const onUpdateError = (action: any) => {
        setNotify({
            isOpen: true,
            message: action,
            type: "error",
        });
        setIsSubmitLoading(false);

    };
    const onCreateSuccess = () => {
        setNotify({
            isOpen: true,
            message: "Success Alert:- Proforma Item is Created Successfully !",
            type: "primary",
        });
        setTimeout(() => {
            setIsLoading(false);
            props.closeedit();

        }, 2000);
        setIsSubmitLoading(false);

    };

    const onCreateError = (action: any) => {
        setNotify({
            isOpen: true,
            message: action,
            type: "error",
        });
        setIsSubmitLoading(false);

    };
    const numberRegExp = /^\d+(\.\d{0,2})?$/;
    const validationSchema = Yup.object().shape({
        quantity: Yup.string()
            .required("Quantity is required !")
            .matches(numberRegExp, "Please Insert The Correct Input "),
        unitPrice: Yup.string()
            .required("Unit Price is required !")
            .matches(numberRegExp, "Please Insert The Correct Input "),

    });
    useEffect(() => {
        props.fetchAllBincard();
    }, []);
    const formik = useFormik({
        initialValues: selectedProformaList,
        onSubmit: (values) => {
            setIsSubmitLoading(true);
            values.performaInvoiceId = selectedProforma.id;
            if (props.viewModeList === "new") {
                props.addItemsList(values, onCreateSuccess, onCreateError);
            } else {
                props.updatePerformaItem(
                    selectedProformaList.id,
                    values,
                    onUpdateSuccess,
                    onUpdateError
                );
            }
        },
        validationSchema: validationSchema,
    });

    const onReset = () => {
        formik.resetForm({
            values: initialFieldValues,
        });
        setResetKey((prevKey) => prevKey + 1);

    }
    return (
        <div className="insidefrontcontainer">
            <Card
                title={viewModeList == "new" ? "Add Proforma Item List" : "Update Proforma Item List"}
                extra={
                    <a onClick={props.closeedit}>
                        <CloseCircleOutlined translate={undefined} />
                    </a>
                }
            >
                <Grid alignItems="left">
                    <Form
                        autoComplete="off"
                        noValidate
                        className={cx(classes.root, className)}
                        onSubmit={formik.handleSubmit}
                    >

                        <Row gutter={[16, 16]} style={{ display: "flex", flexWrap: "wrap" }}>
                            <AutocompleteComponent
                                style={{
                                    flexGrow: 1, // Ensures the component grows within the flex container
                                    width: "100%", // Spans full width for responsiveness
                                    maxWidth: "1000px", // Optional: Set a maximum width for large screens
                                }}
                                key={resetKey}
                                name="stockCardListId"
                                label="Item Description"
                                value={formik.values.itemName}
                                onChange={(value: string) => {
                                    const selectedOption = getSelectedItem(value);
                                    formik.setFieldValue(
                                        "stockCardListId",
                                        selectedOption?.id
                                    );
                                }}
                                error={
                                    formik.touched.stockCardListId && formik.errors.stockCardListId
                                        ? formik.errors.stockCardListId
                                        : null
                                }
                                options={itemOptions}
                            />
                        </Row>

                        <Row gutter={[16, 16]} style={{ display: "flex", paddingTop: "10px", }}>

                            <Controls.Input
                                variant="outlined"
                                label="Quantity"
                                {...formik.getFieldProps("quantity")}
                                error={
                                    formik.touched.quantity &&
                                        formik.errors.quantity
                                        ? formik.errors.quantity
                                        : ""
                                }
                            ></Controls.Input>
                            <Controls.Input
                                variant="outlined"
                                label="Unit Price"
                                {...formik.getFieldProps("unitPrice")}
                                error={
                                    formik.touched.unitPrice &&
                                        formik.errors.unitPrice
                                        ? formik.errors.unitPrice
                                        : ""
                                }
                            ></Controls.Input>
                        </Row>
                        <Grid item xs={6} className="buttonholderform">
                            {viewModeList === "new" && (
                                <>
                                    <Button
                                        variant="contained"
                                        color="primary"
                                        type="submit"
                                        className={classes.smMargin}
                                        disabled={isSubmitLoading}
                                    >
                                        {isSubmitLoading ? "Submitting..." : "Submit"}

                                    </Button>

                                    <Button
                                        variant="contained"
                                        color="error"
                                        className={classes.smMargin}
                                        onClick={() => onReset()}
                                    >
                                        Reset
                                    </Button>
                                </>
                            )}
                            {viewModeList === "edit" && (
                                <>
                                    <Button
                                        variant="contained"
                                        color="primary"
                                        type="submit"
                                        className={classes.smMargin}
                                        disabled={isSubmitLoading}

                                    >
                                        {isSubmitLoading ? "Updating..." : "Update"}

                                    </Button>

                                    <Button
                                        variant="contained"
                                        color="error"
                                        className={classes.smMargin}
                                        onClick={() => onReset()}
                                    >
                                        Reset
                                    </Button>
                                </>
                            )}
                        </Grid>
                    </Form>
                </Grid>
            </Card>
            <Notification notify={notify} setNotify={setNotify} />
        </div>
    );
};

const mapStateToProps = (state: any) => ({
    performaitemsstate: state.PERFORMA_REDUCER.performaitemsstate,
    bincardlistnamestate: state.BINCARD_REDUCER.bincardlistnamestate,
});

const mapActionsToProps = {
    addItemsList: actionCreators.createPerformaItem,
    updatePerformaItem: actionCreators.updatePerformaItem,
    fetchAllBincard: actionBincard.fetchBINCARDList,
};

export default connect(mapStateToProps, mapActionsToProps)(AddItemsList as any);
