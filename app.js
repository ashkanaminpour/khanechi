const grid = document.getElementById("product-grid");
const search = document.getElementById("search");
let activeCategory = "همه";
const products = Array.isArray(window.PRODUCTS) ? window.PRODUCTS : [];
document.getElementById("year").textContent = new Date().getFullYear();

function render() {
  const q = search.value.trim().toLocaleLowerCase("fa");
  const filtered = products.filter(p =>
    (activeCategory === "همه" || p.category === activeCategory) &&
    (String(p.title).toLocaleLowerCase("fa").includes(q) ||
     String(p.description).toLocaleLowerCase("fa").includes(q))
  );
  if (!filtered.length) {
    grid.innerHTML = '<p class="empty">محصولی پیدا نشد.</p>';
    return;
  }
  grid.innerHTML = filtered.map(p => {
    const safeTitle = escapeHtml(p.title);
    const safeCategory = escapeHtml(p.category);
    const safeDesc = escapeHtml(p.description);
    const image = p.image ? `<img src="${escapeAttr(p.image)}" alt="${safeTitle}" loading="lazy">` : "⌂";
    const link = p.url && /^https?:\/\//i.test(p.url)
      ? `<a href="${escapeAttr(p.url)}" target="_blank" rel="nofollow sponsored noopener">مشاهده در فروشنده</a>`
      : `<span>لینک فروشنده هنوز ثبت نشده</span>`;
    return `<article class="product-card">
      <div class="product-image">${image}</div>
      <div class="product-info">
        <span class="category">${safeCategory}</span>
        <h3>${safeTitle}</h3>
        <p>${safeDesc}</p>
        <div class="product-actions">${link}</div>
      </div>
    </article>`;
  }).join("");
}
function escapeHtml(v) {
  return String(v ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
function escapeAttr(v) { return escapeHtml(v); }
search.addEventListener("input", render);
document.querySelectorAll(".chip").forEach(btn => btn.addEventListener("click", () => {
  activeCategory = btn.dataset.category;
  document.querySelectorAll(".chip").forEach(b => b.classList.toggle("active", b === btn));
  render();
}));
render();