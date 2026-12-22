let bagItems;
onLoad();
window.addEventListener("pageshow", (evt) => {
  if (evt.persisted) {
    window.location.reload();
  }
});
function onLoad() {
  let bagItemsStr = localStorage.getItem("bagItems");
  bagItems = bagItemsStr ? JSON.parse(bagItemsStr) : [];
  displayItemsOnHomePage();
  displayBagIcon();
}
function addToBag(itemId) {
  bagItems.push(itemId);
  localStorage.setItem("bagItems", JSON.stringify(bagItems));
  displayBagIcon();
}

function displayBagIcon() {
  let bagIconEle = document.querySelector(".bag-item-count");
  let count = bagItems.length;
  if (count > 0) {
    bagIconEle.style.visibility = "visible";
    bagIconEle.innerText = bagItems.length;
  } else {
    bagIconEle.style.visibility = "hidden";
  }
}
function displayItemsOnHomePage() {
  let itemsContainerEle = document.querySelector(".items-container");
  if (!itemsContainerEle) {
    return;
  }
  let innerHtml = "";
  itemArr.forEach((item) => {
    innerHtml += `
      <div class="item-container">
        <img class="item-image" src="${item.image}" alt="item-image">
        <div class="rating">
          ${item.rating.stars || ""} <i class="fa-solid fa-star" style="color: rgb(110, 230, 190);"></i> | ${item.rating.count || ""}
        </div>
        <div class="company-name">${item.company}</div>
        <div class="item-name">${item.item_name}</div>
        <div class="price">
          <span class="current-price">Rs ${item.current_price}</span>
          <span class="original-price">Rs ${item.original_price}</span>
          <span class="discount">(${item.discount_percentage || ""}% OFF)</span>
        </div>
        <button class="btn-add-bag" onclick="addToBag(${item.id});">Add to Bag</button>
      </div>`;
  });
  itemsContainerEle.innerHTML = innerHtml;
}
