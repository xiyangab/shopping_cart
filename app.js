const catalog = [
  //shoes
  { category: "shoes", name: "Nike Sports Shoes", price: 115, count: 0, stock: 99, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqde9iOITqyOsVrworl2l1rVeZboYGjuPObrzN0lPU-g&s=10" },
  { category: "shoes", name: "Adidas Sports Shoes", price: 100, count: 0, stock: 99, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMwA6NrjOx-iqut7zvxqL7pPfhL-d_xjgnL5u4QW0wHA&s=10" },
  { category: "shoes", name: "Crocs", price: 50, count: 0, stock: 99, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgieGWMDLV9GEvgw-YnCxMH9975SBKx10cW9iUnmycbg&s" },
  { category: "shoes", name: "Skechers", price: 80, count: 0, stock: 99, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZQOQmLuHX8wXAfxdGntRl6_G3KWq-na2I9xerLDmbvQ&s=10" },
  //hoodie
  { category: "hoodies", name: "Supreme Hoodie", price: 160, count: 0, stock: 99, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQliTFDbryvZkRf9Jh0uCXTLpTN8X6MlbRQqFg9SpEHoA&s=10" },
  { category: "hoodies", name: "Essentials Hoodie", price: 160, count: 0, stock: 99, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRg7CQ8lLUkiY95Jt5LuZ9MOQSTfGNPARfKX-xcoA6b0g&s=10" },
  { category: "hoodies", name: "Balenciaga Hoodie", price: 1600, count: 0, stock: 99, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrQGbNzEa9x7VIVTN7zGme0IGR1N8T7qdgumOHd4Impg&s=10" },
  { category: "hoodies", name: "Champion Hoodie", price: 35, count: 0, stock: 99, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzPGXt2HxqMed2hE1QaPFNbwrwTLJEe-XCYxeUAE4Uag&s=10" },
  //pants
  { category: "pants", name: "Levi's Pants", price: 30, count: 0, stock: 99, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQoOD8T4HUEsIkSDVOmKsTr5_BpFf3370erDS5gy3aUQ&s" },
  { category: "pants", name: "Lululemon Pants", price: 130, count: 0, stock: 99, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTb-6hIss10iX710VRxgJil7_hzNQRzth92uRRGThTELA&s=10" },
  { category: "pants", name: "Banana Republic Pants", price: 120, count: 0, stock: 99, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCzRKuapvMpJJ8FHHVENmEEbyEV4xdxLTGZo9jEoWzuw&s=10" },
  { category: "pants", name: "J.Crew Pants", price: 100, count: 0, stock: 99, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIniNCUmTAWE5ckiJWYOTcW_c5ei3Ix63UTcXyxdQv1A&s=10" },
  //graphic tees
  { category: "graphic-tees", name: "Uniqlo Graphic Tee", price: 30, count: 0, stock: 99, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAfWCqwFF0U7uCKus9zvORcP5JYKHfKPuw8L9GoQLnxw&s=10" },
  { category: "graphic-tees", name: "Hot Topic Graphic Tee", price: 25, count: 0, stock: 99, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTIAydtZh1bV3Rl_m7gjijiwyohWKrAQWag82NJal9oGw&s=10" },
  { category: "graphic-tees", name: "Represent Graphic Tee", price: 120, count: 0, stock: 99, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQaYZzBwBnAEz_rPn6pCJVPVu59qmFnaeDydwKkQo1ow&s=10" },
  { category: "graphic-tees", name: "Tillys Graphic Tee", price: 25, count: 0, stock: 99, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQakspTxRPEnWPtlJKmqxil-0ObYYAF9RIYtznlKOARlQ&s=10" },
  //socks
  { category: "socks", name: "Uniqlo Socks", price: 5, count: 0, stock: 99, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSihwYT7wRZr3pSXCr4_f2UZt0-xEnlLJYnmvzj0lQnAw&s=10" },
  { category: "socks", name: "Dickies Socks", price: 15, count: 0, stock: 9, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgV6zXACsWwPypgh8gsmbUNpjI7PJsTTm-hSHwi94inQ&s=10" },
  { category: "socks", name: "Nike Socks", price: 20, count: 0, stock: 99, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWDm-4wdqnTpI8ASdfsdHSQ1XYGZ9JHGlmS3ucJl4xgw&s=10" },
  { category: "socks", name: "Bombas Socks", price: 15, count: 0, stock: 99, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxRfE6MWWl5RfxHgq7p1YkWC64gDdFDIBTLUg9y7Azfw&s" },
];

let cart = {};
let total = 0;
let applied = false;

function inject(items) {
  const container = document.querySelector(".container");
  container.innerHTML = "";

  items.forEach((item) => {
    container.insertAdjacentHTML(
      "beforeend",
      `
        <div class="card">
          <h2 class="name">${item.name}</h2>
          <p class="category">Category: ${item.category}</p>
          <p class="price">Price: $${item.price}</p>
          <p class="stock">${item.stock > 0 ? `Stock: ${item.stock}` : "no more"}</p>
          <img class="image" src="${item.image}" alt="">
          <button class="btn" ${item.stock <= 0 ? "disabled" : ""}>Add to Cart</button>
        </div>
      `,
    );
  });
  buttonfunctions();
}

inject(catalog);

function buttonfunctions() {
  const btn = document.querySelectorAll(".card .btn");

  btn.forEach((btn) =>
    btn.addEventListener("click", function (event) {
      const parentDiv = event.target.closest("div");
      const heading = parentDiv.querySelector("h2");
      const name = heading.textContent;
      const target = catalog.find((item) => item.name === name);
      if (target.stock <= 0) {
        return;
      }

      target.stock -= 1;

      const card = event.target.closest(".card");
      const cardstock = card.querySelector(".stock");
      const addbutton = card.querySelector(".btn");

      if (target.stock > 0) {
        cardstock.textContent = `Stock: ${target.stock}`;
      } else {
        cardstock.textContent = `no more`;
        addbutton.disabled = true;
      }

      target.count++;

      console.log(parentDiv);
      console.log(name);
      console.log({ name: name, quantity: target.count });

      //target.stock -= 1;
      //event.target.closest(".card .stock").textContent === target.stock;

      const cart = document.querySelector(".cart-container");
      total += target.price;
      console.log(total);
      carttotal.textContent = `Total: $${total}`;
      updatetotals();

      const existingItem = [...cart.querySelectorAll(".information")].find((row) => row.dataset.name === target.name);
      let t = target.price * target.count;
      if (existingItem) {
        existingItem.querySelector(".quantity").textContent = `${target.name} X ${target.count}`;
        existingItem.querySelector(".total").textContent = `Total: $${t}`;
      } else {
        cart.insertAdjacentHTML(
          "beforeend",
          `
          <div class="information" data-name="${target.name}">
            <p class="quantity">${target.name} X ${target.count}</p>
            <p class="price">Individual Price: $${target.price}</p>
            <p class="total">Total: $${t}</p>
            <button class="remove">Remove</button>
          </div>
          `,
        );
      }
    }),
  );
}

function attachFilterListeners() {
  const buttons = document.querySelectorAll(".filter .button");
  buttons.forEach((button) =>
    button.addEventListener("click", function (event) {
      const category = event.currentTarget.dataset.category;
      const filteredItems = catalog.filter((item) => item.category === category);
      inject(filteredItems);
    }),
  );

  const all = document.querySelectorAll(".filter .all");
  all.forEach((all) =>
    all.addEventListener("click", function () {
      inject(catalog);
    }),
  );
}

attachFilterListeners();

let discountCode = ["XIYANGISHANDSOME", "ILOVEXIYANG", "SEXYHUANG"];

document.querySelector("form").addEventListener("submit", function (event) {
  event.preventDefault();
  //console.log("submitted form");
  let x = document.querySelector("#coupon");
  //console.log(x.value);
  if (discountCode.includes(x.value)) {
    applied = true;
    x.value = "";
  } else if (!discountCode.includes(x.value)) {
    x.value = "invalid code";
  } else {
    x.value = "";
  }
  updatetotals();
});

let carttotal = document.querySelector(".totalcart");

let discounted = document.querySelector(".discountedtotal");

function updatetotals() {
  let discountapplied = total * 0.9;
  carttotal.textContent = `Total: $${total}`;

  if (applied) {
    discounted.textContent = `Discounted Total: $${discountapplied}`;
  } else {
    discounted.textContent = `Discount Not Applied`;
  }
}

updatetotals();

const cartContainer = document.querySelector(".cart-container");

cartContainer.addEventListener("click", (event) => {
  const removeButton = event.target.closest(".remove");
  if (!removeButton) {
    return;
  }

  const row = removeButton.closest(".information");
  const item = catalog.find((product) => product.name === row.dataset.name);
  if (!item || item.count <= 0) {
    return;
  }

  item.count -= 1;
  item.stock += 1;
  total -= item.price;

  if (item.count === 0) {
    row.remove();
  } else {
    row.querySelector(".quantity").textContent = `${item.name} X ${item.count}`;
    row.querySelector(".total").textContent = `Total: $${item.price * item.count}`;
  }

  const card = [...document.querySelectorAll(".card")].find((productCard) => productCard.querySelector(".name").textContent === item.name);
  if (card) {
    card.querySelector(".stock").textContent = `Stock: ${item.stock}`;
    card.querySelector(".btn").disabled = false;
  }

  updatetotals();
});
