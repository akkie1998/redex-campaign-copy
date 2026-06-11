import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import Fade from "@material-ui/core/Fade";
import Modal from "@material-ui/core/Modal";
import Backdrop from "@material-ui/core/Backdrop";
import Grid from "@material-ui/core/Grid";
import { REACT_APP_API_URL } from "../../../config";
import { useHistory } from "react-router-dom";
import axios from "axios";
import purchaseimg from "../../../assest/images/purchase-modal-img.svg";

const useStyles = makeStyles((theme) => ({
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
    // height: "100%",
    overflowY: "hidden",
    margin: "20px",
    width: "500px",
    padding: "0 !important",
  },
}));

const Purchase = (props) => {
  const history = useHistory();
  const classes = useStyles();
  const handleModifierSetModal = (data) => props.handleClose(data);

  return (
    <React.Fragment>
      <Modal
        aria-labelledby="transition-modal-title"
        aria-describedby="transition-modal-description"
        className={classes.modal}
        open={props?.open}
        onClose={handleModifierSetModal}
        closeAfterTransition
        BackdropComponent={Backdrop}
        BackdropProps={{
          timeout: 500,
        }}
      >
        <Fade in={props?.open}>
          <Grid container className={classes.paper}>
            <div
              style={{ height: "100%", width: "100%", overflow: "auto" }}
              className="p-4"
            >
              <div className="modal-body purchase-modal-body">
                <div className="modal-product p-0">
                  <img src={purchaseimg} alt="" />
                </div>
                <div className="modal-product-detail">
                  <div className="title pt-4">Make a Purchase</div>
                  <div className="desciption my-3">
                    When a customer spends money in your store they are rewarded
                    with points based on the amount they spend.
                  </div>
                  <ul>
                    <li>
                      Lorem ipsum dolor sit amet, consetetur rkuhoi sadipscing
                      elitr.
                    </li>
                    <li>
                      Lorem ipsum dolor sit amet, consetetur rkuhoi sadipscing
                      elitr.
                    </li>
                    <li>
                      Lorem ipsum dolor sit amet, consetetur rkuhoi sadipscing
                      elitr.
                    </li>
                  </ul>
                </div>
              </div>
              <div className="modal-footer p-none border-0">
                <div className="product-detail-bottom border-0">
                  <button
                    className="addcart w-100"
                    data-bs-toggle="modal"
                    data-bs-target="#offerModal"
                    onClick={handleModifierSetModal}
                  >
                    Done
                  </button>
                </div>
              </div>
            </div>
          </Grid>
        </Fade>
      </Modal>
    </React.Fragment>
  );
};

export default Purchase;
