import React, { useEffect, useRef, useState } from "react";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/performaAction";
import CreateProforma from "../Create";
import EditPerforma from "../Edit";
import DetailProforma from "../Detail";
import { Grid, IconButton, Paper, Tooltip } from "@mui/material";
import { Typographyh6 } from "../../../uicontrols/Typography";
import Button from "@mui/material/Button";
import AddIcon from "@mui/icons-material/AddTask";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPrint, faEdit, faArchive } from "@fortawesome/free-solid-svg-icons";
import Notification from "../../../uicontrols/Notification";
import Controls from "../../../uicontrols/commonFormControls/Controls";
import { Card, Dropdown, Input, Menu, Space, Table } from "antd";
import { CollectionQuery } from "../../../shared/collection-query/collection.model";
import { userStorageService } from "../../../shared/service/user-storage-services";
import { useNavigate } from "react-router-dom";
import { CSVLink } from "react-csv";
import exportPDF from "../../../shared/service/importPdf";
import { PDF } from "../../../shared/service/model/pdf";
import { DownOutlined } from "@ant-design/icons";
import { useReactToPrint } from "react-to-print";
import Backdrop from "@mui/material/Backdrop";
import Box from "@mui/material/Box";
import Modal from "@mui/material/Modal";
import Fade from "@mui/material/Fade";
import Typography from "@mui/material/Typography";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import PhoneInTalkIcon from "@mui/icons-material/PhoneInTalk";
import OpenInBrowserIcon from "@mui/icons-material/OpenInBrowser";
import { BreadCrumb } from "../../../uicontrols/BreadCrumb";
import IconDashboard from "@mui/icons-material/Dashboard";
import SendWarehouseReq from "../SendWarehouseReq";
import PersonIcon from '@mui/icons-material/Person';
import { appUrl } from "../../../AppURI";
import InsertDriveFileIcon from '@mui/icons-material/InsertDriveFile';

const style = {
    position: "absolute",
    top: "50%",
    left: "50%",
    right: "25%",
    transform: "translate(-50%, -50%)",
    width: 800,
    bgcolor: "background.paper",
    border: "2px solid gray",
    boxShadow: 10,
    borderRadius: 2,
    p: 4,
    overflow: "scroll",
    height: "95%",
    display: "block",
};

interface CONTROL_STATE {
    name: string
    referenceNumber: string
}

const initialFieldValues: CONTROL_STATE = {
    name: "",
    referenceNumber: "",
};

const typographydata = {
    data: "Proforma Invoice",
};

const breadcrumpdata = [
    {
        urllink: "/home",
        icon: <IconDashboard />,
        label: "Home",
    },
    {
        icon: <PersonIcon />,

        label: "Client",
    },
    {
        icon: "",
        label: "Proforma Invoice",
    },
];

