document.addEventListener("DOMContentLoaded", function() {
  // When user clicks "Add to Order"
  const addButtons = document.querySelectorAll(".btn-action[href='order.html']");

  addButtons.forEach(button => {
    button.addEventListener("click", function(e) {
      e.preventDefault();

      const card = e.target.closest(".product-card");
      const name = card.querySelector("h3").textContent;
      const price = parseFloat(card.querySelector(".price").textContent.replace("₱", ""));
      const quantity = parseInt(card.querySelector("input").value);
      const total = price * quantity;

      // Create order object
      const newOrder = {
        id: Date.now(),
        customer: "Guest",  // If not logged in yet
        product: name,
        quantity: quantity,
        total: total,
        status: "Pending"
      };

      // Retrieve or create order list
      let orders = JSON.parse(localStorage.getItem("orders")) || [];
      orders.push(newOrder);
      localStorage.setItem("orders", JSON.stringify(orders));

      // Feedback message
      e.target.textContent = "Added!";
      e.target.style.backgroundColor = "#FF7F50";
      e.target.style.color = "#fff";
      setTimeout(() => {
        e.target.textContent = "Add to Order";
        e.target.style.backgroundColor = "";
        e.target.style.color = "";
      }, 1500);
    });
  });
});

document.addEventListener("DOMContentLoaded", function() {
  const products = Array.from(document.querySelectorAll(".product-card"));
  const grid = document.querySelector(".product-grid");

  // 1️⃣ Move best sellers to the top
  const bestSellers = products.filter(p => p.classList.contains("best-seller"));
  bestSellers.forEach(p => grid.prepend(p)); // places them first

  // 2️⃣ Function to filter by category
  window.filterProducts = function(category) {
    const allProducts = document.querySelectorAll(".product-card");

    allProducts.forEach(product => {
      if (category === 'all') {
        product.style.display = "block";
      } else if (product.classList.contains(category)) {
        product.style.display = "block";
      } else {
        product.style.display = "none";
      }
    });

    // highlight active button
    document.querySelectorAll('.category-buttons .btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
  };

  // 3️⃣ Default view = Best Seller
  filterProducts("best-seller");
  const defaultBtn = document.querySelector('.category-buttons .btn[onclick*="best-seller"]');
  if (defaultBtn) defaultBtn.classList.add('active');
});
