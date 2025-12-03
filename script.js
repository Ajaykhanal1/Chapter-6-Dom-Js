//      DOM -- Document Object Model
document.body.style.background="#63E1F8";

//      DOM -- Manipulation
//  selecting with id
const header =document.getElementById("header");
console.log(header);


//  Selecting with class
const heading_class = document.getElementsByClassName("heading_class");
console.log(heading_class);

//  Selecting with tags
const tag_select = document.getElementsByTagName("h1");
console.log(tag_select);


//  Query Selector
let a = document.querySelector("h2");
console.log("Query Selector ",a);

//  Query Selector All
let b = document.querySelectorAll("h2");
console.log("Query Selector All",b);

//  tagName - return which tag is used
let A = document.querySelector("p");
console.log(A.tagName);


let div = document.querySelector("div");
console.log(div.innerHTML);// -- Everything in div element
console.log(div.innerText);// -- Only inner text of the element 


//  Update innerHtml
div.innerText ="ABCD";


//  Q. =>   Concate inner text with additional text
let h3 = document.querySelector("h3");
h3.innerText = h3.innerText + " Ajay";



//  Q. =>   updaing inner html with loop 
let divs = document.querySelectorAll(".box");

let i = 1;
for(div of divs){
    div.innerText = `New value ${i}.`
    i++;
}

