const parent = React.createElement("div", {id:"heading"},
    [React.createElement("div", {id:"child"},
        [React.createElement("h1", {},"I am  an h1 tag "),React.createElement("h2", {},"I am  an h1 tag ")]
    ),React.createElement("div", {id:"child2"},
        [React.createElement("h1", {},"I am  an h1 tag "),React.createElement("h2", {},"I am  an h1 tag ")]
    )]
);


// const heading = React.createElement("h1", {id:"heading" ,xyz:"abc"}, "hello world from react!");
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);
