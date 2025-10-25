    document.addEventListener("DOMContentLoaded", function() {
      const orderTableBody = document.getElementById("orderTableBody");
      const orders = JSON.parse(localStorage.getItem("orders")) || [];

      if (orders.length === 0) {
        orderTableBody.innerHTML = `<tr><td colspan="7">No online orders found.</td></tr>`;
      } else {
        orders.forEach(order => {
          const row = document.createElement("tr");
          row.innerHTML = `
            <td>#${order.id}</td>
            <td>${order.customer}</td>
            <td>${order.product}</td>
            <td>${order.quantity}</td>
            <td>₱${order.total.toFixed(2)}</td>
            <td><span class="status ${order.status.toLowerCase()}">${order.status}</span></td>
            <td>
              <a href="#" class="btn-action view-btn">View</a>
              <a href="#" class="btn-action update-btn">Next Status</a>
            </td>
          `;
          orderTableBody.appendChild(row);
        });
      }

      const modal = document.getElementById('orderModal');
      const closeModal = document.getElementById('closeModal');

      document.addEventListener('click', function(e) {
        if (e.target.classList.contains('view-btn')) {
          e.preventDefault();
          const row = e.target.closest('tr');
          const id = row.children[0].textContent.replace('#', '');
          const order = orders.find(o => o.id == id);

          document.getElementById('modalCustomer').textContent = order.customer;
          document.getElementById('modalProduct').textContent = order.product;
          document.getElementById('modalQuantity').textContent = order.quantity;
          document.getElementById('modalTotal').textContent = `₱${order.total.toFixed(2)}`;
          document.getElementById('modalPayment').textContent = order.payment;
          document.getElementById('modalDelivery').textContent = order.deliveryDate;
          document.getElementById('modalStatus').textContent = order.status;

          modal.style.display = 'flex';
        }

        if (e.target.classList.contains('update-btn')) {
          e.preventDefault();
          const row = e.target.closest('tr');
          const id = row.children[0].textContent.replace('#', '');
          const order = orders.find(o => o.id == id);
          const statusCell = row.querySelector('.status');

          // Cycle statuses: Pending → Out for Delivery → Completed → Pending
          if (order.status === "Pending") {
            order.status = "Out for Delivery";
          } else if (order.status === "Out for Delivery") {
            order.status = "Completed";
          } else {
            order.status = "Pending";
          }

          // Update UI
          statusCell.textContent = order.status;
          statusCell.className = "status " +
            (order.status === "Out for Delivery" ? "out" : order.status.toLowerCase());

          // Save to localStorage
          localStorage.setItem("orders", JSON.stringify(orders));
        }
      });

      closeModal.addEventListener('click', () => modal.style.display = 'none');
      window.addEventListener('click', e => { if (e.target == modal) modal.style.display = 'none'; });
    });