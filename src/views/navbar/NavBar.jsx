import React from "react";
import {Link, NavLink} from "react-router-dom";
class NavBar extends React.Component {
    render() {
        return (
            <>
                
                <NavLink to="/home">Home</NavLink>
                <NavLink to="/test">Test</NavLink>
                <NavLink to="/todo">Todo</NavLink>
                
            </>
        )
    }
}
export default NavBar;