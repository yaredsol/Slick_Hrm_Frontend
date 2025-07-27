import React, { useState, useEffect } from "react";
import { Grid, Button, FormControl, MenuItem, IconButton, TextField, Autocomplete } from "@mui/material";
import { Form } from "../../../uicontrols/commonFormControls/Form";
import { makeStyles } from "tss-react/mui";
import { connect } from "react-redux";
import Controls from "../../../uicontrols/commonFormControls/Controls";
import { Card, Col, DatePicker, Row } from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { useFormik } from "formik";
import * as Yup from "yup";
import Notification from "../../../uicontrols/Notification";
import * as actionCreators from "../../../state/actionCreators/performaAction";
import * as actionBincard from "../../../state/actionCreators/binCardAction";
import * as actionClient from "../../../state/actionCreators/clientAction";
import RemoveIcon from "@material-ui/icons/Remove";
import AddIcon from "@material-ui/icons/Add";
import dayjs from 'dayjs';

interface CONTROL_STATE {
    clientId: any
    clientName: string
    accountNumber: string
    address: string
    performaInvoiceNoteRequests: any
    performaInvoiceListRequest: any
    performaInvoiceTermAndConditionstRequests: any
    vatPercentage: any,
    date: any,
    status: any
}
const initialFieldValues: CONTROL_STATE = {
    clientId: "",
    clientName: "",
    address: "",
    accountNumber: "",
    performaInvoiceNoteRequests: "",
    performaInvoiceListRequest: "",
    performaInvoiceTermAndConditionstRequests: "",
    vatPercentage: "",
    date: "",
    status: ""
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

const CreateProforma = ({ ...props }) => {
    const [viewMode, setViewMode] = useState("new");
    const [selectedProforma, setselectedProforma] = useState<any>(
        props.selectedProforma
    );
    const { classes, cx } = useStyles({});
    const { className } = props;
    const [isLoading, setIsLoading] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [resetKey, setResetKey] = React.useState(0);
    const itemOptions = props.bincardlistnamestate.map((item: any) => ({
        id: item.id,
        name: item.name
    }));

    const [inputFields, setInputFields] = useState([
        {
            stockCardListId: "",
            quantity: "",
            unitPrice: "",
        },
    ]);
    const [inputFieldsTerm, setInputFieldsTerm] = useState([
        {
            term: "",
            condition: ""
        },
    ]);
    const [inputFieldsNote, setInputFieldsNote] = useState([
        {
            note: ""
        },
    ]);
    const onValidInputError = () => {
        setNotify({
            isOpen: true,
            message: "Please use numbers only !",
            type: "error",
        });
        setTimeout(() => {
            setIsLoading(false);
        }, 2000);
    };

    const numberRegExp = /^\d+(\.\d{0,2})?$/;
    const onHandleChangeInput = (index: number, event: any, name?: any) => {
        let values = [...inputFields];
        const field:
            | "stockCardListId"
            | "quantity"
            | "unitPrice" = name;

        if (name == "quantity") {
            if (!numberRegExp.test(event.target.value)) {
                onValidInputError();
            } else {
                values[index][field] = event.target.value;
                setInputFields(values);
            }
        } else if (name == "unitPrice") {
            if (!numberRegExp.test(event.target.value)) {
                onValidInputError();
            } else {
                values[index][field] = event.target.value;
                setInputFields(values);
            }
        }
        else {
            values[index][field] = event.target.value;
            setInputFields(values);
        }
    };
    const onHandleAddInput = (index: any) => {
        if (
            inputFields[index].stockCardListId == "" ||
            inputFields[index].quantity == "" ||
            inputFields[index].unitPrice == ""
        ) {
            onValidListError();
        } else {
            setInputFields([
                ...inputFields,
                {
                    stockCardListId: "",
                    quantity: "",
                    unitPrice: "",
                },
            ]);
        }
    };
    const onHandleRemoveInput = (index: number) => {
        const fields = [...inputFields];
        fields.splice(index, 1);
        setInputFields(fields);
    };
    const onValidProformaListError = () => {
        setNotify({
            isOpen: true,
            message:
                "Failure Alert:- You have to insert Proforma List to Proforma Invoice !",
            type: "error",
        });
        setTimeout(() => {
            setIsLoading(false);
        }, 2000);
    };

    const onHandleChangeInput2 = (index: number, event: any, name?: any) => {
        let values = [...inputFieldsTerm];
        const field:
            | "term"
            | "condition" = name;
        values[index][field] = event.target.value;
        setInputFieldsTerm(values);
    };
    const onHandleAddInput2 = (index: any) => {
        if (
            inputFieldsTerm[index].term == "" ||
            inputFieldsTerm[index].condition == ""
        ) {
            onValidListError();
        } else {
            setInputFieldsTerm([
                ...inputFieldsTerm,
                {
                    term: "",
                    condition: "",
                },
            ]);
        }
    };
    const onHandleRemoveInput2 = (index: number) => {
        const fields = [...inputFieldsTerm];
        fields.splice(index, 1);
        setInputFieldsTerm(fields);
    };
    const onValidTermListError = () => {
        setNotify({
            isOpen: true,
            message:
                "Failure Alert:- You have to insert Term and Condition !",
            type: "error",
        });
        setTimeout(() => {
            setIsLoading(false);
        }, 2000);
    };
    const clientOptions = props.clientnamestate.map((item: any) => ({
        id: item.id,
        name: item.name
    }));

    const getSelectedClient = (value: string) =>
        clientOptions.find((option: { name: string; }) => option.name === value);
    const onHandleChangeInput3 = (index: number, event: any, name?: any) => {
        let values = [...inputFieldsNote];
        const field:
            "note" = name;
        values[index][field] = event.target.value;
        setInputFieldsNote(values);
    };
    const onHandleAddInput3 = (index: any) => {
        if (
            inputFieldsNote[index].note == ""
        ) {
            onValidListError();
        } else {
            setInputFieldsNote([
                ...inputFieldsNote,
                {
                    note: "",
                },
            ]);
        }
    };
    const onHandleRemoveInput3 = (index: number) => {
        const fields = [...inputFieldsNote];
        fields.splice(index, 1);
        setInputFieldsNote(fields);
    };
    const onValidNoteListError = () => {
        setNotify({
            isOpen: true,
            message:
                "Failure Alert:- You have to insert Note !",
            type: "error",
        });
        setTimeout(() => {
            setIsLoading(false);
        }, 2000);
    };
    useEffect(() => {
        props.fetchAllBincard();
    }, []);
    useEffect(() => {
        props.fetchClient();
    }, []);
    useEffect(() => {
        setViewMode(props.viewMode);
        setselectedProforma(props.selectedProforma);
        if (props.viewMode === "new") {
            formik.resetForm({
                values: initialFieldValues,
            });
        }
    }, [props.viewMode, props.selectedProforma]);

    const [notify, setNotify] = useState({
        isOpen: false,
        message: "",
        type: "",
    });

    const onValidListError = () => {
        setNotify({
            isOpen: true,
            message: "Please insert all fields to add another !",
            type: "error",
        });
        setTimeout(() => {
            setIsLoading(false);
        }, 2000);
    };
    const onCreateSuccess = () => {
        setNotify({
            isOpen: true,
            message: "Success Alert:- Proforma Invoice is Created Successfully !",
            type: "primary",
        });
        setTimeout(() => {
            setIsLoading(false);
            props.closeedit();

        }, 2000);
    };

    const onCreateError = (action: any) => {
        setNotify({
            isOpen: true,
            message: action,
            type: "error",
        });
        setTimeout(() => {
            setIsLoading(false);
        }, 2000);
    };
    const validationSchema = Yup.object().shape({
        clientId: Yup.string()
            .required("Client is required !"),
        address: Yup.string()
            .required("Address is required !"),
        date: Yup.string()
            .required("Date is required !"),
        vatPercentage: Yup.string()
            .required("VAT Percentage  is required !")
            .matches(numberRegExp, "Please Insert The Correct Input "),
    });

    const formik = useFormik({
        initialValues: initialFieldValues,
        onSubmit: (values) => {
            setIsSubmitting(true);
            let isAllProformaListValid = true;
            let isAllTermListValid = true;
            let isAllNoteListValid = true;
            for (let index = 0; index < inputFields.length; index++) {
                if (
                    inputFields[index].stockCardListId == "" ||
                    inputFields[index].quantity == "" ||
                    inputFields[index].unitPrice == ""
                ) {
                    isAllProformaListValid = false;
                }
            }
            for (let index = 0; index < inputFieldsTerm.length; index++) {
                if (
                    inputFieldsTerm[index].term == "" ||
                    inputFieldsTerm[index].condition == ""
                ) {
                    isAllTermListValid = false;
                }
            }
            for (let index = 0; index < inputFieldsNote.length; index++) {
                if (
                    inputFieldsNote[index].note == ""
                ) {
                    isAllNoteListValid = false;
                }
            }
            if (isAllProformaListValid == false) {
                onValidProformaListError();
            }
            else {
                if (isAllTermListValid == false) {
                    onValidTermListError();
                }
                else {
                    if (isAllNoteListValid == false) {
                        onValidNoteListError();
                    }
                    else {
                        values.performaInvoiceListRequest = inputFields;
                        values.performaInvoiceTermAndConditionstRequests = inputFieldsTerm;
                        values.performaInvoiceNoteRequests = inputFieldsNote;
                        props.createProforma(values, onCreateSuccess, onCreateError);
                    }
                }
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
                title={viewMode == "new" ? "Create Proforma Invoice" : "Update Proforma Invoice"}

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
                        <Grid container>
                            <Grid item xs={12}>
                                <Row gutter={[16, 16]}>
                                    <Col xs={24} sm={12} md={12} lg={8}>
                                        <Controls.AutocompleteComponent
                                            key={resetKey}
                                            name="clientId"
                                            label="Client"
                                            value={formik.values.clientName || null}
                                            onChange={(value: string) => {
                                                const selectedOption = getSelectedClient(value);
                                                formik.setFieldValue("clientId", selectedOption?.id || '');
                                                formik.setFieldValue("clientName", selectedOption?.name || '');
                                            }}
                                            error={
                                                formik.touched.clientId && formik.errors.clientId
                                                    ? formik.errors.clientId
                                                    : null
                                            }
                                            options={clientOptions}
                                        />
                                    </Col>
                                    <Controls.Input
                                        variant="outlined"
                                        label="Account Number"
                                        helperText="Bank Account Number like 	CBE: 1000******34"
                                        {...formik.getFieldProps("accountNumber")}
                                        error={
                                            formik.touched.accountNumber &&
                                                formik.errors.accountNumber
                                                ? formik.errors.accountNumber
                                                : ""
                                        }
                                    ></Controls.Input>
                                    <Controls.Input
                                        variant="outlined"
                                        label="Address"
                                        {...formik.getFieldProps("address")}
                                        error={
                                            formik.touched.address &&
                                                formik.errors.address
                                                ? formik.errors.address
                                                : ""
                                        }
                                    ></Controls.Input>
                                    <Controls.Input
                                        variant="outlined"
                                        label="VAT Percentage"
                                        {...formik.getFieldProps("vatPercentage")}
                                        error={
                                            formik.touched.vatPercentage &&
                                                formik.errors.vatPercentage
                                                ? formik.errors.vatPercentage
                                                : ""
                                        }
                                    ></Controls.Input>
                                    <Col xs={24} sm={12} md={12} lg={8}>
                                        <DatePicker
                                            format="YYYY-MM-DD"
                                            required
                                            placeholder="Date of Proforma Invoice"
                                            value={formik.values.date ? dayjs(formik.values.date, 'YYYY-MM-DD') : null}
                                            onChange={(date) => formik.setFieldValue('date', date ? date.format('YYYY-MM-DD') : '')}
                                            onBlur={formik.handleBlur}
                                            style={{
                                                width: '100%',
                                                maxWidth: '357.31px',
                                                height: '52px',
                                                margin: '7px 0px', // top-right-bottom-left
                                            }}
                                        />
                                        {formik.touched.date && formik.errors.date && (
                                            <div style={{ color: 'red' }}>
                                                {typeof formik.errors.date === 'string'
                                                    ? formik.errors.date
                                                    : 'Invalid input'}
                                            </div>
                                        )}
                                    </Col>
                                </Row>

                            </Grid>
                        </Grid>
                        <Grid item xs={12}>
                            <Card title={"Add List of Items"}>
                                {inputFields.map((inputField, index) => {
                                    return (
                                        <><div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                                            <Autocomplete
                                                style={{ flex: 10 }} // Adjust this value to allocate more space
                                                options={itemOptions} // Array of item options
                                                getOptionLabel={(option) => option.name || ""} // Specify what property to display
                                                renderInput={(params) => (
                                                    <TextField
                                                        {...params}
                                                        label="Item Description"
                                                        variant="outlined"
                                                        name="itemId" />
                                                )}
                                                value={itemOptions.find((item: any) => item.id === inputField.stockCardListId) || null} // Set selected value
                                                onChange={(event, newValue) => {
                                                    onHandleChangeInput(
                                                        index,
                                                        { target: { name: "stockCardListId", value: newValue?.id || "" } },
                                                        "stockCardListId"
                                                    );
                                                }}
                                                isOptionEqualToValue={(option, value) => option.id === value.id} // Ensures matching options
                                            />
                                        </div><div style={{ display: "flex", gap: "10px", alignItems: "center" }}>

                                                <TextField
                                                    name="quantity"
                                                    label="Quantity"
                                                    variant="outlined"
                                                    required
                                                    value={inputField.quantity}
                                                    style={{ flex: 1 }}
                                                    onChange={(event) => onHandleChangeInput(index, event, "quantity")} />
                                                <TextField
                                                    name="unitPrice"
                                                    label="Unit Price"
                                                    variant="outlined"
                                                    required
                                                    value={inputField.unitPrice}
                                                    style={{ flex: 1 }}
                                                    onChange={(event) => onHandleChangeInput(index, event, "unitPrice")} />
                                                <IconButton
                                                    disabled={inputFields.length < 2}
                                                    onClick={() => onHandleRemoveInput(index)}
                                                >
                                                    <RemoveIcon />
                                                </IconButton>
                                                <IconButton
                                                    disabled={inputFields.length > 11}
                                                    onClick={() => onHandleAddInput(index)}
                                                >
                                                    <AddIcon />
                                                </IconButton>
                                            </div></>
                                    );
                                })}
                            </Card>
                        </Grid>
                        <Grid item xs={12}>
                            <Card title={"Add List of Term and Conditions"}>
                                {inputFieldsTerm.map((inputField, index) => {
                                    return (
                                        <div style={{ display: "flex", gap: "10px" }}>
                                            <TextField
                                                name="term"
                                                label="Term"
                                                variant="outlined"
                                                multiline
                                                required
                                                value={inputField.term}
                                                onChange={(event) =>
                                                    onHandleChangeInput2(index, event, "term")
                                                }
                                            /><TextField
                                                name="condition"
                                                label="Condition"
                                                variant="outlined"
                                                multiline
                                                required
                                                value={inputField.condition}
                                                onChange={(event) =>
                                                    onHandleChangeInput2(index, event, "condition")
                                                }
                                            />
                                            <IconButton
                                                disabled={inputFields.length < 2}
                                                onClick={() => onHandleRemoveInput2(index)}
                                            >
                                                <RemoveIcon />
                                            </IconButton>
                                            <IconButton
                                                disabled={inputFields.length > 11}
                                                onClick={() => onHandleAddInput2(index)}
                                            >
                                                <AddIcon />
                                            </IconButton>
                                        </div>
                                    );
                                })}
                            </Card>
                        </Grid>
                        <Grid item xs={12}>
                            <Card title={"Add List of Notes"}>
                                {inputFieldsNote.map((inputField, index) => {
                                    return (
                                        <div style={{ display: "flex", gap: "10px" }}>
                                            <TextField
                                                name="note"
                                                label="Note"
                                                variant="outlined"
                                                multiline
                                                required
                                                value={inputField.note}
                                                onChange={(event) =>
                                                    onHandleChangeInput3(index, event, "note")
                                                }
                                            />
                                            <IconButton
                                                disabled={inputFields.length < 2}
                                                onClick={() => onHandleRemoveInput3(index)}
                                            >
                                                <RemoveIcon />
                                            </IconButton>
                                            <IconButton
                                                disabled={inputFields.length > 11}
                                                onClick={() => onHandleAddInput3(index)}
                                            >
                                                <AddIcon />
                                            </IconButton>
                                        </div>
                                    );
                                })}
                            </Card>
                        </Grid>
                        <Grid item xs={6} className="buttonholderform">
                            {viewMode === "new" && (
                                <>
                                    <Button
                                        variant="contained"
                                        color="primary"
                                        type="submit"
                                        className={classes.smMargin}
                                        disabled={isSubmitting}
                                    >
                                        {isSubmitting ? "Submitting..." : "Submit"}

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
                            {viewMode === "edit" && (
                                <>
                                    <Button
                                        variant="contained"
                                        color="primary"
                                        type="submit"
                                        className={classes.smMargin}
                                        disabled={isSubmitting}
                                    >
                                        {isSubmitting ? "Updating..." : "Update"}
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
    performastate: state.PERFORMA_REDUCER.performastate,
    bincardlistnamestate: state.BINCARD_REDUCER.bincardlistnamestate,
    clientnamestate: state.CLIENT_REDUCER.clientnamestate,
});

const mapActionsToProps = {
    createProforma: actionCreators.create,
    updateProforma: actionCreators.update,
    fetchAllBincard: actionBincard.fetchBINCARDList,
    fetchClient: actionClient.fetchClient,
};

export default connect(mapStateToProps, mapActionsToProps)(CreateProforma as any);
