import React from "react";
import "./Drink.scss";
import product_14 from "../../assest/images/product-14.jpg";
import product_15 from "../../assest/images/product-15.jpg";
import product_16 from "../../assest/images/product-16.jpg";
import product_17 from "../../assest/images/product-17.jpg";
import product_18 from "../../assest/images/product-18.jpg";
import product_19 from "../../assest/images/product-19.jpg";
import product_20 from "../../assest/images/product-20.jpg";
import left_arrow from "../../assest/images/left-arrow.svg";
import right_arrow from "../../assest/images/right-arrow-2.svg";
import product_banner from "../../assest/images/product-banner.jpg";
import logo from "../../assest/images/logo.svg";
import { useHistory } from "react-router-dom";
import { makeStyles } from "@material-ui/core/styles";
import Backdrop from "@material-ui/core/Backdrop";
import CircularProgress from "@material-ui/core/CircularProgress";

const useStyles = makeStyles((theme) => ({
  backdrop: {
    zIndex: theme.zIndex.drawer + 1,
    color: "#fff",
  },
}));

const Drinks = () => {
  const classes = useStyles();
  let [loading, setLoading] = React.useState(false);
  const drinkItems = [
    {
      name: "MOONLIGHT MAGIC",
      description: "vibrant color changing cocktail made with butterfly pea…",
      price: 20,
      img: product_14,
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

  const history = useHistory();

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
                  <input type="checkbox" id="morning" />
                  <label htmlFor="morning">Morning</label>
                </div>
              </li>
              <li>
                <div className="check-box">
                  <input type="checkbox" id="noon" />
                  <label htmlFor="noon">Noon</label>
                </div>
              </li>
              <li>
                <div className="check-box">
                  <input type="checkbox" id="evening" />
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
        <div className="featured-section">
          <div className="container">
            <h2>Drinks</h2>
            <div className="filter-row">
              <div className="filter-row-left">
                <button
                  className="pushy-menu-btn"
                  onClick={() => filterAndSort()}
                >
                  Filter and sort <span>1</span>
                </button>
              </div>
              <div className="total-products">7 products</div>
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
                        ${item.price} per pound
                      </div>
                      <div className="add-btn">
                        <button>Add to order</button>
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
    </React.Fragment>
  );
};

export default Drinks;
