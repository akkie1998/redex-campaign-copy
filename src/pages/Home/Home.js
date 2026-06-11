import React, { useState, useEffect } from "react";
import "./Home.scss";
import account_icon from "../../assest/images/account_icon.svg";
import { useHistory } from "react-router-dom";
import { makeStyles } from "@material-ui/core/styles";
import Backdrop from "@material-ui/core/Backdrop";
import CircularProgress from "@material-ui/core/CircularProgress";
import HomeTab from "./Components/HomeTab";
import Grid from "@material-ui/core/Grid";
import CancelIcon from "@material-ui/icons/Cancel";
import KeyboardArrowDownIcon from "@material-ui/icons/KeyboardArrowDown";
import { REACT_APP_API_URL } from "../../config";
import axios from "axios";
import { useSelector, useDispatch } from "react-redux";
import LoyalityTabs from "./Components/LoyalityTabs";

const useStyles = makeStyles((theme) => ({
  backdrop: {
    zIndex: theme.zIndex.drawer + 1,
    color: "#fff",
  },
}));

const Home = () => {
  const classes = useStyles();
  const cartQuantity = useSelector((state) => state.cart.totalQuantity);
  let [loading, setLoading] = React.useState(false);
  const [tabValue, setTabValue] = useState(0);
  const [menuData, setMenuData] = useState([]);
  const [menuItemData, setMenuItemData] = useState([]);
  const [sectionItem, setSectionItem] = useState([]);
  const [menuTabName] = useState(["Main Menu"]);
  const history = useHistory();

  useEffect(() => {
    getMenu();
  }, []);

  const groupByCategory = (section) => {
    console.log("sedtion---", section);
    const groupBy = section.reduce((group, product) => {
      const { name, items } = product;
      group[name] = group[name] ?? [];
      group[name].push(items);
      return group;
    }, []);
    console.log("groupBy----", groupBy);
  };

  const getMenu = async () => {
    setLoading(true);
    axios
      .get(`${REACT_APP_API_URL}/api/v2/frontend/getmenu`)
      .then((res) => {
        console.log("--resposne-------", res);
        console.log("--resposne-------section", res.data[0].sections[0].items);
        setLoading(false);
        setMenuData(res.data);
        if (res.data.length) {
          let products = [];
          res.data.map((item) => {
            item.sections.map((section) => {
              products = [...products, ...section.items];
            });
          });
          console.log("products-------", products);
          setMenuItemData(products);
          groupByCategory(res.data[0].sections);
          setSectionItem(res.data[0].sections);
        }
      })
      .catch((err) => {
        console.log("err---", err);
        setLoading(false);
        // console.log("catch errror-----------");
        // if (err.response.status === 401 || err.response.status === 500) {
        //   localStorage.clear();
        // }
      });
  };

  return (
    <React.Fragment>
      <Backdrop className={classes.backdrop} open={loading}>
        <CircularProgress color="inherit" />
      </Backdrop>

      <header className="round-header">
        <div className="container d-flex justify-content-between clawdaddy-header ">
          <div className="logo fnt-18">Clawdaddy NYC - Les</div>
          <div
            className="logo text-right pointer"
            data-bs-toggle="offcanvas"
            data-bs-target="#loyalityScreen"
            aria-controls="offcanvasBottom"
            // onClick={() => history.push("/my-account")}
          >
            <span
              data-bs-toggle="offcanvas"
              data-bs-target="#loyalityScreen"
              aria-controls="offcanvasBottom"
            >
              <img src={account_icon} />
            </span>
          </div>
        </div>
      </header>

      <div id="middle" className="h-100">
        <div className="container p-0">
          <HomeTab
            tabValue={tabValue}
            tabNames={menuTabName}
            setTabValue={setTabValue}
            showMenuIcon={true}
          />
        </div>
        <div className="featured-section h-100">
          <div className="container home-container-height p-4">
            {sectionItem?.map((section) => (
              <>
                <div>
                  <p className="popular-item text-uppercase mb-2">
                    {section.name}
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
                      {section &&
                        section?.items?.length > 0 &&
                        section?.items?.map((item, i) => (
                          <Grid
                            item
                            lg={12}
                            xs={6}
                            key={i}
                            onClick={() =>
                              history.push(`/item-detail/${item.id}`)
                            }
                          >
                            <div>
                              <img
                                className="w-100"
                                src={item.images[0]}
                                alt="...loading"
                              />
                              <div className="product-box-row">
                                <h4 className="py-2">{item.title}</h4>
                              </div>
                              <div>
                                <span className="item-price">{item.price}</span>
                                <span className="stroked-price">$35.22</span>
                              </div>
                            </div>
                          </Grid>
                        ))}
                    </Grid>
                  </Grid>
                </div>
              </>
            ))}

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
                      Lunch Menu
                      <span className="ps-3">
                        <KeyboardArrowDownIcon />
                      </span>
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
              <p>The most commonly ordered items and dishes from this store</p>
            </div>
            <div className="product-box-row">
              {menuItemData &&
                menuItemData.length > 0 &&
                menuItemData.map((item, i) => (
                  <div
                    key={i}
                    className="product-box"
                    onClick={() => history.push(`/item-detail/${item.id}`)}
                  >
                    <h3>
                      <a
                        onClick={() => history.push(`/item-detail/${item.id}`)}
                      >
                        {item?.title}
                      </a>
                    </h3>
                    <p>{item?.description || "--"}</p>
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
                      <a
                        onClick={() => history.push(`/item-detail/${item.id}`)}
                      >
                        <img className="w-100" src={item?.images[0]} alt="" />
                      </a>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
        {cartQuantity > 0 && (
          <div className="container view-cart-wrapper-home">
            <div className="btn-row btn-wrap  container">
              <button
                className="btn-red view-cart-btn w-full"
                data-bs-toggle="modal"
                data-bs-target="#thankyouModal"
                onClick={() => history.push("view-cart")}
              >
                View Cart
                <span className="cart-item-count ms-4">{cartQuantity}</span>
              </button>
            </div>
          </div>
        )}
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

      <div
        className="offcanvas offcanvas-bottom container loyality-drawer-wrapper"
        tabIndex="-1"
        style={{ height: "100%", width: "100%" }}
        id="loyalityScreen"
        aria-labelledby="offcanvasBottomLabel"
      >
        <LoyalityTabs />
      </div>
    </React.Fragment>
  );
};

export default Home;
