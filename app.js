const products = [
  {id:1,name:"Premium Cotton T-Shirt",shop:"Urban Rival",price:650,old:820,cat:"T-Shirts",emoji:"👕"},
  {id:2,name:"Denim Jeans (Blue)",shop:"NextGen Fashion",price:1250,old:1660,cat:"Jeans",emoji:"👖"},
  {id:3,name:"Hoodie Sweatshirt",shop:"Trend Setter",price:1150,old:1450,cat:"Hoodies",emoji:"🧥"},
  {id:4,name:"Casual Check Shirt",shop:"Denim House",price:750,old:980,cat:"Shirts",emoji:"👔"},
  {id:5,name:"Cargo Pants",shop:"Comfort Wear",price:1050,old:1290,cat:"Pants",emoji:"👖"},
  {id:6,name:"Oversize Basic Tee",shop:"Urban Rival",price:499,old:650,cat:"T-Shirts",emoji:"👕"},
  {id:7,name:"Ladies Casual Top",shop:"NextGen Fashion",price:699,old:899,cat:"Women",emoji:"👚"},
  {id:8,name:"Kids Fashion Set",shop:"Little Trend",price:899,old:1100,cat:"Kids",emoji:"🧒"}
];

let cart = JSON.parse(localStorage.getItem("amarCart") || "[]");

function money(n) {
  return "৳" + Number(n).toLocaleString("en-BD");
}

function save() {
  localStorage.setItem("amarCart", JSON.stringify(cart));
  const el = document.getElementById("cartCount");
  if (el) el.textContent = cart.reduce((a,x) => a + x.qty, 0);
}

function cards(list) {
  if (!list.length) return "<div class='panel'><h2>No products found</h2></div>";

  return `<div class="products">
    ${list.map(p => `
      <div class="card">
        <div class="pic">${p.emoji}</div>
        <div class="info">
          <small>${p.shop}</small>
          <h3>${p.name}</h3>
          <span class="badge">In Stock</span>
          <p>
            <span class="price">${money(p.price)}</span>
            <span class="old">${money(p.old)}</span>
          </p>
          <button class="primary" onclick="add(${p.id})">Add to Cart</button>
          <button class="secondary" onclick="detail(${p.id})">View</button>
        </div>
      </div>
    `).join("")}
  </div>`;
}

function home() {
  document.getElementById("app").innerHTML = `
    <div class="wrap">

      <section class="hero">
        <div>
          <small>NEW COLLECTION</small>
          <h1>STYLE THAT<br>DEFINES YOU</h1>
          <p>Premium garments from trusted sellers across Bangladesh.</p>
          <button class="primary"
            onclick="document.getElementById('featured').scrollIntoView()">
            Shop Now
          </button>
          <button class="secondary">Explore Collection</button>
        </div>
      </section>

      <section class="section">
        <div class="cats">
          ${["Men","Women","T-Shirts","Shirts","Jeans","Pants","Hoodies","Kids"]
            .map((x,i) => `
              <div class="cat" onclick="filterCat('${x}')">
                <div class="ico">${["👕","👚","👕","👔","👖","👖","🧥","🧒"][i]}</div>
                <b>${x}</b>
                <small> Collection</small>
              </div>
            `).join("")}
        </div>
      </section>

      <section class="section grid3">
        <div class="promo">
          <b>FLASH SALE</b>
          <h2>Daily Deals<br>Up to 60% Off</h2>
          <button class="primary">Shop Now</button>
        </div>

        <div class="promo">
          <b>NEW ARRIVALS</b>
          <h2>Fresh Styles<br>Just For You</h2>
          <button class="secondary">Explore</button>
        </div>

        <div class="promo">
          <b>BEST SELLERS</b>
          <h2>Most Loved<br>Products</h2>
          <button class="primary">Shop Now</button>
        </div>
      </section>

      <section class="section" id="featured">
        <div class="section-head">
          <h2>Featured Products</h2>
          <a>View All →</a>
        </div>

        ${cards(products.slice(0,5))}
      </section>

      <section class="section">
        <div class="section-head">
          <h2>Popular Shops</h2>
          <a>View All →</a>
        </div>

        <div class="grid3">
          ${["Urban Rival","NextGen Fashion","Denim House"].map(x => `
            <div class="panel">
              <h3>${x}</h3>
              <p>⭐ 4.8 • Verified Seller</p>
              <button class="secondary">Visit Shop</button>
            </div>
          `).join("")}
        </div>
      </section>

    </div>`;
}

