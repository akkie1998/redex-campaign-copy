import React, { useState } from "react";
import "./ItemDetails.scss";
import { makeStyles } from "@material-ui/core/styles";
import { useHistory, useLocation } from "react-router-dom";
import alcoholic_images from "../../assest/images/alcoholic_images.svg";
import food_image from "../../assest/images/food-image.svg";
import Backdrop from "@material-ui/core/Backdrop";
import CircularProgress from "@material-ui/core/CircularProgress";
import axios from "axios";
import { REACT_APP_API_URL } from "../../config";
import styled from "styled-components";
import account_icon from "../../assest/images/account_icon.svg";
import ArrowBackIosIcon from "@material-ui/icons/ArrowBackIos";
import UpsellDetails from "./Modal/UpsellDetails";
import { Checkbox } from "@material-ui/core";
import { useDispatch } from "react-redux";
import { cartActions } from "../../store/cart-slice";

const DishDetails = styled.div`
  font-size: 18px;
  margin-bottom: 10px;
  font-weight: 600;
`;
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
    overflowY: "hidden",
    paddingTop: "20px",
    width: "500px",
    padding: "0 !important",
  },
}));

const ItemDetails = () => {
  const dispatch = useDispatch();
  let [loading, setLoading] = React.useState(false);
  const history = useHistory();
  const classNamees = useStyles();

  const [openMenuModal, changeStatusMenu] = React.useState(false);
  const [productDetailData, setProductDetailData] = React.useState("");
  const handleMenuCloseModal = () => changeStatusMenu(false);
  const location = useLocation();
  const { pathname } = location;
  const splitLocation = pathname.split("item-detail/");

  React.useEffect(() => {
    const [params, id] = splitLocation;
    console.log("id--------", id);
    console.log("params--------", params);
    getProductsById(id);
  }, []);

  const getData = () => {
    handleMenuCloseModal();
  };

  const getProductsById = async (id) => {
    setLoading(true);
    axios
      .get(`${REACT_APP_API_URL}/api/v1/frontend/product/${id}`)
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

  const addItemHandler = () => {
    console.log("add handleer----");
    productDetailData["quantity"] = productDetailData["quantity"] || 1 + 1;
    console.log("add handleer----", productDetailData);
  };

  const addItemTocart = () => {
    console.log("addd item to cart-----", productDetailData);
    dispatch(
      cartActions.addItemToCart({
        id: productDetailData?.id,
        title: productDetailData?.title,
        price: parseInt(productDetailData?.price),
        type: productDetailData?.type,
        sub_total: parseInt(productDetailData?.price),
      })
    );
    history.push("/view-cart");
  };

  return (
    <React.Fragment>
      <Backdrop className={classNamees.backdrop} open={loading}>
        <CircularProgress color="inherit" />
      </Backdrop>
      <header>
        <div className="container d-flex justify-content-between clawdaddy-header">
          <div className="logo fnt-18" onClick={history.goBack}>
            <ArrowBackIosIcon />
            Go back
          </div>
          <div className="logo text-right">
            <span>
              <img src={account_icon} />
            </span>
          </div>
        </div>
      </header>
      <div className="h-100">
        <div className="inner-banner">
          <div className="container">
            <img
              src={productDetailData && productDetailData?.images[0]}
              alt="..loading"
              className="img-fluid d-block m-auto"
            />
          </div>
        </div>

        <div id="middle" className="item-bg p-4 item-detail-height">
          <div className="product-details-top">
            <div className="container">
              <h1>{productDetailData?.title}</h1>
              <p className="p-0">{productDetailData?.description || "--"}</p>
              <div className="product-price text-right">
                <strong>${productDetailData?.price || "--"}</strong>
              </div>
            </div>
          </div>

          <div className="product-customize-row">
            <div className="container mb-3">
              <DishDetails>Dish Details</DishDetails>
              <div className="d-flex mt-3 align-items-center flex-wrap">
                <div className="selected-label me-2 mb-2 ms-0">
                  <div className="add-categories me-2">
                    <img src={alcoholic_images} />
                  </div>
                  Alcoholic
                </div>
              </div>
            </div>
            <div className="product-customize-title">
              <div className="container">
                <h1>Want to add a snack with that? 🍽</h1>
              </div>
            </div>
          </div>
          <div className="product-customize-row">
            <div className="product-radio-row pt-0">
              <div className="container">
                <div
                  className="btn-group"
                  role="group"
                  aria-label="Basic radio toggle button group"
                >
                  <div className="d-flex align-items-center justify-content-between">
                    <div className="d-flex align-items-center">
                      <Checkbox
                        inputProps={{ "aria-label": "controlled" }}
                        style={{
                          padding: 0,
                          color: "#DC4D42",
                          marginRight: 10,
                        }}
                      />
                      <span className="px-4">
                        <img src={food_image} />
                      </span>
                      <span onClick={() => openMenuPopup()}>
                        <label>Seafood</label>
                      </span>
                    </div>

                    <div className="product-price text-right">
                      <strong>$12</strong>
                    </div>
                  </div>

                  <div className="d-flex align-items-center justify-content-between">
                    <div className="d-flex align-items-center">
                      <Checkbox
                        inputProps={{ "aria-label": "controlled" }}
                        style={{
                          padding: 0,
                          color: "#DC4D42",
                          marginRight: 10,
                        }}
                      />
                      <span className="px-4">
                        <img src={food_image} />
                      </span>
                      <span onClick={() => openMenuPopup()}>
                        <label>Add Ice</label>
                      </span>
                    </div>

                    <div className="product-price text-right">
                      <strong>$12</strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="container view-cart-wrapper-home">
          <div className="btn-row btn-wrap  container">
            <div className="container product-top-border">
              <div className="product-detail-bottom m-0">
                <div className="product-detail-qty-box">
                  <span className="input-number-decrement">—</span>
                  <input
                    className="input-number"
                    type="text"
                    value={productDetailData?.quantity || 1}
                  />
                  <span
                    className="input-number-increment"
                    onClick={() => addItemHandler()}
                  >
                    +
                  </span>
                </div>
                <button
                  className="addcart"
                  data-bs-toggle="modal"
                  data-bs-target="#offerModal"
                  // onClick={() => openMenuPopup()}
                  onClick={() => addItemTocart()}
                >
                  Add to Order
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <UpsellDetails open={openMenuModal} sendData={getData} />
    </React.Fragment>
  );
};

export default ItemDetails;
