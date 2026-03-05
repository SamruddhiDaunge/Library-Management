let books = [];

function addBook(){

let title = document.getElementById("title").value;
let author = document.getElementById("author").value;

if(title === "" || author === ""){
alert("Please fill all fields");
return;
}

let book = {
title:title,
author:author
};

books.push(book);

displayBooks();

document.getElementById("title").value="";
document.getElementById("author").value="";
}

function displayBooks(){

let list = document.getElementById("bookList");

list.innerHTML="";

books.forEach((book,index)=>{

let li = document.createElement("li");

li.innerHTML = book.title + " by " + book.author +
` <button onclick="deleteBook(${index})">Delete</button>`;

list.appendChild(li);

});

}

function deleteBook(index){

books.splice(index,1);

displayBooks();

}

function searchBook(){

let input = document.getElementById("search").value.toLowerCase();

let list = document.getElementById("bookList").getElementsByTagName("li");

for(let i=0;i<list.length;i++){

let text = list[i].innerText.toLowerCase();

if(text.includes(input)){
list[i].style.display="";
}
else{
list[i].style.display="none";
}

}

}