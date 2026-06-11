import React from "react";
import "./Category.scss";
import logo_circle from "../../assest/images/logo-circle.png";
import icon_cart from "../../assest/images/icon-cart.png";
import category_1 from "../../assest/images/categories-1.jpg";
import category_2 from "../../assest/images/categories-2.jpg";
import category_3 from "../../assest/images/categories-3.jpg";
import category_4 from "../../assest/images/categories-4.jpg";
import category_5 from "../../assest/images/categories-5.jpg";
import category_6 from "../../assest/images/categories-5.jpg";

import cart_image_1 from "../../assest/images/cart-image-1.jpg";
import right_arrow from "../../assest/images/right-arrow-2.svg";
import product_1 from "../../assest/images/product-1.jpg";
import slider_image from "../../assest/images/slider-image.jpg";
import left_arrow from "../../assest/images/left-arrow.svg";
import logo from "../../assest/images/logo.svg";
import banner from "../../assest/images/banner.jpg";
import { useHistory } from "react-router-dom";
import OfferModal from "../../components/layout/OfferModal";
import { REACT_APP_API_URL } from "../../config";
import Backdrop from "@material-ui/core/Backdrop";
import CircularProgress from "@material-ui/core/CircularProgress";
import { makeStyles } from "@material-ui/core/styles";
import { useLocation } from "react-router-dom";
import axios from "axios";

const useStyles = makeStyles((theme) => ({
  backdrop: {
    zIndex: theme.zIndex.drawer + 1,
    color: "#fff",
  },
}));

