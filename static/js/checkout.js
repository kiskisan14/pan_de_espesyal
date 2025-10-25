  const form = document.getElementById('orderForm');
  const confirmation = document.getElementById('order-confirmation');

  form.addEventListener('submit', function(e) {
    e.preventDefault();

    // Get form values
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const address = document.getElementById('address').value.trim();
    const city = document.getElementById('city').value.trim();
    const postal = document.getElementById('postal').value.trim();
    const deliveryDate = document.getElementById('delivery-date').value;
    const payment = document.getElementById('payment').value;
    const notes = document.getElementById('notes').value.trim();

    // Example product info (you can later replace this with real cart items)
    const product = "Assorted Bread Box";
    const quantity = 2;
    const total = 450.00;

    // Create order object
    const newOrder = {
      id: Date.now(),
      customer: name,
      email: email,
      phone: phone,
      address: `${address}, ${city}, ${postal}`,
      deliveryDate: deliveryDate,
      payment: payment,
      notes: notes,
      product: product,
      quantity: quantity,
      total: total,
      status: "Pending"
    };

    // Get existing orders or create a new list
    let orders = JSON.parse(localStorage.getItem("orders")) || [];
    orders.push(newOrder);
    localStorage.setItem("orders", JSON.stringify(orders));

    // Show confirmation message
    confirmation.style.display = "block";
    confirmation.textContent = "✅ Your order has been successfully placed!";
    form.reset();

    // Scroll to top and wait before redirecting
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Redirect to homepage or another page
    setTimeout(() => {
      window.location.href = "index.html";
    }, 2500);
  });
