import React from "react";
import "./ManageTab.scss";
import { useHistory } from "react-router-dom";
import Fade from "@material-ui/core/Fade";
import Modal from "@material-ui/core/Modal";
import Backdrop from "@material-ui/core/Backdrop";
import Grid from "@material-ui/core/Grid";
import { makeStyles } from "@material-ui/core/styles";
import CloseIcon from "@material-ui/icons/Close";
import SetTabLimit from "./Modal/SetTabLimit";
import Headers from "../../components/layout/Header";
import Review from "./Modal/Review";
import axios from "axios";
import { REACT_APP_API_URL } from "../../config";
import { ToastContainer, toast } from "react-toastify";

const useStyles = makeStyles((theme) => ({
  backdrop: {
    zIndex: theme.zIndex.drawer + 1,
    color: "#fff",
  },
  backdrop: {
    zIndex: theme.zIndex.drawer + 1,
    color: "#fff",
  },
  modal: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    overflow: "scroll",
  },
  paper: {
    background: "#fff",
    borderRadius: "12px",
    boxShadow: theme.shadows[5],
    paddingTop: theme.spacing(2),
    overflowY: "auto",
    padding: "20px !important",
    width: "380px",
  },
}));

const ManageTab = () => {
  const history = useHistory();
  const classes = useStyles();
  const [confirmModalHandler, setConfirmModalHandler] = React.useState(false);
  const [manageSetLimitHandler, setManageSetLimitHandler] =
    React.useState(false);
  const [limitValue, setLimitValue] = React.useState();
  const [openMenuModal, changeStatusMenu] = React.useState(false);
  const [tabData, setTabData] = React.useState([]);
  const [loading, setLoading] = React.useState(false);

  React.useEffect(async () => {
    getTab();
  }, []);

  const getTab = async () => {
    setLoading(true);
    axios
      .get(`${REACT_APP_API_URL}/api/v2/frontend/customer/tab/1`)
      .then((res) => {
        console.log("--resposne-------", res);
        setLoading(false);
        setTabData(res.data);
      })
      .catch((err) => {
        console.log("err---", err);
        // setLoading(false);
        // console.log("catch errror-----------");
        // if (err.response.status === 401 || err.response.status === 500) {
        //   localStorage.clear();
        // }
      });
  };

  const openConfirmModal = () => {
    setConfirmModalHandler(true);
  };

  const openManageSetLimitModal = () => {
    setManageSetLimitHandler(true);
  };

  const closeModal = () => {
    setConfirmModalHandler(false);
  };

  const confirmCloseModal = () => {
    setConfirmModalHandler(false);
    changeStatusMenu(true);
  };

  const getData = (data) => {
    if (data) {
      setLimitValue(data);
      history.push("/home");
    }
    setManageSetLimitHandler(false);
  };

  const getReveiwData = (data) => {
    changeStatusMenu(false);
  };

  const closeTabConfirmation = () => {
    axios
      .put(`${REACT_APP_API_URL}/api/v2/frontend/customer/tab/1`)
      .then((res) => {
        toast.success("Tab updated successfully", {
          position: "top-right",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
        });
        setLoading(false);
        confirmCloseModal();
      })
      .catch((err) => {
        console.log("err---", err);
        setLoading(false);
        console.log("catch errror-----------");
        // if (err.response.status === 401) {
        //   localStorage.clear();
        //   setTimeout(() => {
        //     history.push("/login");
        //   }, 200);
        // }
      });
    // confirmCloseModal()
  };

  return (
    <React.Fragment>
      <ToastContainer />
      <Headers title={"My Account"} />
      <div className="manage-tab-container">
        <div className="account-container container">
          <div className="d-flex w-100 justify-content-between manage-tab-wrapper">
            <div className="manage-tab">Manage tab</div>
            <div className="share-link">Share link</div>
          </div>
        </div>

        <div className="account-container d-block container mt-5 manage-tab-wrapper">
          <div className="d-flex w-100 justify-content-between">
            <div className="manage-tab">{tabData?.name}</div>
            <div
              className="share-link pointer"
              onClick={() => openManageSetLimitModal()}
            >
              Set tab limit
            </div>
          </div>
          <div className="d-flex w-100 justify-content-between">
            <div className="manage-tab">
              ${tabData?.billed} {limitValue && "/ $22.00"}
            </div>
            <div className="mt-3">Sep 27, 2022</div>
          </div>
        </div>

        <div className="account-container text-center no-order-display justify-content-center container mt-5">
          No orders to display
        </div>

        <div id="middle">
          <div className="home-middle">
            <div className="container p-0">
              <div className="home-btn-section px-4 container">
                <a
                  className="btn-red w-full"
                  onClick={() => openConfirmModal()}
                >
                  Close tab
                </a>
                <a
                  className="btn-gray-border w-full"
                  onClick={() => history.push("/home")}
                >
                  Back home
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Modal
        aria-labelledby="transition-modal-title"
        aria-describedby="transition-modal-description"
        className={classes.modal}
        open={confirmModalHandler}
        onClose={closeModal}
        closeAfterTransition
        BackdropComponent={Backdrop}
        BackdropProps={{
          timeout: 500,
        }}
      >
        <div>
          <Fade in={confirmModalHandler}>
            <Grid container className={classes.paper}>
              <div
                style={{ height: "100%", width: "100%" }}
                className="modal-wrapper"
              >
                <div style={{ height: "calc(100% - 90px)" }} className="p-1">
                  <div className=" align-items-center  justify-content-between ">
                    <div className="text-center d-flex align-items-center  justify-content-between header-shadow pb-3">
                      <div className="">
                        <span className="modifier-group border-0">
                          Close this tab?
                        </span>
                      </div>
                      <div>
                        <span onClick={() => closeModal()}>
                          <CloseIcon />
                        </span>
                      </div>
                    </div>
                    <div className="delete-description mt-3">
                      Please confirm you want to close this tab.
                    </div>
                  </div>

                  <div className="d-flex mt-3">
                    <div className="menu-delete w-100 me-3">
                      <span onClick={() => closeModal()}>
                        <span className="ps-2 add-discount">Cancel</span>
                      </span>
                    </div>
                    <div className="create-product w-100 me-3">
                      <span>
                        <span
                          className="ps-2 add-discount"
                          onClick={() => closeTabConfirmation()}
                        >
                          Confirm
                        </span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </Grid>
          </Fade>
        </div>
      </Modal>
      <SetTabLimit open={manageSetLimitHandler} sendData={getData} />
      <Review open={openMenuModal} sendData={getReveiwData} />
    </React.Fragment>
  );
};

export default ManageTab;
