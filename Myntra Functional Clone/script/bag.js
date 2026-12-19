const CONVENIENCE_FEE = 99;
let bagItemObjects;
onLoad();
function onLoad() {
  loadBagItemObjects();
  displayBagItems();
  displayBagSummery();
}

function displayBagSummery() {
  let bagSummeryEle = document.querySelector(".bag-summary");
  let noOfItems = bagItemObjects.length;
  let totalMRP = 0;
  let discountOnMRP = 0;

  bagItemObjects.forEach(bagItem => {
    totalMRP += bagItem.original_price;
    discountOnMRP += (bagItem.original_price - bagItem.current_price);
  })

  let totalAmount = (totalMRP - discountOnMRP) + CONVENIENCE_FEE;
  bagSummeryEle.innerHTML = `
    <div class="bag-details-container">
      <div class="price-header">PRICE DETAILS (${noOfItems} Items)</div>
      <div class="price-item">
        <span class="price-item-tag">Total MRP</span>
        <span class="price-item-value">₹${totalMRP}</span>
      </div>
      <div class="price-item">
        <span class="price-item-tag">Discount on MRP</span>
        <span class="price-item-value priceDetail-base-discount"
          >-₹${discountOnMRP}</span
        >
      </div>
      <div class="price-item">
        <span class="price-item-tag">Convenience Fee</span>
        <span class="price-item-value">₹${CONVENIENCE_FEE}</span>
      </div>
      <hr />
      <div class="price-footer">
        <span class="price-item-tag">Total Amount</span>
        <span class="price-item-value">₹${totalAmount}</span>
      </div>
  </div>
  <button class="btn-place-order">
    <div class="css-xjhrni">PLACE ORDER</div>
  </button>
  `;
}

function loadBagItemObjects() {
  bagItemObjects = bagItems.map((itemID) => {
    for (let item of itemArr) {
      if (itemID == item.id) {
        return item;
      }
    }
  });
}
function removeItem(itemId) {
  bagItems = bagItems.filter((bagItemId) => bagItemId != itemId);
  localStorage.setItem("bagItems", JSON.stringify(bagItems));
  displayBagIcon();
  loadBagItemObjects();
  displayBagItems();
  displayBagSummery();
}
function displayBagItems() {
  let bagItemEle = document.querySelector(".bag-items-container");
  let innerHtml = "";
  bagItemObjects.forEach((element) => {
    innerHtml += generateItemHTML(element);
  });
  bagItemEle.innerHTML = innerHtml;
}

function generateItemHTML(item) {
  return `<div class="bag-item-container">
            <div class="item-left-part">
              <img class="bag-item-img" src="../${item.image}" />
            </div>
            <div class="item-right-part">
              <div class="company-name">${item.company}</div>
              <div class="item-name">
                ${item.item_name}
              </div>
              <div class="price-container">
                <span class="current-price">Rs ${item.current_price}</span>
                <span class="original-price">Rs ${item.original_price}</span>
                <span class="discount">(${item.discount_percentage}% OFF)</span>
              </div>
              <div class="return-period">
                <span class="return-period-days">${item.return_period} days</span> return available
              </div>
              <div class="delivery-details">
                Delivery by
                <span class="delivery-details-days">${item.delivery_date}</span>
              </div>
            </div>

            <div class="remove-from-cart" onclick="removeItem(${item.id});">X</div>
          </div>`;
}
