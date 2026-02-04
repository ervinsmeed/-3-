let nameInput = document.querySelector("#name");
let priceInput = document.querySelector("#price");
let imgInput = document.querySelector("#image");
let btn = document.querySelector("#btn");
let container = document.querySelector(".container");

btn.addEventListener("click", () => {
  let obj = {
    name: nameInput.value,
    price: priceInput.value,
    img: imgInput.value,
    id: Date.now(),
  };

  let data = JSON.parse(localStorage.getItem("products")) || [];
  data.push(obj);
  localStorage.setItem("products", JSON.stringify(data));

  nameInput.value = "";
  priceInput.value = "";
  imgInput.value = "";

  readTask();
});

function readTask() {
  container.innerHTML = "";
  let data = JSON.parse(localStorage.getItem("products")) || [];

  data.forEach((el) => {
    let h1 = document.createElement("h1");
    let h3 = document.createElement("h3");
    let img = document.createElement("img");
    let del = document.createElement("button");
    let edit = document.createElement("button");
    let div = document.createElement("div");

    h1.textContent = el.name;
    h3.textContent = el.price;
    img.src = el.img;
    img.style.width = "200px";

    del.textContent = "delete";
    edit.textContent = "edit";

    div.append(h1, h3, img, del, edit);
    container.append(div);

    del.addEventListener("click", () => deleteTask(el.id));
    edit.addEventListener("click", () => editTask(el.id));
  });
}

function deleteTask(id) {
  let data = JSON.parse(localStorage.getItem("products")) || [];
  data = data.filter((item) => item.id !== id);
  localStorage.setItem("products", JSON.stringify(data));
  readTask();
}

function editTask(id) {
  let data = JSON.parse(localStorage.getItem("products")) || [];
  let el = data.find((item) => item.id === id);

  nameInput.value = el.name;
  priceInput.value = el.price;
  imgInput.value = el.img;

  deleteTask(id);
}

readTask();
