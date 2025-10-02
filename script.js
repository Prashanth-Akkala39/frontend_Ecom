function filterProducts(category) {
  const products = document.querySelectorAll(".product");
  const buttons = document.querySelectorAll(".nav-links button");

  buttons.forEach(btn => btn.classList.remove("active"));
  event.target.classList.add("active");

  products.forEach(product => {
    if (category === "all" || product.dataset.category === category) {
      product.style.display = "block";
    } else {
      product.style.display = "none";
    }
  });
}

function searchProducts() {
  const input = document.getElementById("searchBox").value.toLowerCase();
  const products = document.querySelectorAll(".product");

  products.forEach(product => {
    const title = product.querySelector("h3").innerText.toLowerCase();
    if (title.includes(input)) {
      product.style.display = "block";
    } else {
      product.style.display = "none";
    }
  });
}

function openModal(product) {
  const img = product.querySelector("img").src;
  const title = product.querySelector("h3").innerText;
  const price = product.querySelector(".price").innerText;

  document.getElementById("modalImage").src = img;
  document.getElementById("modalTitle").innerText = title;
  document.getElementById("modalPrice").innerText = price;

  document.getElementById("productModal").style.display = "flex";
}

function closeModal() {
  document.getElementById("productModal").style.display = "none";
}

window.onclick = function(event) {
  if (event.target === document.getElementById("productModal")) {
    closeModal();
  }
};