function detail(id) {
  const p = products.find(x => x.id === id);

  document.getElementById("app").innerHTML = `
    <div class="wrap">
      <div class="checkout">

        <div class="panel">
          <div class="pic" style="height:480px;font-size:180px">
            ${p.emoji}
          </div>
        </div>

        <div class="panel">
          <small>${p.shop}</small>
          <h1>${p.name}</h1>
          <p>⭐ 4.8 (324 reviews)</p>

          <h2>
            ${money(p.price)}
            <span class="old">${money(p.old)}</span>
          </h2>

          <p><span class="badge">In Stock</span></p>

          <h4>Color</h4>
          <button class="secondary">Black</button>
          <button class="secondary">White</button>

          <h4>Size</h4>
          ${["M","L","XL","XXL"].map(s =>
            `<button class="secondary">${s}</button>`
          ).join(" ")}

          <br><br>

          <button class="primary" onclick="add(${p.id})">
            Add to Cart
          </button>

          <button class="secondary" onclick="checkout()">
            Buy Now
          </button>

          <hr>

          <p>
            ✓ 100% Original
            &nbsp; ✓ Easy Returns
            &nbsp; ✓ Cash on Delivery
            &nbsp; ✓ Secure Payment
          </p>
        </div>

      </div>
    </div>`;
}

function add(id) {
  const item = cart.find(x => x.id === id);

  if (item) {
    item.qty++;
  } else {
    cart.push({id:id,qty:1});
  }

  save();
  alert("Added to cart");
}

function cartPage() {
  const items = cart.map(x => ({
    ...products.find(p => p.id === x.id),
    qty:x.qty
  }));

  const sub = items.reduce(
    (a,x) => a + x.price * x.qty,
    0
  );

  document.getElementById("app").innerHTML = `
    <div class="wrap">
      <h1>My Cart (${items.length})</h1>

      ${
        items.length
        ?
        `<div class="checkout">

          <div>
            ${items.map(x => `
              <div class="panel"
                style="margin-bottom:12px;display:flex;gap:18px;align-items:center">

                <div class="pic"
                  style="width:100px;height:100px;font-size:45px">
                  ${x.emoji}
                </div>

                <div style="flex:1">
                  <h3>${x.name}</h3>
                  <p>${x.shop}</p>
                  <b>${money(x.price)}</b>

                  <p>
                    Quantity:
                    <button onclick="change(${x.id},-1)">−</button>
                    ${x.qty}
                    <button onclick="change(${x.id},1)">+</button>

                    <button onclick="removeItem(${x.id})">
                      Remove
                    </button>
                  </p>
                </div>

              </div>
            `).join("")}
          </div>

          <div class="panel">
            <h2>Order Summary</h2>

            <p>
              Subtotal
              <b style="float:right">${money(sub)}</b>
            </p>

            <p>
              Delivery
              <b style="float:right">৳80</b>
            </p>

            <hr>

            <h2>
              Total
              <span style="float:right">${money(sub+80)}</span>
            </h2>

            <button
              class="primary"
              style="width:100%"
              onclick="checkout()">
              Proceed to Checkout
            </button>
          </div>

        </div>`

        :

        `<div class="panel">
          <h2>Your cart is empty</h2>
          <button class="primary" onclick="home()">
            Continue Shopping
          </button>
        </div>`
      }

    </div>`;
}

