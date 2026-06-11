import React, { Suspense } from "react";
import {
  BrowserRouter as Router,
  Route,
  Switch,
  Redirect,
  HashRouter,
} from "react-router-dom";
import "font-awesome/css/font-awesome.min.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
// import Home from "./pages/Home";
import PublicRoute from "./routes/publicRoute";
import Category from "./pages/Category";
// import Checkout from "./pages/Checkout";
import CategoryDetail from "./pages/Category/Catyegory-Detail";
import Drinks from "./pages/Drinks";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import HomeV2 from "./pages/Home";
import ItemDetails from "./pages/ItemDetails/ItemDetails";
import Start from "./pages/Start";
import StartTab from "./pages/StartTab";
import TabFinish from "./pages/TabFinish";
import ManageTab from "./pages/ManageTab";
import ViewCart from "./pages/ViewCart";
import CheckoutV2 from "./pages/Checkout";
import EditAccountDetails from "./pages/EditAccountDetails";
// import OrderReceipt from "./pages/OrderReceipt";
import OrderDetail from "./pages/OrderDetail";
import OrderSummary from "./pages/OrderSummary";
import LandingPage from "./pages/LandingPage";
import MyAccount from "./pages/MyAccount";
import "react-toastify/dist/ReactToastify.css";
import Signin from "./pages/Signin/Signin";
import EarnPoints from "./pages/EarnPoints";
import OrderReceipt from "./pages/OrderReceipt";
import PrivateRoute from "./routes/privateRoute";

const App = (props) => {
  return (
    <React.Fragment>
      <HashRouter>
        <Switch>
          <Route
            exact
            path="/"
            render={() => {
              return localStorage.getItem("authUser") ? (
                <Redirect to="/home" />
              ) : (
                <Route exact path="/">
                  <Redirect to="/home" />
                </Route>
              );
            }}
          />

          <PrivateRoute
            restricted={false}
            publicURL={false}
            component={HomeV2}
            path="/home"
            exact
          />

          <PublicRoute
            restricted={false}
            publicURL={false}
            component={LandingPage}
            path="/landing-page"
            exact
          />

          <PublicRoute
            restricted={false}
            publicURL={false}
            component={ManageTab}
            path="/manage-tab"
            exact
          />

          <PublicRoute
            restricted={false}
            publicURL={false}
            component={Login}
            path="/login"
            exact
          />

          <PublicRoute
            restricted={false}
            publicURL={false}
            component={Signin}
            path="/signin"
            exact
          />
          <PublicRoute
            restricted={false}
            publicURL={false}
            component={Signup}
            path="/signup"
            exact
          />
          <PublicRoute
            restricted={false}
            publicURL={false}
            component={Start}
            path="/start"
            exact
          />

          <PublicRoute
            restricted={false}
            publicURL={false}
            component={StartTab}
            path="/start-tab"
            exact
          />

          <PublicRoute
            restricted={false}
            publicURL={false}
            component={TabFinish}
            path="/tab-finish"
            exact
          />

          <PublicRoute
            restricted={false}
            publicURL={false}
            component={TabFinish}
            path="/tab-finish"
            exact
          />

          <PublicRoute
            restricted={false}
            publicURL={false}
            component={ViewCart}
            path="/view-cart"
            exact
          />
          <PublicRoute
            restricted={false}
            publicURL={false}
            component={Category}
            path="/category"
            exact
          />
          {/* <PublicRoute
            restricted={false}
            publicURL={false}
            component={Checkout}
            path="/checkout"
            exact
          /> */}

          <PublicRoute
            restricted={false}
            publicURL={false}
            component={CheckoutV2}
            path="/checkout"
            exact
          />

          <PublicRoute
            restricted={false}
            publicURL={false}
            component={EditAccountDetails}
            path="/edit-account"
            exact
          />

          <PublicRoute
            restricted={false}
            publicURL={false}
            component={CategoryDetail}
            path="/category-detail/:id"
            exact
          />

          <PublicRoute
            restricted={false}
            publicURL={false}
            component={ItemDetails}
            path="/item-detail/:id"
            exact
          />

          <PublicRoute
            restricted={false}
            publicURL={false}
            component={Drinks}
            path="/drinks"
            exact
          />

          <PrivateRoute
            restricted={false}
            publicURL={false}
            component={OrderReceipt}
            path="/order-receipt"
            exact
          />

          <PrivateRoute
            restricted={false}
            publicURL={false}
            component={OrderDetail}
            path="/order-detail/:id"
            exact
          />

          <PublicRoute
            restricted={false}
            publicURL={false}
            component={OrderSummary}
            path="/order-summary"
            exact
          />

          <PublicRoute
            restricted={false}
            publicURL={false}
            component={EarnPoints}
            path="/earnPoints"
            exact
          />

          <PublicRoute
            restricted={false}
            publicURL={false}
            component={MyAccount}
            path="/my-account"
            exact
          />

          <PrivateRoute />
        </Switch>
      </HashRouter>
    </React.Fragment>
  );
};

export default App;
