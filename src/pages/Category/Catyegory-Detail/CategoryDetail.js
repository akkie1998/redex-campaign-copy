import React, { useState } from "react";
import "./CategoryDetail.scss";
import product_banner from "../../../assest/images/product-banner.jpg";
import logo_circle from "../../../assest/images/logo-circle.png";
import logo from "../../../assest/images/logo.svg";
import { makeStyles } from "@material-ui/core/styles";
import { useHistory } from "react-router-dom";
import Fade from "@material-ui/core/Fade";
import Modal from "@material-ui/core/Modal";
import Grid from "@material-ui/core/Grid";
import cart_image_1 from "../../../assest/images/cart-image-1.jpg";
import cart_image_2 from "../../../assest/images/cart-image-2.jpg";
import cart_image_3 from "../../../assest/images/cart-image-3.jpg";
import cart_image_4 from "../../../assest/images/cart-image-4.jpg";
import cart_image_5 from "../../../assest/images/cart-image-5.jpg";
import OfferModal from "../../../components/layout/OfferModal";
import { useLocation } from "react-router-dom";
import Backdrop from "@material-ui/core/Backdrop";
import CircularProgress from "@material-ui/core/CircularProgress";
import axios from "axios";
import { REACT_APP_API_URL } from "../../../config";

const CategoryDetail = () => {
  let [loading, setLoading] = React.useState(true);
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
  const [openOrderModal, closeOrderPopup] = React.useState(false);
  const [productDetailData, setProductDetailData] = React.useState('');
  const handleMenuCloseModal = () => changeStatusMenu(false);
  const location = useLocation();
  const { pathname } = location;
  const splitLocation = pathname.split("category-detail/");

  React.useEffect(() => {
    const [params, id] = splitLocation;
    console.log("id--------", id);
    getProducts(id);
  }, []);

  const getProducts = async (id) => {
    axios
      .get(`${REACT_APP_API_URL}/api/v2/frontend/featured/${id}`)
      .then((res) => {
        console.log("--resposne-------", res);
        setProductDetailData(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.log("err---", err);
        setLoading(false);
        console.log("catch errror-----------");
        if (err.response.status === 401 || err.response.status === 500) {
          localStorage.clear();
        }
      });
  };

  const openMenuPopup = (event) => {
    changeStatusMenu(true);
  };

  const openOrderPopup = () => {
    closeOrderPopup(true);
  };

  const addToOrder = () => {
    changeStatusMenu(false);
    cartOpen();
  };

  const cartOpen = (id) => {
    const elmnt = document.getElementById("shopping-cart");
    elmnt.classList.add("show");
  };

  const cartClose = (id) => {
    const elmnt = document.getElementById("shopping-cart");
    elmnt.classList.remove("show");
  };

  const checkout = (id) => {
    const elmnt = document.getElementById("shopping-cart");
    elmnt.classList.remove("show");
    openOrderPopup();
  };

  return (
    <React.Fragment>
      <Backdrop className={classNamees.backdrop} open={loading}>
        <CircularProgress color="inherit" />
      </Backdrop>
      <header>
        <div className="container">
          <div className="logo">
            <img src={logo} alt="" className="img-fluid m-auto d-block" />
          </div>
          <div className="arrow-container">
            <button
              className="header-arrow"
              onClick={() => history.push("/category")}
            ></button>
          </div>
        </div>
      </header>

      <div
        className="offcanvas offcanvas-end"
        tabIndex="-1"
        id="shopping-cart"
        aria-labelledby="offcanvasRightLabel"
      >
        <div className="offcanvas-body">
          <div className="cart-menu-top top-fixed">
            <div className="cart-menu-title">Shopping Cart</div>
            <div className="cart-number-products">2 products</div>
          </div>
          <div className="offcanvas-data tpad">
            <div className="offcanvas-product-row">
              <ul>
                <li>
                  <div className="product-image">
                    <img src={cart_image_1} alt="" />
                  </div>
                  <div className="product-title">Crawfish Plate</div>
                  <div className="product-caption">4.5 kg / 3 Pieces</div>
                  <div className="price">
                    <span>$</span>26.92
                  </div>
                  <div className="cart-qty">
                    <span className="input-number-decrement">-</span>
                    <input
                      className="input-number"
                      type="text"
                      value="1"
                      min="0"
                      max="10"
                      readOnly
                    />
                    <span className="input-number-increment">+</span>
                  </div>
                </li>
                <li>
                  <div className="product-image">
                    <img src={cart_image_2} alt="" />
                  </div>
                  <div className="product-title">Moonlight Magic</div>
                  <div className="product-caption">Large w/ fairy dust</div>
                  <div className="price">
                    <span>$</span>26.92
                  </div>
                  <div className="cart-qty">
                    <span className="input-number-decrement">-</span>
                    <input
                      className="input-number"
                      type="text"
                      value="1"
                      min="0"
                      max="10"
                      readOnly
                    />
                    <span className="input-number-increment">+</span>
                  </div>
                </li>
                <li>
                  <div className="product-image">
                    <img src={cart_image_3} alt="" />
                  </div>
                  <div className="product-title">Seafood Boil</div>
                  <div className="product-caption">4.5 kg / 3 Pieces</div>
                  <div className="price">
                    <span>$</span>26.92
                  </div>
                  <div className="cart-qty">
                    <span className="input-number-decrement">-</span>
                    <input
                      className="input-number"
                      type="text"
                      value="1"
                      min="0"
                      max="10"
                      readOnly
                    />
                    <span className="input-number-increment">+</span>
                  </div>
                </li>
                <li>
                  <div className="product-image">
                    <img src={cart_image_4} alt="" />
                  </div>
                  <div className="product-title">Seafood Noodles</div>
                  <div className="product-caption">4.5 kg / 3 Pieces</div>
                  <div className="price">
                    <span>$</span>26.92
                  </div>
                  <div className="cart-qty">
                    <span className="input-number-decrement">-</span>
                    <input
                      className="input-number"
                      type="text"
                      value="1"
                      min="0"
                      max="10"
                      readOnly
                    />
                    <span className="input-number-increment">+</span>
                  </div>
                </li>
                <li>
                  <div className="product-image">
                    <img src={cart_image_5} alt="" />
                  </div>
                  <div className="product-title">4pk Adult Capri</div>
                  <div className="product-caption">4.5 kg / 3 Pieces</div>
                  <div className="price">
                    <span>$</span>26.92
                  </div>
                  <div className="cart-qty">
                    <span className="input-number-decrement">-</span>
                    <input
                      className="input-number"
                      type="text"
                      value="1"
                      min="0"
                      max="10"
                      readOnly
                    />
                    <span className="input-number-increment">+</span>
                  </div>
                </li>
              </ul>
            </div>
            <div className="offcanvas-total-row-wrp">
              <div className="offcanvas-total-row">
                <span className="float-left">Subtotal</span>
                <span className="float-right">$100.00</span>
              </div>
              <div className="offcanvas-total-row">
                <span className="float-left">Discount</span>
                <span className="float-right">7%</span>
              </div>
              <div className="offcanvas-total-row">
                <span className="float-left">Shipping</span>
                <span className="float-right">$7.00</span>
              </div>
              <div className="offcanvas-total-row-bottom">
                <span className="float-left">Total</span>
                <span className="float-right">$114.00</span>
              </div>
            </div>
            <div className="off-canvas-footer">
              <div className="off-canvas-footer-left">
                <button
                  data-bs-dismiss="offcanvas"
                  aria-label="Close"
                  onClick={() => cartClose("shopping-cart")}
                >
                  Keep Shopping
                </button>
              </div>
              <div className="off-canvas-footer-right">
                <button
                  onClick={() => checkout()}
                  className="light-blue-btn w-full"
                  data-bs-toggle="modal"
                  data-bs-target="#offerModal-2"
                >
                  Checkout
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="inner-banner">
        <div className="container">
          <img
            src={product_banner}
            alt=""
            className="img-fluid d-block m-auto"
          />
        </div>
      </div>

      <div id="middle">
        <div className="product-details-top">
          <div className="container">
            <h1>MOONLIGHT MAGIC</h1>
            <p>
              Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam
              nonumy eirmod tempor invidunt
            </p>
            <div className="product-price">
              <strong>$12</strong>
            </div>
          </div>
        </div>
        <div className="product-customize-row">
          <div className="product-customize-title">
            <div className="container">
              <span className="float-left">Size</span>
              <span className="float-right">Price</span>
            </div>
          </div>
          <div className="product-radio-row">
            <div className="container">
              <div
                className="btn-group"
                role="group"
                aria-label="Basic radio toggle button group"
              >
                <input
                  type="radio"
                  className="btn-check"
                  name="size"
                  id="s-500ml"
                  autoComplete="off"
                  checked
                />
                <label className="btn btn-outline-primary" for="s-500ml">
                  <span className="circle"></span>Size S
                  <span className="qty">(500 ml)</span>
                  <span className="price">$0</span>
                </label>
                <input
                  type="radio"
                  className="btn-check"
                  name="size"
                  id="m-750ml"
                  autoComplete="off"
                  readOnly
                />
                <label className="btn btn-outline-primary" for="m-750ml">
                  <span className="circle"></span>Size M
                  <span className="qty">(750ml)</span>
                  <span className="price">$0.5</span>
                </label>
                <input
                  type="radio"
                  className="btn-check"
                  name="size"
                  id="l-1100ml"
                  autoComplete="off"
                  readOnly
                />
                <label className="btn btn-outline-primary" for="l-1100ml">
                  <span className="circle"></span>Size L
                  <span className="qty">(1100ml)</span>
                  <span className="price">$1.2</span>
                </label>
              </div>
            </div>
          </div>
        </div>
        <div className="product-customize-row">
          <div className="product-customize-title">
            <div className="container">Options</div>
          </div>
          <div className="product-radio-row">
            <div className="container">
              <div
                className="btn-group"
                role="group"
                aria-label="Basic radio toggle button group"
              >
                <input
                  type="radio"
                  className="btn-check"
                  name="option"
                  id="add-Lemon"
                  autoComplete="off"
                  readOnly
                />
                <label className="btn btn-outline-primary" for="add-Lemon">
                  <span className="circle"></span>Add Lemon
                </label>
                <input
                  type="radio"
                  className="btn-check"
                  name="option"
                  id="add-ice"
                  autoComplete="off"
                  checked
                />
                <label className="btn btn-outline-primary" for="add-ice">
                  <span className="circle"></span>Add Ice
                </label>
              </div>
            </div>
          </div>
        </div>
        <div className="product-customize-row">
          <div className="product-customize-title">
            <div className="container">Note</div>
          </div>
          <div className="product-radio-row">
            <div className="container">
              <textarea
                className="form-control"
                rows="3"
                placeholder="Type your note here!"
              ></textarea>
              <div className="product-detail-bottom">
                <div className="product-detail-qty-box">
                  <span className="input-number-decrement">—</span>
                  <input
                    className="input-number"
                    type="text"
                    value="1"
                    min="0"
                    max="10"
                    readOnly
                  />
                  <span className="input-number-increment">+</span>
                </div>
                <button
                  className="addcart"
                  data-bs-toggle="modal"
                  data-bs-target="#offerModal"
                  onClick={() => openMenuPopup()}
                >
                  Add to Order
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Modal
        aria-labelledby="transition-modal-title"
        aria-describedby="transition-modal-description"
        className={classNamees.modal}
        open={openMenuModal}
        onClose={handleMenuCloseModal}
        closeAfterTransition
        BackdropComponent={Backdrop}
        BackdropProps={{
          timeout: 500,
        }}
      >
        <Fade in={openMenuModal}>
          <Grid container className={classNamees.paper}>
            <div style={{ height: "100%", width: "100%" }}>
              <div style={{ height: "calc(100% - 90px)" }}>
                <div className="p-3">
                  <div className="modal-header">
                    <div className="modal-logo">
                      <img src={logo_circle} alt="" />
                    </div>
                  </div>
                  <div className="modal-body">
                    <div className="modal-title-4">
                      Here’s a Special One
                      <br />
                      Time Offer…
                    </div>
                    <div className="modal-small-title">
                      Upgrade your Moonlight Magic to a large for 10% off
                    </div>
                    <div className="timer-row">
                      Exclusive offer expires in: <span id="timer"></span>
                    </div>
                    <div className="modal-product">
                      <img src={product_banner} alt="" />
                    </div>
                    <div className="modal-product-detail">
                      <div className="modal-product-title">
                        Large Moonlight Magic Adult Capri
                      </div>
                      <div className="modal-pricing">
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
                      onClick={() => addToOrder()}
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
      <OfferModal showOfferModal={openOrderModal} />
    </React.Fragment>
  );
};

export default CategoryDetail;
