import React from "react";

//import { Article, Brand, CTA, Feature, Navbar } from "./components/index.js";
// That's how we can import all the components. We just need to create an index.js file where we call them, and them export form there.

import {
	Article,
	Blog,
	Features,
	Footer,
	Header,
	Possibility,
	WhatGPT3,
} from "./containers";
// If we don't mention anything after the folder name, JS will automatically takes these from index.js file

import { CTA, Brand, Navbar } from "./components";
import "./App.css";

const App = () => {
	return (
		<div className="App">
			<div className="gradient__bg">
				<Navbar />
				<Header />
			</div>
			<Brand />
			<WhatGPT3 />
			<Features />
			<Possibility />
			<CTA />
			<Blog />
			<Footer />
		</div>
	);
};

export default App;
