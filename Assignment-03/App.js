import React from "react";
import ReactDOM from "react-dom/client";
import logo from "url:./assets/images/logo.avif";

const reactElement = React.createElement(
    "div", 
    {className: "title"}, 
    React.createElement("h1", {}, "heading 1"),
    React.createElement("h2", {}, "heading 2"),
    React.createElement("h3", {}, "heading 3")
);

const jsxElement = (
    <div className="title">
        <h1>heading 1</h1>
        <h2>heading 2</h2>
        <h3>heading 3</h3>
    </div>
);

const ChildComponent = () => (
    <p className="childComponent">This is a child Component</p>
);

const ParentComponent = () => (
    <div className="title">
        <p>Component</p>
        <h1 id="heading1">heading 1</h1>
        <h2 id="heading2">heading 2</h2>
        <h3 id="heading3">heading 3</h3>
        {/* Composition of Component*/}
        <ChildComponent/>
        {ChildComponent()}
        <ChildComponent></ChildComponent>

        <br/>
        <p>React Element</p>
        {reactElement}

        <br/>
        <p>JSX Element</p>
        {jsxElement}
    </div>
);

const Header = () => (
    <div className="header">
        <img src={logo} alt="logo" />
        <input type="text" />
        <i className="fa-solid fa-user"></i>
    </div>
); 

const HomePage = () => (
    <div>
        <Header />
        <ParentComponent />
    </div>

);


const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<HomePage />);