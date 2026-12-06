const productGrid = document.getElementById("product-grid");

function displayProducts(items) {
  productGrid.innerHTML = items
    .map(
      (product) => `
        <article class="featured-card" data-id="${product.id}">
            <a href="../product/?id=${product.id}" class="product-link">
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}" loading="lazy">
                </div>

                <h3>${product.name}</h3>
                <p>${product.price ? `₦${product.price.toLocaleString()}` : "Price coming soon"}</p>
            </a>
        </article>
    `,
    )
    .join("");
}

displayProducts(products);

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const category = button.dataset.filter;

    filterButtons.forEach((btn) => {
      btn.classList.remove("active");
    });

    button.classList.add("active");

    const filteredProducts =
      category === "all"
        ? products
        : products.filter((product) => product.category === category);

    displayProducts(filteredProducts);
  });
});
