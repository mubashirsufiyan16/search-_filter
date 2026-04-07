import { getUsers } from "/api.js";
import { deb } from "/debounce.js";
let list = document.getElementById("list");
let search = document.getElementById("search");
let allUsers = [];


async function loadData() {
  allUsers = await getUsers();
  displayData(allUsers);
}
loadData();


function displayData(users) {
  list.innerHTML = users
    .map(user => `<li>${user.name}</li>`)
    .join("");
}
const handleSearch = deb(function () {
  let value = search.value.toLowerCase();
  let filtered = allUsers.filter(user =>
    user.name.toLowerCase().includes(value)
  );
  displayData(filtered);
}, 1000);

search.addEventListener("input", handleSearch);