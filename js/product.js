const productDetails = document.getElementById("product-details");

const params = new URLSearchParams(window.location.search);
const productId = Number(params.get("id"));

const product = products.find((item) => item.id === productId);

if (product) {
  productDetails.innerHTML = `
        <div class="product-details-image">
            <img src="${product.image}" alt="${product.name}">
        </div>

        <div class="product-info">
            <p class="product-category">${product.category}</p>
            <h1>${product.name}</h1>

            <p class="product-price">
                ${product.price ? `₦${product.price.toLocaleString()}` : "Price coming soon"}
            </p>

            <p class="product-description">${product.description}</p>

            <div class="product-option">
                <h3>Select Size</h3>
                <select id="product-size">
                    <option value="">Choose a size</option>
                    ${product.sizes.map((size) => `<option value="${size}">${size}</option>`).join("")}
                </select>
            </div>

            <div class="product-option">
                <h3>Select Colour</h3>
                <select id="product-color">
                    <option value="">Choose a colour</option>
                    ${product.colors.map((color) => `<option value="${color}">${color}</option>`).join("")}
                </select>
            </div>

            <div class="product-option">
                <h3>Availability</h3>
                <p>${product.availability.replace("-", " ").replace(/\b\w/g, (letter) => letter.toUpperCase())}</p>
            </div>

            <button class="whatsapp-order" id="whatsapp-order">
                Order via WhatsApp
            </button>

            <a href="../shop" class="back-to-shop">Back to Shop</a>
        </div>
    `;

  document.getElementById("whatsapp-order").addEventListener("click", () => {
    const size = document.getElementById("product-size").value;
    const color = document.getElementById("product-color").value;

    if (!size || !color) {
      alert("Please select a size and colour.");
      return;
    }

    const productLink = window.location.href;

    const message = `
    Hello Altered Youth!

    I'd like to place an order.

    PRODUCT DETAILS
    Product: ${product.name}
    Price: ${product.price ? `₦${product.price.toLocaleString()}` : "Not specified"}
    View product: ${productLink}

    ORDER PREFERENCES
    Size: ${size}
    Colour: ${color}

Please confirm availability and delivery details.

Thank you!`;

    const whatsappURL = `https://wa.me/2347088667043?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");
  });
} else {
  productDetails.innerHTML = "<p>Product not found.</p>";
}
