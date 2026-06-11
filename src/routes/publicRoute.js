import React from 'react';
import { Route, Redirect } from 'react-router-dom';

const PublicRoute = ({component: Component, restricted, ...rest}) => {
    const isLogin =  (localStorage.getItem("authUser"))
    return (
        <Route {...rest} render={props => (

            isLogin && restricted ? 
                <Redirect to="/home" />
            : <Component {...props} />
        )} />
    );
};

export default PublicRoute;