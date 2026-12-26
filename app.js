const grid = document.getElementById("product-grid");
const search = document.getElementById("search");

let activeCategory = "همه";

const products = Array.isArray(window.PRODUCTS)
  ? window.PRODUCTS
  : [];

const WHATSAPP_NUMBER = "989188814225";

document.getElementById("year").textContent =
  new Date().getFullYear();

function render() {
  const q = search.value.trim().toLocaleLowerCase("fa");

  const filtered = products.filter(p =>
    (activeCategory === "همه" ||
      p.category === activeCategory) &&
    (
      String(p.title).toLocaleLowerCase("fa").includes(q) ||
      String(p.description).toLocaleLowerCase("fa").includes(q)
    )
  );

  if (!filtered.length) {
    grid.innerHTML = '<p class="empty">محصولی پیدا نشد.</p>';
    return;
  }

  grid.innerHTML = filtered.map(p => {
    const safeTitle = escapeHtml(p.title);
    const safeCategory = escapeHtml(p.category);
    const safeDesc = escapeHtml(p.description);

    const image = p.image
      ? `<img src="${escapeAttr(p.image)}" alt="${safeTitle}" loading="lazy">`
      : "⌂";

    const message = encodeURIComponent(
      `سلام، درباره محصول ${p.title} از سایت خانه‌چی سوال دارم. لطفاً راهنمایی کنید.`
    );

    const whatsappLink =
      `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;

    return `
      <article class="product-card">
        <div class="product-image">${image}</div>

        <div class="product-info">
          <span class="category">${safeCategory}</span>

          <h3>${safeTitle}</h3>

          <p>${safeDesc}</p>

          <div class="product-actions">
            <a
              href="${whatsappLink}"
              target="_blank"
              rel="noopener"
              class="whatsapp-button">
              خرید و سفارش در واتساپ
            </a>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function escapeHtml(v) {
  return String(v ?? "").replace(/[&<>"']/g, c =>
    ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[c])
  );
}

function escapeAttr(v) {
  return escapeHtml(v);
}

search.addEventListener("input", render);

document.querySelectorAll(".chip").forEach(btn =>
  btn.addEventListener("click", () => {
    activeCategory = btn.dataset.category;

    document.querySelectorAll(".chip").forEach(b =>
      b.classList.toggle("active", b === btn)
    );

    render();
  })
);

render();
