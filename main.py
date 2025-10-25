from flask import Flask, render_template, redirect, url_for

main = Flask(__name__)

@main.route('/')
def login():
    return render_template('login.html')

@main.route('/index')
def index():
    return render_template('index.html')

@main.route('/products')
def products():
    return render_template('products.html')

@main.route('/about')
def about():
    return render_template('about.html')

@main.route('/contact')
def contact():
    return render_template('contact.html')

@main.route('/order')
def order():
    return render_template('order.html')

@main.route('/checkout')
def checkout():
    return render_template('checkout.html')

@main.route('/cart')
def cart():
    return render_template('cart.html')

@main.route('/admin')
def admin():
    return render_template('admin.html')

@main.route('/register')
def register():
    return render_template('register.html')



@main.route('/login.html')
def login_html():
    return redirect(url_for('login'))

@main.route('/index.html')
def index_html():
    return redirect(url_for('index'))

@main.route('/products.html')
def products_html():
    return redirect(url_for('products'))

@main.route('/about.html')
def about_html():
    return redirect(url_for('about'))

@main.route('/contact.html')
def contact_html():
    return redirect(url_for('contact'))

@main.route('/order.html')
def order_html():
    return redirect(url_for('order'))

@main.route('/checkout.html')
def checkout_html():
    return redirect(url_for('checkout'))

@main.route('/cart.html')
def cart_html():
    return redirect(url_for('cart'))

@main.route('/admin.html')
def admin_html():
    return redirect(url_for('admin'))

@main.route('/register.html')
def register_html():
    return redirect(url_for('register'))

if __name__ == '__main__':
    main.run(debug=True)