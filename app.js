
const grid = document.getElementById("product-grid");
const search = document.getElementById("search");

let activeCategory = "همه";

const products = Array.isArray(window.PRODUCTS)
  ? window.PRODUCTS
  : [];

const WHATSAPP_NUMBER = "989188814225";

const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[char]));
}

function safeImageUrl(value) {
  try {
    const url = new URL(String(value || ""), window.location.href);
    return ["http:", "https:"].includes(url.protocol)
      ? url.href
      : "";
  } catch {
    return "";
  }
}

function render() {
  if (!grid || !search) return;

  const query = search.value.trim().toLocaleLowerCase("fa");

  const filtered = products.filter(product => {
    const title = String(product.title || "").toLocaleLowerCase("fa");
    const description = String(product.description || "").toLocaleLowerCase("fa");
    const category = String(product.category || "");

    const matchesCategory =
      activeCategory === "همه" || category === activeCategory;

    const matchesSearch =
      title.includes(query) ||
      description.includes(query) ||
      category.toLocaleLowerCase("fa").includes(query);

    return matchesCategory && matchesSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="empty">
        <span>🔎</span>
        <h3>محصولی پیدا نشد</h3>
        <p>عبارت دیگری جست‌وجو کنید یا دسته‌بندی را تغییر دهید.</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map(product => {
    const title = escapeHtml(product.title || "محصول بدون نام");
    const category = escapeHtml(product.category || "لوازم خانگی");
    const description = escapeHtml(
      product.description || "برای دریافت اطلاعات بیشتر با ما در ارتباط باشید."
    );

    const imageUrl = safeImageUrl(product.image);

    const image = imageUrl
      ? `
        <img
          src="${escapeHtml(imageUrl)}"
          alt="${title}"
          loading="lazy"
          decoding="async"
        >
      `
      : `
        <div class="product-placeholder">
          <span>🏠</span>
          <small>تصویر محصول به‌زودی</small>
        </div>
      `;

    const message = encodeURIComponent(
      `سلام، درباره محصول ${product.title || "موردنظر"} از سایت خانه‌چی سوال دارم. لطفاً راهنمایی کنید.`
    );

    const whatsappLink =
      `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;

    return `
      <article class="product-card">
        <div class="product-image">
          ${image}
        </div>

        <div class="product-info">
          <span class="category">${category}</span>

          <h3>${title}</h3>

          <p>${description}</p>

          <div class="product-actions">
            <a
              href="${whatsappLink}"
              target="_blank"
              rel="noopener noreferrer"
              class="whatsapp-button"
              aria-label="سفارش ${title} در واتساپ">
              <span>خرید و سفارش در واتساپ</span>
              <span aria-hidden="true">←</span>
            </a>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

if (search) {
  search.addEventListener("input", render);
}

document.querySelectorAll(".chip").forEach(button => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.category || "همه";

    document.querySelectorAll(".chip").forEach(chip => {
      chip.classList.toggle("active", chip === button);
    });

    render();
  });
});

render();
