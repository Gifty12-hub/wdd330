const template = document.getElementById("product-card");
const productList = document.getElementById("product-list");

products.forEach((product) => {
    const clone = template.content.cloneNode(true);
    const [title, desc, price, img] = clone.querySelectorAll("h2, p, p, img");

    title.textContent = product.name;
    desc.textContent = product.description;
    price.textContent = product.price;
    img.src = product.image;
    img.alt = product.name;

    productList.appendChild(clone);
});