    document.addEventListener("DOMContentLoaded", function() {
      const container = document.getElementById("orderContainer");
      let orders = JSON.parse(localStorage.getItem("orders")) || [];

      function renderOrders() {
        if (orders.length === 0) {
          container.innerHTML = '<div class="no-orders">You have no active orders yet.</div>';
          return;
        }

        container.innerHTML = orders.map(order => `
          <div class="order-item">
            <div>
              <div><strong>${order.product}</strong></div>
              <div>Quantity: ${order.quantity}</div>
              <div>Total: ₱${order.total.toFixed(2)}</div>
            </div>
            <div>
              <div class="order-status ${order.status.toLowerCase().replace(/\s+/g, '-')}">
                ${order.status}
              </div>
              ${order.status === "Pending" ? `<button class="cancel-btn" data-id="${order.id}">Cancel</button>` : ""}
            </div>
          </div>
        `).join('');
      }

      renderOrders();

      // Cancel button handler
      container.addEventListener("click", function(e) {
        if (e.target.classList.contains("cancel-btn")) {
          const id = e.target.getAttribute("data-id");
          if (confirm("Are you sure you want to cancel this order?")) {
            orders = orders.filter(order => order.id != id);
            localStorage.setItem("orders", JSON.stringify(orders));
            renderOrders();
            alert("Your order has been canceled successfully.");
          }
        }
      });
    });