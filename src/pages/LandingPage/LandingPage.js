import React, { useState } from "react";
import "./LandingPage.scss";
import product_15 from "../../assest/images/product-15.jpg";
import product_16 from "../../assest/images/product-16.jpg";
import product_17 from "../../assest/images/product-17.jpg";
import product_18 from "../../assest/images/product-18.jpg";
import product_19 from "../../assest/images/product-19.jpg";
import product_20 from "../../assest/images/product-20.jpg";
import burger_img from "../../assest/images/burger_img.svg";

import account_icon from "../../assest/images/account_icon.svg";
import profile_icon from "../../assest/images/profile_icon.svg";
import food1 from "../../assest/images/f1.svg";
import { useHistory } from "react-router-dom";
import { makeStyles } from "@material-ui/core/styles";
import Backdrop from "@material-ui/core/Backdrop";
import CircularProgress from "@material-ui/core/CircularProgress";
import Grid from "@material-ui/core/Grid";
import CancelIcon from "@material-ui/icons/Cancel";
import KeyboardArrowDownIcon from "@material-ui/icons/KeyboardArrowDown";
import StarIcon from "@material-ui/icons/Star";
import ArrowForwardIcon from "@material-ui/icons/ArrowForward";
import FiberManualRecordIcon from "@material-ui/icons/FiberManualRecord";

const useStyles = makeStyles((theme) => ({
  backdrop: {
    zIndex: theme.zIndex.drawer + 1,
    color: "#fff",
  },
}));

