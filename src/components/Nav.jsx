import React from 'react'
import { Link } from 'react-router-dom';

const Nav = () => {
  return (
    <nav>
        <h2>LoremArt</h2>
        <ul>
            <Link to="/"><li>Home</li></Link>
            <Link to="/works"><li>Works</li></Link>
            <Link to="/login"><li>Login</li></Link>
            <Link to="/contact"><li>Contact</li></Link>
        </ul>
    </nav>
  )
}

export default Nav;