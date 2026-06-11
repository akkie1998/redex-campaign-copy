import React from "react";
import Fade from "@material-ui/core/Fade";
import Modal from "@material-ui/core/Modal";
import Backdrop from "@material-ui/core/Backdrop";
import Grid from "@material-ui/core/Grid";

import { makeStyles } from "@material-ui/core/styles";
import CloseIcon from "@material-ui/icons/Close";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import { REACT_APP_API_URL } from "../../../config";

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
    width: "425px",
  },
}));

const SetTabLimit = (props) => {
  console.log("props-----", props);
  const classes = useStyles();
  const closeModal = (data) => props.sendData(data);
  const [maxSpendLimit, setMaxSpendLimit] = React.useState();
  const [loading, setLoading] = React.useState(false);

  const tabUpdateLimit = async () => {
    if (maxSpendLimit) {
      let payload = {
        limit: maxSpendLimit,
      };
      axios
        .put(
          `${REACT_APP_API_URL}/api/v2/frontend/customer/tabs/update/1`,
          payload
        )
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
          closeModal(maxSpendLimit);
          setLoading(false);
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
    }
  };

  return (
    <React.Fragment>
      <ToastContainer />
      <Modal
        aria-labelledby="transition-modal-title"
        aria-describedby="transition-modal-description"
        className={classes.modal}
        open={props.open}
        onClose={closeModal}
        closeAfterTransition
        BackdropComponent={Backdrop}
        BackdropProps={{
          timeout: 500,
        }}
      >
        <div>
          <Fade in={props.open}>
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
                          What tab max limit would you like?
                        </span>
                      </div>
                      <div>
                        <span onClick={() => closeModal(false)}>
                          <CloseIcon />
                        </span>
                      </div>
                    </div>
                    <div className="delete-description mt-3">
                      <label>Max spend limit</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Max spend limit"
                        value={maxSpendLimit}
                        onChange={(event) =>
                          setMaxSpendLimit(event.target.value)
                        }
                      />
                    </div>
                  </div>

                  <div className="d-flex mt-3">
                    <div className="create-product w-100 me-3">
                      <span>
                        <span
                          className="ps-2 add-discount"
                          onClick={() => tabUpdateLimit()}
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
    </React.Fragment>
  );
};

export default SetTabLimit;
