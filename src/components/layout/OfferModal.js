import React from "react";
import Fade from "@material-ui/core/Fade";
import Modal from "@material-ui/core/Modal";
import Grid from "@material-ui/core/Grid";
import { makeStyles } from "@material-ui/core/styles";
import Backdrop from "@material-ui/core/Backdrop";
import product_banner2 from "../../assest/images/product-banner-2.jpg";
import logo_circle from "../../assest/images/logo-circle.png";
import { useHistory } from "react-router-dom";

const OfferModal = (props) => {
  console.log("props-----", props);
  const { showOfferModal } = props;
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
      paddingTop: theme.spacing(2),
      // height: "600px",
      height: "calc(100% - 40px)",
      overflowY: "auto",
      paddingTop: "20px",
      width: "500px",
      padding: "0 !important",
    },
    button: {
      fontSize: 18,
      color: theme.palette.common.white,
      height: 40,
      width: 120,
      background: "linear-gradient(135.83deg, #25C68D 0%, #0B9A67 86.27%)",
      boxShadow: "0px 4px 15px rgba(0, 0, 0, 0.25)",
      borderRadius: 20,
      zIndex: 2,
    },
    closeButton: {
      position: "absolute",
      right: theme.spacing(1),
      top: theme.spacing(1),
      color: theme.palette.grey[500],
    },
    smallMealEdit: {
      marginTop: 500,
    },
    bigMealEdit: {},
    button_x: {
      width: "100%",
      display: "flex",
      justifyContent: "end",
      padding: "20px",
    },
    skiptext: {
      width: "100%",
      display: "flex",
      justifyContent: "center",
    },
    text: {
      width: "50%",
      textAlign: "center",
      "@media (max-width: 780px)": {
        width: "85%",
        fontSize: "20px",
      },
    },
  }));
  const history = useHistory();
  const classNamees = useStyles();

  const [openMenuModal, changeStatusMenu] = React.useState(false);
  const handleMenuCloseModal = () => changeStatusMenu(false);

  const goToCheckout = () => {
    history.push("/checkout");
  };

  return (
    <React.Fragment>
      <Modal
        aria-labelledby="transition-modal-title"
        aria-describedby="transition-modal-description"
        className={classNamees.modal}
        open={showOfferModal}
        onClose={handleMenuCloseModal}
        closeAfterTransition
        BackdropComponent={Backdrop}
        BackdropProps={{
          timeout: 500,
        }}
      >
        <Fade in={showOfferModal}>
          <Grid container className={classNamees.paper}>
            <div style={{ height: "100%", width: "100%" }}>
              <div style={{ height: "calc(100% - 90px)" }}>
                <div className="p-3">
                  <div class="modal-header">
                    <div class="modal-logo">
                      <img src={logo_circle} alt="" />
                    </div>
                  </div>
                  <div class="modal-body">
                    <div class="modal-title-4">
                      Here’s a Special One
                      <br />
                      Time Offer…
                    </div>
                    <div class="modal-small-title">
                      Add a Vegan Pumpkin Pie Parfait to your order
                    </div>
                    <div class="timer-row">
                      Exclusive offer expires in: <span id="timer-2"></span>
                    </div>
                    <div class="modal-product">
                      <img src={product_banner2} alt="" />
                    </div>
                    <div class="modal-product-detail">
                      <div class="modal-product-title">
                        Vegan Pumpkin Pie Parfaits
                      </div>
                      <div class="modal-pricing">
                        $10.00 <span>$12.99</span>
                      </div>
                      <p>
                        Include a short, benefit-driven description of what your
                        product does and how it can improve your customer’s
                        life.
                      </p>
                    </div>
                  </div>
                  <div className="modal-footer p-none">
                    <button
                      type="button"
                      className="light-blue-btn w-full"
                      onClick={() => goToCheckout()}
                    >
                      Add to order
                    </button>
                    <button
                      type="button"
                      className="btn-gray-border-2 w-full"
                      data-bs-dismiss="modal"
                    >
                      Decline this offer
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </Grid>
        </Fade>
      </Modal>
    </React.Fragment>
  );
};

export default OfferModal;
