const products = [
  {
    id: 1,
    title: "Wireless Noise-Cancelling Headphones",
    description:
      "Premium over-ear headphones with active noise cancellation, 30-hour battery life, and ultra-soft ear cushions for all-day comfort.",
    price: 299.99,
    thumbnail:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop",
  },
  {
    id: 2,
    title: "Mechanical Keyboard",
    description:
      "Compact tenkeyless mechanical keyboard with Cherry MX switches, RGB backlighting, and a durable aluminum frame.",
    price: 129.99,
    thumbnail:
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=300&h=300&fit=crop",
  },
  {
    id: 3,
    title: "Smartwatch Pro",
    description:
      "Feature-packed smartwatch with heart rate monitoring, GPS, sleep tracking, and a stunning always-on AMOLED display.",
    price: 249.99,
    thumbnail:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=300&fit=crop",
  },
  {
    id: 4,
    title: "Portable Bluetooth Speaker",
    description:
      "Waterproof wireless speaker with 360° surround sound, 20-hour playtime, and a rugged design built for outdoor adventures.",
    price: 89.99,
    thumbnail:
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=300&h=300&fit=crop",
  },
  {
    id: 5,
    title: "4K Webcam",
    description:
      "Ultra-HD webcam with autofocus, built-in stereo microphone, and low-light correction — perfect for streaming and video calls.",
    price: 149.99,
    thumbnail:
      "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=300&h=300&fit=crop",
  },
  {
    id: 6,
    title: "Ergonomic Office Chair",
    description:
      "Fully adjustable ergonomic chair with lumbar support, breathable mesh back, and customizable armrests for long work sessions.",
    price: 399.99,
    thumbnail:
      "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=300&h=300&fit=crop",
  },
];

function renderProduct(product) {
  const article = document.createElement("article");

  article.classList.add("product-card");

  const thumbnail = document.createElement("img");
  thumbnail.src = product.thumbnail;

  const title = document.createElement("h2");
  title.textContent = product.title;

  const description = document.createElement("p");
  description.textContent = product.description;

  const price = document.createElement("span");
  price.textContent = `${product.price} kr`;

  article.append(thumbnail, title, description, price);

  document.body.append(article);

  article.innerHTML = "<div><h2>Hej</h2></div>";
}

/*

<article class="product-card">
    <img src="" />
    <h2></h2>
    <p></p>
    <span></span>
</article>

*/

for (const product of products) {
  renderProduct(product);
}