const Category = () => {
  console.log("category")
  let [loading, setLoading] = React.useState(true);
  const location = useLocation();
  const classes = useStyles();
  const history = useHistory();
  const [productData, setProductData] = React.useState([]);
  let [subTotal, setSubTotal] = React.useState(0);
  const [cartItemsData, setCartItemsData] = React.useState([]);
  const [chooseMenu, setMenu] = React.useState();
  const [filter, setFilter] = React.useState();
  const [quantity, setQuantity] = React.useState(0);

  const [openMenuModal, changeStatusMenu] = React.useState(false);

  React.useEffect(async () => {
    getProducts();
    getAllMenu();
  }, []);
  React.useEffect(async () => {
    const sum = cartItemsData.reduce(function (result, item) {
      return result + parseFloat(item.price);
    }, 0);

    console.log("sum----", sum);
  }, [cartItemsData]);

  const increaseQuantity = (item) => {
    console.log("item-----", item);
    item.quantity = item.quantity ? item.quantity + 1 : 0 + 1;
    console.log("item-----", item);
  };

  const decreaseQuantity = () => {
    setQuantity((value) => value - 1);
  };

  const addToCart = (item) => {
    console.log("item------", item);
    cartItemsData.push(item);
    setCartItemsData(cartItemsData);
    console.log("cart Items---->>", cartItemsData);

    cartItemsData.map((item) => {
      setSubTotal(parseInt(item.price) * item.quantity ? item.quantity : 1);
    });

    console.log("subTotal------", subTotal);

    // setSubTotal(subTotal);
  };

  const getProducts = async () => {
    axios
      .get(`${REACT_APP_API_URL}/api/v2/frontend/featured`)
      .then((res) => {
        console.log("--resposne-------", res);
        res.data.map((item) => {
          if (item.status == 1) {
            item["isChecked"] = true;
          } else {
            item["isChecked"] = false;
          }
        });
        setProductData(res.data);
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

  const getAllMenu = async () => {
    axios
      .get(`${REACT_APP_API_URL}/api/v1/frontend/getmenu`)
      .then((res) => {
        console.log("--resposne-------", res);

        // setProductData(res.data);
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

  const filterAndSort = () => {
    console.log("filterAndSort------");
    const body = document.getElementsByTagName("body");
    console.log("body----", body);
    body[0].classList.add("pushy-active");
  };

  const applyFilter = () => {
    const body = document.getElementsByTagName("body");
    console.log("body----", body);
    body[0].classList.remove("pushy-active");
    history.push("/drinks");
  };

  const pushSubMenu = (id) => {
    const elmnt = document.getElementById(id);
    elmnt.classList.add("pushy-open");
  };

  const removeSubMenu = (id) => {
    const elmnt = document.getElementById(id);
    elmnt.classList.remove("pushy-open");
  };

  const cartOpen = (id) => {
    const elmnt = document.getElementById(id);
    elmnt.classList.add("show");
  };

  const cartClose = (id) => {
    const elmnt = document.getElementById("shopping-cart");
    elmnt.classList.remove("show");
  };

  const checkout = (id) => {
    const payload = {
      items: cartItemsData,
    };

    axios
      .post(`${REACT_APP_API_URL}/api/v1/frontend/getmenu`, payload)
      .then((res) => {
        console.log("--resposne-------", res);
        const elmnt = document.getElementById("shopping-cart");
        elmnt.classList.remove("show");
        openMenuPopup();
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

  return (
    <React.Fragment>
      <Backdrop className={classes.backdrop} open={loading}>
        <CircularProgress color="inherit" />
      </Backdrop>
      <div className="pushy pushy-static">
        <div className="filter-header">
          <div className="cart-menu-title">Filter and sort</div>
          <div className="cart-number-products">7 products</div>
        </div>
        <ul className="pushy-main-submenu">
          <li id="availability">
            <a onClick={() => pushSubMenu("availability")}>
              Availability
              <img
                src={right_arrow}
                alt=""
                className="submenu-arrow"
                onClick={() => pushSubMenu("availability")}
              />
            </a>
            <ul className="pushy-submenu">
              <li
                className="pushy-close-submenu"
                onClick={() => removeSubMenu("availability")}
              >
                <img src={left_arrow} alt="" />
                &nbsp; Availability
              </li>
              <li>
                <div className="check-box">
                  <input type="checkbox" id="morning" readOnly />
                  <label htmlFor="morning">Morning</label>
                </div>
              </li>
              <li>
                <div className="check-box">
                  <input type="checkbox" id="noon" readOnly />
                  <label htmlFor="noon">Noon</label>
                </div>
              </li>
              <li>
                <div className="check-box">
                  <input type="checkbox" id="evening" readOnly />
                  <label htmlFor="evening">Evening</label>
                </div>
              </li>
            </ul>
          </li>
          <li id="price">
            <a onClick={() => pushSubMenu("price")}>
              Price <img src={right_arrow} alt="" className="submenu-arrow" />
            </a>
            <ul className="pushy-submenu">
              <li
                className="pushy-close-submenu"
                onClick={() => removeSubMenu("price")}
              >
                <img src={left_arrow} alt="" />
                &nbsp; Price
              </li>
              <li>
                <div className="check-box">
                  <input type="checkbox" id="below-10" />
                  <label htmlFor="below-10">Below $10</label>
                </div>
              </li>
              <li>
                <div className="check-box">
                  <input type="checkbox" id="above-10" />
                  <label htmlFor="above-10">Above $10</label>
                </div>
              </li>
              <li>
                <div className="check-box">
                  <input type="checkbox" id="above-20" />
                  <label htmlFor="above-20">Above $20</label>
                </div>
              </li>
            </ul>
          </li>
          <li id="food-option">
            <a onClick={() => pushSubMenu("food-option")}>
              Food Options
              <img src={right_arrow} alt="" className="submenu-arrow" />
            </a>
            <ul className="pushy-submenu">
              <li
                className="pushy-close-submenu"
                onClick={() => removeSubMenu("food-option")}
              >
                <img src={left_arrow} alt="" />
                &nbsp; Food Options
              </li>
              <li>
                <div className="check-box">
                  <input type="checkbox" id="pescetarian" />
                  <label htmlFor="pescetarian">Pescetarian</label>
                </div>
              </li>
              <li>
                <div className="check-box">
                  <input type="checkbox" id="vegan" />
                  <label htmlFor="vegan">Vegan</label>
                </div>
              </li>
              <li>
                <div className="check-box">
                  <input type="checkbox" id="vegetarian" />
                  <label htmlFor="vegetarian">Vegetarian</label>
                </div>
              </li>
            </ul>
          </li>
          <li>
            <div className="pushy-filter-list-title">Sort by </div>
            <div className="pushy-filter-list">
              <select className="form-select">
                <option value="best-selling">Best Selling</option>
                <option value="newest-first">Newest First</option>
                <option value="price-high">Price - High to Low</option>
                <option value="price-low">Price - Low to High</option>
              </select>
            </div>
          </li>
        </ul>
        <div className="pushy-menu-bottom">
          <div className="pushy-menu-bottom-left">
            <button onClick={() => applyFilter()}>Remove all</button>
          </div>
          <div className="pushy-menu-bottom-right">
            <button onClick={() => applyFilter()}>Apply</button>
          </div>
        </div>
      </div>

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
                {cartItemsData &&
                  cartItemsData.length > 0 &&
                  cartItemsData.map((item, i) => (
                    <li key={i}>
                      <div className="product-image">
                        <img src={cart_image_1} alt="" />
                      </div>
                      <div className="product-title">{item.title}</div>
                      <div className="product-caption">
                        {item.description ? item.description : "--"}
                      </div>
                      <div className="price">
                        <span>$</span>
                        {item.price}
                      </div>
                      <div className="cart-qty">
                        <span
                          className="input-number-decrement"
                          onClick={() =>
                            item?.quantity > 0 && decreaseQuantity(item)
                          }
                        >
                          -
                        </span>
                        <input
                          className="input-number"
                          type="text"
                          value="1"
                          value={item?.quantity}
                          min="0"
                          max="10"
                          readOnly
                        />
                        <span
                          className="input-number-increment"
                          onClick={() => increaseQuantity(item)}
                        >
                          +
                        </span>
                      </div>
                    </li>
                  ))}
                {!cartItemsData?.length && (
                  <div className="no-data text-center">No Product</div>
                )}
              </ul>
            </div>
            {cartItemsData && cartItemsData.length > 0 && (
              <div className="offcanvas-total-row-wrp">
                <div className="offcanvas-total-row">
                  <span className="float-left">Subtotal</span>
                  <span className="float-right">{subTotal} </span>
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
            )}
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

      <header>
        <div className="container">
          <div className="logo">
            <img src={logo} alt="" className="img-fluid m-auto d-block" />
          </div>
          <div className="arrow-container">
            <button
              className="header-arrow"
              onClick={() => history.push("/home")}
            ></button>
          </div>
        </div>
      </header>
      <div id="banner">
        <div className="container">
          <div className="banner-container">
            <div className="banner-logo">
              <a href="#">
                <img src={logo_circle} alt="" />
              </a>
            </div>
            <img src={banner} alt="" />
          </div>
        </div>
      </div>

      <div id="middle">
        <div className="categories-top">
          <div className="container">
            <div className="categories-top-row">
              <div className="timing-box">
                <label>Choose a Menu</label>
                <select
                  className="form-select"
                  onChange={(event) => setMenu(event.target.value)}
                >
                  <option value="lunch 2-5PM">LUNCH 2-5PM</option>
                  <option value="dinner 7-11PM">Dinner 7-11PM</option>
                </select>
              </div>
              <div className="right-part">
                <div className="filter-list-wrp">
                  <div className="filter-list">
                    <select
                      className="form-select"
                      onChange={(event) => setFilter(event.target.value)}
                    >
                      <option value="none">None</option>
                      <option value="none">None</option>
                      <option value="none">None</option>
                    </select>
                  </div>
                  <span className="title">Filter</span>
                </div>
                <div className="cart-btn">
                  <button
                    data-bs-toggle="offcanvas"
                    data-bs-target="#offcanvasRight"
                    aria-controls="offcanvasRight"
                  >
                    <span
                      className="cart-btn-image"
                      onClick={() => cartOpen("shopping-cart")}
                    >
                      <span>{cartItemsData.length}</span>
                      <img src={icon_cart} alt="" />
                    </span>
                    <span className="title">Cart</span>
                  </button>
                </div>
              </div>
            </div>
            <div className="categories-top-data">
              <div className="categories-top-logo">
                <img
                  src="images/logo-circle.png"
                  alt=""
                  className="img-fluid m-auto d-block"
                />
              </div>
              <h1>HOUSE SPECIAL</h1>
              <p>
                Margarita pizza with tomatoes and cheese and a hand-made crust
                with tomato sauce and parmesan cheese.
              </p>
            </div>
          </div>
        </div>
        <div className="categories-section">
          <div className="container">
            <h2>Categories</h2>
            <div className="categories-row">
              <div className="row g-3">
                <div className="col-6">
                  <div className="categories-box">
                    <a href="#">
                      <span className="categories-image">
                        <img src={category_1} alt="" />
                      </span>
                      <span className="categories-title">Appetizers</span>
                    </a>
                  </div>
                </div>
                <div className="col-6">
                  <div className="categories-box">
                    <a href="#">
                      <span className="categories-image">
                        <img src={category_2} alt="" />
                      </span>
                      <span className="categories-title">Seafood Boils</span>
                    </a>
                  </div>
                </div>
                <div className="col-6">
                  <div className="categories-box">
                    <a href="#">
                      <span className="categories-image">
                        <img src={category_3} alt="" />
                      </span>
                      <span className="categories-title">
                        Soup &amp; Salads
                      </span>
                    </a>
                  </div>
                </div>
                <div className="col-6">
                  <div className="categories-box">
                    <a href="#">
                      <span className="categories-image">
                        <img src={category_4} alt="" />
                      </span>
                      <span className="categories-title">Sandwhiches</span>
                    </a>
                  </div>
                </div>
                <div className="col-6">
                  <div className="categories-box">
                    <a href="#">
                      <span className="categories-image">
                        <img src={category_5} alt="" />
                      </span>
                      <span className="categories-title">Sides</span>
                    </a>
                  </div>
                </div>
                <div className="col-6">
                  <div
                    className="categories-box"
                    onClick={() => history.push("/drinks")}
                  >
                    <a>
                      <span className="categories-image">
                        <img src={category_6} alt="" />
                      </span>
                      <span className="categories-title">Drinks</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="featured-section">
          <div className="container">
            <h2>Featured Items</h2>
            <div className="filter-row">
              <div className="filter-row-left">
                <button
                  className="pushy-menu-btn"
                  onClick={() => filterAndSort()}
                >
                  Filter and sort <span>1</span>
                </button>
              </div>
              <div className="total-products">13 products</div>
            </div>
            <div className="product-box-row">
              {productData &&
                productData.length > 0 &&
                productData.map((item, i) => (
                  <div className="product-box" key={i}>
                    <h3>
                      <a>{item.title}</a>
                    </h3>
                    <p>{item.description ? item.description : "--"}</p>
                    <div className="product-box-bottom">
                      <div className="product-box-bottom-left">
                        ${item.price}
                        <span>{item.calories ? item.calories : "--"}</span>
                      </div>
                      <div className="add-btn">
                        <button onClick={() => addToCart(item)}>
                          Add to order
                        </button>
                      </div>
                    </div>
                    <div className="product-box-image">
                      <a href="#">
                        {/* <img src={item.images.length ?item.images[0] : product_1 } alt="" /> */}
                        <img src={product_1} alt="" />
                      </a>
                    </div>
                  </div>
                ))}
            </div>
            <div className="back-btn horizontal-center">
              <button className="btn-blue-border w-full">
                Back to Categories
              </button>
            </div>
          </div>
        </div>

        <div
          id="myCarousel"
          className="carousel slide position-static drinks-carousal slider-section"
          data-ride="carousel"
        >
          <div className="carousel-inner">
            <ol className="carousel-indicators">
              <li
                data-target="#myCarousel"
                data-slide-to="0"
                className="active"
              >
                <span></span>
              </li>
              <li data-target="#myCarousel" data-slide-to="1">
                <span></span>
              </li>
              <li data-target="#myCarousel" data-slide-to="2">
                <span></span>
              </li>
            </ol>
            <div className="item active">
              <div className="banner-slide bg-1">
                <div className="container">
                  <div className="slider-box">
                    <div className="slider-box-image">
                      <img src={slider_image} alt="" />
                    </div>
                    <h3>ADULT CAPRI-SUN</h3>
                    <p>
                      Vibrant color changing cocktail made with butterfly pea
                      infused soju with notes of fresh lemon juice, topped with
                      a grapefruit hard seltzer
                    </p>
                    <div className="slider-btn horizontal-center">
                      <a
                        className="blue-btn w-full"
                        onClick={() => history.push("/drinks")}
                      >
                        View drinks
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="item">
              <div className="banner-slide bg-1">
                <div className="container">
                  <div className="slider-box">
                    <div className="slider-box-image">
                      <img src={slider_image} alt="" />
                    </div>
                    <h3>ADULT CAPRI-SUN</h3>
                    <p>
                      Vibrant color changing cocktail made with butterfly pea
                      infused soju with notes of fresh lemon juice, topped with
                      a grapefruit hard seltzer
                    </p>
                    <div className="slider-btn horizontal-center">
                      <a
                        className="blue-btn w-full"
                        onClick={() => history.push("/drinks")}
                      >
                        View drinks
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="item">
              <div className="banner-slide bg-1">
                <div className="container">
                  <div className="slider-box">
                    <div className="slider-box-image">
                      <img src={slider_image} alt="" />
                    </div>
                    <h3>ADULT CAPRI-SUN</h3>
                    <p>
                      Vibrant color changing cocktail made with butterfly pea
                      infused soju with notes of fresh lemon juice, topped with
                      a grapefruit hard seltzer
                    </p>
                    <div className="slider-btn horizontal-center">
                      <a
                        className="blue-btn w-full"
                        onClick={() => history.push("/drinks")}
                      >
                        View drinks
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <footer>
          <div className="container">
            <div className="newsletter-box">
              <div className="newsletter-box-title">
                SUBSCRIBE TO OUR EMAILS
              </div>
              <p>
                Be the first to know about new collections and exclusive offers.
              </p>
              <div className="newsletter-textbox horizontal-center">
                <input type="email" id="email" readOnly placeholder=" Email" />
                <button></button>
              </div>
            </div>
            <div className="footer-logo">
              <img src="images/logo-circle.png" alt="" />
            </div>
            <div className="footer-small-title">Heading</div>
            <p>
              Share contact information, store details, and brand content with
              your customers.
            </p>
          </div>
          <div className="footer-border"></div>
        </footer>
      </div>
      <OfferModal showOfferModal={openMenuModal} />
    </React.Fragment>
  );
};

export default Category;