const LandingPage = () => {
  const classes = useStyles();
  let [loading, setLoading] = React.useState(false);
  const history = useHistory();

  const drinkItems = [
    {
      name: "MOONLIGHT MAGIC",
      description: "vibrant color changing cocktail made with butterfly pea…",
      price: 20,
      img: food1,
    },
    {
      name: "BLUSH",
      description: "blend of soju, fresh lychee puree, and hints of blueberry",
      price: 18,
      img: product_15,
    },
    {
      name: "MARDI GRAS",
      description:
        "passion fruit with freshly muddled mint and lime, shaken with soju",
      price: 19,
      img: product_16,
    },
    {
      name: "MATHILDA",
      description: "muddled blackberries & raspberries, shaken with soju…",
      price: 65,
      img: product_17,
    },
    {
      name: "SWEET GEORGIA",
      description: "honey-infused citrus with a splash of cranberry and soju",
      price: 46.5,
      img: product_18,
    },
    {
      name: "GINGER ME SLOWLY",
      description:
        "GINGER ME SLOWLYclaw daddy’s moscow mule made with soju, handcrafted mint syrup…",
      price: 72,
      img: product_19,
    },
    {
      name: "FILÉ MISTIQUE",
      description:
        "herbal sweet & spicy soju cocktail made with fresh jalapeños…",
      price: 8,
      img: product_20,
    },
  ];

  return (
    <React.Fragment>
      <Backdrop className={classes.backdrop} open={loading}>
        <CircularProgress color="inherit" />
      </Backdrop>

      <header className="round-header">
        <div className="container d-flex justify-content-between clawdaddy-header ">
          <div className="logo fnt-18">Clawdaddy NYC - Les</div>
          <div className="logo text-right">
            <span>
              <img src={account_icon} />
            </span>
          </div>
        </div>
      </header>
      
      <div className="h-100" >
        <div className="inner-banner">
          <div className="container">
            <img
              src={burger_img}
              alt=""
              className="img-fluid d-block m-auto w-100"
            />
          </div>
        </div>

        <div id="middle" className="landing-page-height"  >
          <div className="featured-section">
            <div className="container">
              <div className="clawdaddy-product-name">Clawdaddy NYC -Les</div>
              <div className="restaurant-wrapper my-4">
                <div className="status">
                  <FiberManualRecordIcon /> open
                </div>
                <div className="ps-4 welcome">Welcome to Clawdaddy NYC!</div>
              </div>
              <div className="restaurant-detail-wrapper d-flex align-items-center my-4">
                <div className="status d-flex align-items-center">
                  <span className="rating ps-3">4.7</span> <StarIcon />
                </div>
                <div className="ps-4 welcome">327 Ratings</div>{" "}
                <span className="ps-5 rating">Table</span>
                <span className="ps-3">12</span>
              </div>
              <div className="menu-drawer-wrapper menu-box mt-4 my-4 p-5">
                <div className="header-wrapper d-flex justify-content-between">
                  <div>
                    <div
                      className="name pointer "
                      onClick = {()=> history.push("/start")}
                    >
                      <span className="pe-3">
                        <img src={profile_icon} />
                      </span>
                      Start group order
                    </div>
                  </div>
                  <div>
                    <ArrowForwardIcon />
                  </div>
                </div>
              </div>

              <div>
                <p className="popular-item text-uppercase mb-2">Happy hour</p>
              </div>
              <div className="happy-hours-items">
                <Grid item lg={12}>
                  <Grid
                    item
                    container
                    lg={12}
                    spacing={2}
                    className="grid-container"
                  >
                    {drinkItems &&
                      drinkItems.length > 0 &&
                      drinkItems.map((item, i) => (
                        <Grid
                          item
                          lg={12}
                          xs={6}
                          key={i}
                          onClick={() => history.push("/item-detail/1")}
                        >
                          <div>
                            <img src={food1} alt="" />
                            <div className="product-box-row">
                              <h4 className="py-2">{item.name}</h4>
                            </div>
                            <div>
                              <span className="item-price">$28.99</span>
                              <span className="stroked-price">$35.22</span>
                            </div>
                          </div>
                        </Grid>
                      ))}
                  </Grid>
                </Grid>
              </div>
              <div>
                <p className="popular-item text-uppercase mt-3 mb-2">
                  FEATURED ITEMS
                </p>
              </div>
              <div className="happy-hours-items">
                <Grid item lg={12}>
                  <Grid
                    item
                    container
                    lg={12}
                    spacing={2}
                    className="grid-container"
                  >
                    {drinkItems &&
                      drinkItems.length > 0 &&
                      drinkItems.map((item, i) => (
                        <Grid
                          item
                          lg={12}
                          xs={6}
                          key={i}
                          onClick={() => history.push("/item-detail/1")}
                        >
                          <div>
                            <img src={food1} alt="" />
                            <div className="product-box-row">
                              <h4 className="py-2">{item.name}</h4>
                            </div>
                            <div>
                              <span className="item-price">$28.99</span>
                              <span className="stroked-price">$35.22</span>
                            </div>
                          </div>
                        </Grid>
                      ))}
                  </Grid>
                </Grid>
              </div>
              <div className="container">
                <div className="menu-drawer-wrapper menu-box mt-4">
                  <div className="header-wrapper d-flex justify-content-between">
                    <div>
                      <div
                        className="name pointer "
                        data-bs-toggle="offcanvas"
                        data-bs-target="#selectMenu"
                        aria-controls="offcanvasBottom"
                      >
                        Lunch Menu{" "}
                        <span className="ps-3">
                          <KeyboardArrowDownIcon />
                        </span>{" "}
                      </div>
                      <div className="time">11:30 AM - 5:00 PM</div>
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <p className="popular-item text-uppercase mt-3 mb-0">
                  Popular items
                </p>
                <p>
                  The most commonly ordered items and dishes from this store
                </p>
              </div>
              <div className="product-box-row">
                {drinkItems &&
                  drinkItems.length > 0 &&
                  drinkItems.map((item, i) => (
                    <div
                      key={i}
                      className="product-box"
                      onClick={() => history.push("/category-detail/1")}
                    >
                      <h3>
                        <a onClick={() => history.push("/category-detail/1")}>
                          {item.name}
                        </a>
                      </h3>
                      <p>{item.description}</p>
                      <div className="product-box-bottom">
                        <div className="product-box-bottom-left">
                          <div className="popular">Popular</div>
                        </div>
                        <div className="add-btn">
                          <span className="item-price">$28.99</span>
                          <span className="stroked-price">$35.22</span>
                        </div>
                      </div>
                      <div className="product-box-image">
                        <a onClick={() => history.push("/category-detail/1")}>
                          <img src={item.img} alt="" />
                        </a>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        className="offcanvas offcanvas-bottom container menu-drawer-wrapper"
        tabIndex="-1"
        style={{ height: "auto", width: "100%" }}
        id="selectMenu"
        aria-labelledby="offcanvasBottomLabel"
      >
        <div className="container">
          <div className="header-wrapper d-flex justify-content-between">
            <div>
              <div className="name uppercase">All Menus</div>
            </div>
            <div>
              <CancelIcon />
            </div>
          </div>
          <div className="menu-item-name py-4 d-flex justify-content-between">
            <div className="header-wrapper d-flex align-items-center justify-content-between">
              <div>
                <input type="radio" />
              </div>
              <div className="ps-4">
                <div className="name upppercase">Lunch Menu </div>
                <div className="time">11:30 AM - 5:00 PM</div>
              </div>
            </div>
          </div>
          <div className="menu-item-name py-4 d-flex justify-content-between">
            <div className="header-wrapper d-flex align-items-center justify-content-between">
              <div>
                <input type="radio" />
              </div>
              <div className="ps-4">
                <div className="name uppercase">Dinner Menu </div>
                <div className="time">11:30 AM - 5:00 PM</div>
              </div>
            </div>
          </div>
          <div className="menu-item-name py-4 d-flex justify-content-between">
            <div className="header-wrapper d-flex align-items-center justify-content-between">
              <div>
                <input type="radio" />
              </div>
              <div className="ps-4">
                <div className="name uppercase">Happy Hour Menu </div>
                <div className="time">11:30 AM - 5:00 PM</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        className="offcanvas offcanvas-bottom container menu-drawer-wrapper"
        tabIndex="-1"
        style={{ height: "auto", width: "100%" }}
        id="offcanvasBottom"
        aria-labelledby="offcanvasBottomLabel"
      >
        <div className="container">
          <div className="header-wrapper d-flex justify-content-between">
            <div>
              <div className="name">
                Lunch Menu
                <span className="ps-3">
                  <KeyboardArrowDownIcon />
                </span>
              </div>
              <div className="time">11:30 AM - 5:00 PM</div>
            </div>
            <div>
              <CancelIcon />
            </div>
          </div>
          <div className="menu-item-name py-4 d-flex justify-content-between">
            <strong className="fnt-16">Popular Items </strong>4
          </div>
          <div className="menu-item-name py-4 d-flex justify-content-between">
            <strong className="fnt-16">Adult Caprisun </strong>4
          </div>
          <div className="menu-item-name py-4 d-flex justify-content-between">
            <strong className="fnt-16">Apptizers </strong>4
          </div>
          <div className="menu-item-name py-4 d-flex justify-content-between">
            <strong className="fnt-16">Sozu </strong>4
          </div>
          <div className="menu-item-name py-4 d-flex justify-content-between">
            <strong className="fnt-16">Wine </strong>4
          </div>
        </div>
      </div>
    </React.Fragment>
  );
};

export default LandingPage;