function change(id,n) {
  const item = cart.find(x => x.id === id);

  if (!item) return;

  item.qty += n;

  if (item.qty <= 0) {
    cart = cart.filter(x => x.id !== id);
  }

  save();
  cartPage();
}

function removeItem(id) {
  cart = cart.filter(x => x.id !== id);
  save();
  cartPage();
}

function checkout() {

  if (!cart.length) {
    alert("Your cart is empty");
    return;
  }

  const sub = cart.reduce(
    (a,x) => a + products.find(p => p.id === x.id).price * x.qty,
    0
  );

  document.getElementById("app").innerHTML = `
    <div class="wrap">

      <h1>Checkout</h1>

      <div class="checkout">

        <div>

          <div class="panel">
            <h2>Delivery Address</h2>

            <input
              style="width:100%;padding:13px;margin:6px 0"
              placeholder="Full Name">

            <input
              style="width:100%;padding:13px;margin:6px 0"
              placeholder="Phone Number">

            <textarea
              style="width:100%;padding:13px;margin:6px 0"
              placeholder="Full delivery address">
            </textarea>

            <select style="width:100%;padding:13px">
              <option>Inside Dhaka</option>
              <option>Outside Dhaka</option>
            </select>
          </div>

          <div class="panel" style="margin-top:15px">

            <h2>Payment Method</h2>

            <label class="pay">
              <input type="radio" name="pay"
                value="bKash" checked>
              bKash
            </label>

            <label class="pay">
              <input type="radio" name="pay"
                value="Nagad">
              Nagad
            </label>

            <label class="pay">
              <input type="radio" name="pay"
                value="Visa Card">
              Visa Card
            </label>

            <label class="pay">
              <input type="radio" name="pay"
                value="Cash on Delivery">
              Cash on Delivery
            </label>

          </div>

        </div>

        <div class="panel">

          <h2>Order Summary</h2>

          <p>
            Subtotal
            <b style="float:right">${money(sub)}</b>
          </p>

          <p>
            Delivery
            <b style="float:right">৳80</b>
          </p>

          <hr>

          <h2>
            Total
            <span style="float:right">${money(sub+80)}</span>
          </h2>

          <button
            class="primary"
            style="width:100%"
            onclick="placeOrder()">
            Confirm Order
          </button>

        </div>

      </div>
    </div>`;
}

function placeOrder() {

  const selected =
    document.querySelector('input[name="pay"]:checked');

  const method = selected
    ? selected.value
    : "Cash on Delivery";

  const orderId =
    "AMAR-" + Math.floor(100000 + Math.random() * 899999);

  cart = [];
  save();

  document.getElementById("app").innerHTML = `
    <div class="wrap">

      <div class="panel"
        style="text-align:center;padding:70px">

        <div style="font-size:70px">✅</div>

        <h1>Order Confirmed!</h1>

        <p>
          Your order has been placed successfully.
        </p>

        <h3>Order ID: ${orderId}</h3>

        <p>Payment: ${method}</p>

        <button class="primary" onclick="home()">
          Continue Shopping
        </button>

      </div>

    </div>`;
}

function filterCat(category) {

  const result = products.filter(
    p => p.cat === category ||
         category === "Men" ||
         category === "Women"
  );

  document.getElementById("app").innerHTML = `
    <div class="wrap">
      <h1>${category} Collection</h1>
      ${cards(result)}
    </div>`;
}

function searchProducts() {

  const input =
    document.getElementById("search");

  const query =
    input.value.toLowerCase().trim();

  const result = products.filter(p =>
    (p.name + " " + p.shop + " " + p.cat)
      .toLowerCase()
      .includes(query)
  );

  document.getElementById("app").innerHTML = `
    <div class="wrap">
      <h1>Search Results</h1>
      ${cards(result)}
    </div>`;
}

function show(page) {

  if (page === "home") home();

  if (page === "cart") cartPage();
}

home();
save();
