import React from "react";
import { Link, NavLink } from "react-router";
import "./styles.css";
export default function Router(){
    return(
        <div>
            <nav className='one'>
                <NavLink to = '/Home'>Home</NavLink>
                <NavLink to = '/Explore'>Explore</NavLink>
                <NavLink to = '/Locations'>Locations</NavLink>
                <NavLink to = '/Technologies'>Technologies</NavLink>
                <NavLink to = '/Careers'>Careers</NavLink>
                <NavLink to = '/About'>About</NavLink>
            </nav>
        </div>
    );
}