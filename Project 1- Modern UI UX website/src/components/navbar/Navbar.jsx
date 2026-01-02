import React, { useState } from "react";
import { RiMenu3Line, RiCloseLine } from "react-icons/ri";

import "./navbar.css";
import logo from "../../assets/logo.svg";

/*BEM naming convention: Block__Element-Modifier
We are using this to name our classes*/

const Navbar = () => {
	const [toggleMenu, setToggleMenu] = useState(false);

	return (
		<div className="gpt3__navbar">
			<div className="gpt3__navbar-links">
				<div className="gpt3__navbar-links_logo">
					<img src={logo} alt="logo" />
				</div>
				<div className="gpt3__navbar-links_container">
					<p>
						<a href="#home">Home</a>
					</p>
					<p>
						<a href="#wgpt3">What is GPT?</a>
					</p>
					<p>
						<a href="#possibility">Open AI</a>
					</p>
					<p>
						<a href="#features">Case Studies</a>
					</p>
					<p>
						<a href="#blog">Library</a>
					</p>
				</div>
			</div>
			<div className="gpt3__navbar-sign">
				<p>Sign in</p>
				<button type="button">Sign up</button>
			</div>
			<div class="gpt3__navbar-menu">
				{toggleMenu ? (
					<RiCloseLine
						color="#fff"
						size={27}
						onClick={() => setToggleMenu(false)}
					></RiCloseLine>
				) : (
					<RiMenu3Line
						color="#fff"
						size={27}
						onClick={() => setToggleMenu(true)}
					></RiMenu3Line>
				)}
			</div>
		</div>
	);
};

export default Navbar;

//Now as I am seeing this, components are like image tags right? Just a single tag where we are writing information about the attributes
// or in case of components, we write props.
