//DOM

//Element
//Atribu
//Text

console.log(document);

//Element: Các thẻ
//Cách lấy các thẻ trong js

let itemElement = document.getElementById("item_01");
console.log(itemElement);

let ulElement = document.getElementById("list");
console.log(ulElement);

let listItemElement = document.getElementsByClassName("item");
console.log(listItemElement);

console.log(listItemElement.length);

Array.from(listItemElement).forEach(element => {
    console.log(element.innerText);
    
});

let listDivElement = document.getElementsByTagName("div");
console.log(listDivElement[8]);

// .querySelector: Chỉ lấy cái đầu tiên
let firstElement = document.querySelector("#item_01");
    console.log(firstElement);
    


//

let listElement = document.getElementById("list");
console.log(listElement.innerText);
console.log(listElement.innerHTML);
console.log(listElement.textContent);

let itemChangeElement = document.querySelectorAll("#item_01")[0];
itemChangeElement.innerText = "xem phim";

itemChangeElement.style.marginLeft = "20px";
