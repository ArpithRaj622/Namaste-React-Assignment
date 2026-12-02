const outerBox = React.createElement("div", {id: "outerBox"}, 
    React.createElement("div", {id: "innerBox"}, [
        React.createElement("h1", {}, "Hello World"),
        React.createElement("p", {}, "I am Learning React")
    ])
);

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(outerBox);