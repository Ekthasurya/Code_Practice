// create a h1 element using js



// const ele1 = document.createElement('h1');
// ele1.textContent = "Hello Surya";
// ele1.className ='element';
// ele1.id ='first'
// ele1.style.fontSize="30px";
// ele1.style.backgroundColor="orange";
// ele1.style.color="red";

// const ele2 = document.createElement('h1');
// ele2.textContent = "He is coming";
// ele2.className ='element';
// ele2.id ='second'
// ele2.style.fontSize="20px";
// ele2.style.backgroundColor="pink";
// ele2.style.color="green";
// const   React={
//  createElement(tag, attributes,children){
//    const ele = document.createElement(tag);
//    ele.textContent = children;
//    for (const key in attributes){
//     if (key ==='style'){
//         Object.assign(ele.style, attributes.style);
//     }else{
//     ele[key] = attributes[key];
//     }
//    }

//    return ele
// }
// }


// const ReactDOM ={
//     render: function(child,parent){
//       parent.append(child);
//     }
// }


const ele1 = React.createElement("h1", {className:"element",id:"first",style:{fontSize:'"30PX',backgroundColor:"orange",color:"red"}},"Hello Surya")
const ele2 = React.createElement("h2", {className:"element",id:"second",style:{fontSize:'"30PX',backgroundColor:"pink",color:"green"}},"He is coming")

console.log(ele1)
const root = ReactDOM.createRoot(document.getElementById('root')) ;
ReactDOM.render(ele1,root)
// ReactDOM.render(ele2,root)