const Proforma = ({ ...props }) => {
    const [pageSize, setPageSize] = useState(10);
    const [pageNumber, setPageNumber] = useState(5);
    const [isLoading, setIsLoading] = useState(false);
    const [viewMode, setViewMode] = useState("list");
    const [selectedProforma, setselectedProforma] = useState();
    const navigate = useNavigate();
    const [open, setOpen] = React.useState(false);
    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);
    const [request, setRequest] = useState<CollectionQuery>({
        pageNumber: 1,
        pageSize: 5,
        filters: [],
    });
    useEffect(() => {
        if (userStorageService.currentUserPermission("View Proforma Invoice") === false) {
            navigate("/unauthorizedPrivilege");
        }
    }, []);
    const onSearch = (query: string) => {
        setRequest((prev) => {
            return { ...prev, search: query };
        });
    };
    const [notify, setNotify] = useState({
        isOpen: false,
        message: "",
        type: "",
    });
    const [confirmDialog, setConfirmDialog] = useState({
        isOpen: false,
        title: "",
        subTitle: "",
    });
    // *********** Code Started For:- Notification and Confirmation Dialog UseState is define here.***********
    const DeleteSuccess = () => {
        setSelectedRowKeys([]);
        setIsLoading(false);

        setNotify({
            isOpen: true,
            message: "Success Alert:- Proforma Invoice is successfully Deleted.",
            type: "primary",
        });
    };
    const DeleteError = (action: any) => {
        setIsLoading(false);
        setNotify({
            isOpen: true,
            message: action,
            type: "error",
        });
    };
    // ***********Code Started For:- Delete Popup called by edit icon button clicked***********
    //@ts-ignore
    const onDelete = (id) => {
        setConfirmDialog({
            ...confirmDialog,
            isOpen: false,
        });
        try {
            props.deleteProforma(id, DeleteSuccess, DeleteError);
        } catch {
            DeleteError();
        }
    };

    //@ts-ignore

    const onFetchAllSuccess = () => {
        setIsLoading(false);
    };

    const onFetchAllError = () => {
        setIsLoading(false);
    };
    useEffect(() => {
        setIsLoading(true);
        props.fetchAllProforma(onFetchAllSuccess, onFetchAllError, request);
    }, [request]);

    const componentRef = useRef<HTMLTableElement>(null);
    const ProformaPrint = useReactToPrint({
        content: () => componentRef.current,
        documentTitle: "Company",
    });

    const ProformaPrintAction = () => {
        ProformaPrint();
    };
    const dataSource: any[] = props.performastate;
    const columnsList: any = [

        {
            title: "Proforma Invoice",
            key: "clientName",
            dataIndex: "clientName",
        },
        {
            title: "Reference Number",
            key: "referenceNumber",
            dataIndex: "referenceNumber",
        },
        {
            title: "Status",
            key: "status",
            dataIndex: "status",
        },
        {
            title: "Action",
            key: "action",
            render: (record: any) => {
                return (
                    <Space size="large">
                        {record.status == "Pending" && userStorageService.currentUserPermission("Update Proforma Invoice") && (
                            <Tooltip title="Edit">
                                <IconButton
                                    onClick={() => {
                                        setselectedProforma(record);
                                        setViewMode("edit");
                                    }}
                                    aria-label="edit"
                                    color="primary"
                                >
                                    <FontAwesomeIcon icon={faEdit} fontSize="small" />
                                </IconButton>
                            </Tooltip>
                        )}
                        {record.approvedFile.filePath != undefined && userStorageService.currentUserPermission("View Proforma Invoice") && (

                            <Tooltip title="Delivery Order File">
                                <IconButton
                                    href={
                                        appUrl +
                                        `PerformaInvoices/download-file?filePath=${record.approvedFile.filePath}`
                                    }
                                    target="_blank"
                                    aria-label="view-file"
                                    color="primary"
                                >
                                    <InsertDriveFileIcon fontSize="small" />
                                </IconButton>
                            </Tooltip>
                        )}
                        {record.status == "Accepted" && record.isSendWearHouseRquesition == false && userStorageService.currentUserPermission("Update Proforma Invoice") && (

                            <Tooltip title="Send Warehouse Req">
                                <Button
                                    color="primary"
                                    variant="outlined"
                                    onClick={() => {
                                        setselectedProforma(record);
                                        setViewMode("warehouseReq");
                                    }}
                                >
                                    Send Warehouse Req
                                </Button>
                            </Tooltip>
                        )}

                        {userStorageService.currentUserPermission("View Proforma Invoice") && (

                            <Tooltip title="Print">
                                <IconButton
                                    onClick={() => {
                                        setselectedProforma(record);
                                        setViewMode("detail");
                                    }}
                                    aria-label="print"
                                    color="secondary"
                                >
                                    <FontAwesomeIcon icon={faPrint} fontSize="small" />
                                </IconButton>
                            </Tooltip>
                        )}
                        {record.status == "Pending" && userStorageService.currentUserPermission("Delete Proforma Invoice") && (
                            <Tooltip title="Delete">
                                <IconButton
                                    onClick={() => {
                                        setConfirmDialog({
                                            isOpen: true,
                                            title: "Are you sure to delete",

                                            //@ts-ignore
                                            onConfirm: () => {
                                                onDelete(record.id);
                                            },
                                        });
                                    }}
                                    aria-label="delete"
                                    color="error"
                                >
                                    <FontAwesomeIcon icon={faArchive} fontSize="small" />
                                </IconButton>
                            </Tooltip>
                        )}

                    </Space>
                );
            },
        },
    ];
    const columnsListForPrint: any = [
        {
            title: "Proforma Invoice",
            key: "clientName",
            dataIndex: "clientName",
        },
        {
            title: "Reference Number",
            dataIndex: "referenceNumber",
            key: "referenceNumber",
        },
    ];

    const exportAll = () => {
        const visibleColumn = [
            {
                key: "clientName",
                name: "Proforma Invoice",
            },

            {
                key: "referenceNumber",
                name: "Reference Number",
            },
        ];
        const pdfConfig: PDF = {
            fileName: "Proforma Invoice",
            size: "A4",
            title: "List of Proforma Invoice",
            orientation: "portrait",
            unit: "pt",

        };
        exportPDF({
            items: props.performastate,
            visibleColumn: visibleColumn,
            pdfConfig: pdfConfig,
        });
    };

    const execl = props.performastate;
    const Execlheaders = [
        {
            label: "Proforma Invoice",
            key: "name",
        },
        {
            label: "Reference Number",
            key: "referenceNumber",
        },

    ];

    const menu = (
        <Menu
            items={[
                {
                    key: "1",
                    label: <a onClick={exportAll}>PDF</a>,
                },
                {
                    key: "2",
                    label: (
                        <CSVLink
                            filename="Proforma Invoice"
                            title="List of Proforma Invoice"
                            data={execl}
                            headers={Execlheaders}
                        >
                            Excel
                        </CSVLink>
                    ),
                },
                {
                    key: "3",
                    label: <a onClick={handleOpen}>Print</a>,
                },
            ]}
        />
    );

    const [selectedRowKeys, setSelectedRowKeys] = useState<any[]>([]);
    const onSelectChange = (newSelectedRowKeys: any[], selectedRows: any[]) => {
        setSelectedRowKeys(newSelectedRowKeys);
    };
    const rowSelection = {
        selectedRowKeys,
        onChange: onSelectChange,
    };

    return (
        <div className="appcontainer">
            {userStorageService.currentUserPermission("View Proforma Invoice") === true && (
                <Grid container spacing={0}>
                    <div className="row">
                        <div className="pull-right">
                            {/* BreadCrumpdata */}
                            <Paper elevation={8} className="breadcrump">
                                <BreadCrumb data={breadcrumpdata} />
                            </Paper>
                        </div>
                    </div>
                    <Grid item xs={12} sm={12}>
                        <Paper elevation={8} className="viewholder">

                            <div className="row">
                                <div className="pull-left viewdesc">
                                    {viewMode === "list" ? (
                                        <Typographyh6 data={typographydata.data} />
                                    ) : (
                                        ""
                                    )}
                                </div>
                                {viewMode == "list" && (
                                    <>
                                        <div className="pull-right viewbut">
                                            {userStorageService.currentUserPermission(
                                                "Create Proforma Invoice"
                                            ) && (
                                                    <Button
                                                        variant="contained"
                                                        startIcon={<AddIcon />}
                                                        onClick={() => {
                                                            setViewMode("new");
                                                        }}
                                                    >
                                                        Create
                                                    </Button>
                                                )}
                                        </div>
                                    </>
                                )}
                            </div>
                            <div className="ag-theme-alpine flex">
                                {viewMode === "list" && (
                                    <Card className="w-full">
                                        <div>
                                            <div className="flex">
                                                {/* export  */}
                                                <div className="pull-left actionbut">
                                                    <Dropdown
                                                        overlay={menu}
                                                        placement="bottom"
                                                        arrow={{ pointAtCenter: true }}
                                                    >
                                                        <Button size="small" variant="contained">
                                                            <div className="font-medium">
                                                                Export DASHBOARD
                                                            </div>
                                                            <DownOutlined
                                                                translate={undefined}
                                                                style={{ marginLeft: "2px" }}
                                                            />
                                                        </Button>
                                                    </Dropdown>

                                                    <Modal
                                                        aria-labelledby="transition-modal-title"
                                                        aria-describedby="transition-modal-referenceNumber"
                                                        open={open}
                                                        onClose={handleClose}
                                                        closeAfterTransition
                                                        BackdropComponent={Backdrop}
                                                        BackdropProps={{
                                                            timeout: 500,
                                                        }}
                                                    >
                                                        <Fade in={open}>
                                                            <Box sx={style}>
                                                                <Typography
                                                                    id="transition-modal-title"
                                                                    variant="h6"
                                                                    component="h2"
                                                                >
                                                                    <Button
                                                                        size="small"
                                                                        variant="contained"
                                                                        onClick={ProformaPrintAction}
                                                                    >
                                                                        Print
                                                                    </Button>
                                                                    <Button
                                                                        size="small"
                                                                        className="ml-4"
                                                                        variant="contained"
                                                                        color="error"
                                                                        onClick={handleClose}
                                                                    >
                                                                        Cancel
                                                                    </Button>
                                                                </Typography>

                                                                <div ref={componentRef}>
                                                                    <Grid item xs={12}>
                                                                        <div style={{ margin: "5%" }}>
                                                                            <Grid container spacing={1}>
                                                                                <Grid item xs={12}>
                                                                                    <div className="unverheaderholder">
                                                                                        <div
                                                                                            className="rowb"
                                                                                            style={{
                                                                                                margin: "0px !important",
                                                                                                display: "flex",
                                                                                                flexWrap: "wrap",
                                                                                            }}
                                                                                        >
                                                                                            <Grid
                                                                                                item
                                                                                                xs={6}
                                                                                                style={{
                                                                                                    textAlign: "center",
                                                                                                    marginBottom: "50px",
                                                                                                }}
                                                                                            >
                                                                                                <h1>
                                                                                                    <b>KDH Engineering</b>
                                                                                                </h1>
                                                                                                <MailOutlineIcon /> 334 &nbsp;{" "}
                                                                                                <PhoneInTalkIcon />
                                                                                                251-47 83-19800
                                                                                            </Grid>
                                                                                            <Grid
                                                                                                item
                                                                                                xs={6}
                                                                                                style={{
                                                                                                    textAlign: "center",
                                                                                                    marginBottom: "50px",
                                                                                                }}
                                                                                            >
                                                                                                <h1>
                                                                                                    <b>  </b>
                                                                                                </h1>{" "}
                                                                                                <OpenInBrowserIcon />{" "}

                                                                                            </Grid>
                                                                                        </div>
                                                                                    </div>
                                                                                    <Table
                                                                                        rowKey={(obj) => obj.id}
                                                                                        size="small"
                                                                                        dataSource={dataSource}
                                                                                        columns={columnsListForPrint}
                                                                                        pagination={false}
                                                                                    />
                                                                                </Grid>
                                                                            </Grid>
                                                                        </div>
                                                                    </Grid>
                                                                </div>
                                                            </Box>
                                                        </Fade>
                                                    </Modal>
                                                </div>

                                                <div className="pull-right search">
                                                    <div className="search-container">
                                                        <div className="search">
                                                            <Input
                                                                placeholder="input search text"
                                                                addonAfter="search"
                                                                onKeyUp={(event: any) =>
                                                                    onSearch(event.target.value)
                                                                }
                                                            />
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <Table
                                                rowKey={(obj) => obj.id}
                                                size="small"
                                                dataSource={dataSource}
                                                columns={columnsList}
                                                pagination={{
                                                    pageSize: pageSize,
                                                    total: props.total,
                                                    onChange: (pageNumber: any, pageSize: any) => {
                                                        setPageNumber(pageNumber);
                                                        setPageSize(pageSize);

                                                    },
                                                    defaultPageSize: 5,
                                                }}
                                            />
                                        </div>
                                    </Card>
                                )}
                            </div>

                            {viewMode === "new" && (
                                <div style={{ width: "100%" }}>
                                    <CreateProforma
                                        //@ts-ignore
                                        closeedit={() => setViewMode("list")}
                                        viewMode={viewMode}
                                        selectedProforma={initialFieldValues}
                                    />
                                </div>
                            )}
                            {viewMode === "edit" && (
                                <div style={{ width: "100%" }}>
                                    <EditPerforma
                                        //@ts-ignore
                                        closeedit={() => setViewMode("list")}
                                        viewMode={viewMode}
                                        selectedProforma={selectedProforma}
                                    />
                                </div>
                            )}
                            {viewMode === "detail" && (
                                <div style={{ width: "100%" }}>
                                    <DetailProforma
                                        //@ts-ignore
                                        closeedit={() => setViewMode("list")}
                                        viewMode={viewMode}
                                        selectedProforma={selectedProforma}
                                    />
                                </div>
                            )}
                            {viewMode === "warehouseReq" && (
                                <div style={{ width: "100%" }}>
                                    <SendWarehouseReq
                                        //@ts-ignore
                                        closeedit={() => setViewMode("list")}
                                        viewMode={viewMode}
                                        selectedProforma={selectedProforma}
                                    />
                                </div>
                            )}
                        </Paper>

                        <Notification notify={notify} setNotify={setNotify} />

                        <Controls.ConfirmationDialog
                            confirmDialog={confirmDialog}
                            setConfirmDialog={setConfirmDialog}
                        />
                    </Grid>
                </Grid>
            )}

        </div>
    );
};

const mapStateToProps = (state: any) => ({
    performastate: state.PERFORMA_REDUCER.performastate,
    total: state.PERFORMA_REDUCER.total,
});

const mapActionsToProps = {
    deleteProforma: actionCreators.Delete,
    fetchAllProforma: actionCreators.fetchAll,

};
export default connect(mapStateToProps, mapActionsToProps)(Proforma as any);
