import React from "react";
import { Route, Redirect, withRouter } from "react-router-dom";

const Authmiddleware = ({ component: Component, layout: Layout }) => (
  <Route
    render={(props) => {
      const isAuth = Layout;
      console.log(props.location.pathname);
      if (!localStorage.getItem("authUser")) {
        return (
          <Redirect
            to={{ pathname: "/home", state: { from: props.location } }}
          />
        );
      }
      return isAuth ? (
        <Layout>
          <Component {...props} />
        </Layout>
      ) : (
        <Component {...props} />
      );
    }}
  />
);

export default withRouter(Authmiddleware);
