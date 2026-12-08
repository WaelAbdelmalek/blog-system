let container = document.querySelector(".container");
let inpTitle = document.querySelector(".inp-title");
let inpBlog = document.querySelector(".inp-blog");
let submit = document.querySelector(".submit");
let search = document.querySelector(".search");
let main = document.querySelector(".main");
search.addEventListener("click", searchFun);
let editId = null;

let arr = JSON.parse(localStorage.getItem("blogs")) || [];

render();
submit.addEventListener("click", addBLog);
function addBLog() {
  if (editId === null) {
    if (inpTitle.value != "" && inpBlog.value != "") {
      saveAndRender(inpTitle.value, inpBlog.value);
      inpBlog.value = "";
      inpTitle.value = "";
    }
  } else {
    if (inpTitle.value != "" && inpBlog.value != "") {
      let item = arr.find((ele) => {
        return ele.id === editId;
      });
      item.blog = inpBlog.value;
      item.title = inpTitle.value;
      localStorage.setItem("blogs", JSON.stringify(arr));
      inpBlog.value = "";
      inpTitle.value = "";

      render();
      editId = null;
    }
  }
}
function saveAndRender(title, blog) {
  let blogOBJ = {
    id: Date.now(),
    title: title,
    blog: blog,
  };
  arr.push(blogOBJ);
  localStorage.setItem("blogs", JSON.stringify(arr));
  render();
}
function render(data = arr) {
  main.innerHTML = "";
  data.forEach((ele) => {
    let containerBlog = document.createElement("div");
    containerBlog.classList.add("container-blog");
    let blog = document.createElement("div");
    blog.classList.add("blog");
    let spanTitle = document.createElement("span");
    spanTitle.classList.add("title");
    spanTitle.innerHTML = ele.title;

    let text = document.createElement("p");
    text.classList.add("text");
    text.innerHTML = ele.blog;
    blog.appendChild(spanTitle);
    blog.appendChild(text);

    let btns = document.createElement("div");
    btns.classList.add("btns");
    let edit = document.createElement("span");
    edit.classList.add("edit");
    edit.textContent = "Edit";
    edit.setAttribute("data-id", ele.id);
    edit.addEventListener("click", editFun);

    let Delete = document.createElement("span");
    Delete.classList.add("delete");
    Delete.textContent = "Delete";
    Delete.setAttribute("data-id", ele.id);
    Delete.addEventListener("click", delFun);

    btns.appendChild(edit);
    btns.appendChild(Delete);

    containerBlog.appendChild(blog);
    containerBlog.appendChild(btns);
    main.appendChild(containerBlog);
  });
  let clear = document.createElement("span");
  clear.classList.add("clear-blogs");
  clear.textContent = "Clear All Blogs";
  clear.addEventListener("click", clearFun);
  main.appendChild(clear);
}

function delFun() {
  let id = Number(this.dataset.id);
  arr = arr.filter((ele) => ele.id !== id);
  localStorage.setItem("blogs", JSON.stringify(arr));
  render();
}

function editFun() {
  let id = Number(this.dataset.id);
  let item = arr.find((ele) => {
    return ele.id === id;
  });
  inpBlog.value = item.blog;
  inpTitle.value = item.title;
  editId = item.id;
}
function searchFun() {
  if (inpBlog.value != "") {
    let valueBl = inpBlog.value.toLowerCase();

    let result = arr.filter(
      (ele) =>
        ele.title.toLowerCase().includes(valueBl) ||
        ele.blog.toLowerCase().includes(valueBl),
    );

    render(result);
  } else {
    render();
  }
}
function clearFun() {
  arr = [];
  localStorage.setItem("blogs", JSON.stringify(arr));
  render();
}
