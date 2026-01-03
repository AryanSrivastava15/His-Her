// Product data (dummy data for demonstration)
const products = {
    jacket1: {
        name: "Lorem Ipsum Jacket",
        image: "assets/jacket1.png",
        price: "2800 Rs",
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
    },
    jacket2: {
        name: "Lorem Ipsum Jacket",
        image: "assets/jacket2.png",
        price: "2800 Rs",
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
    },
    jacket3: {
        name: "Lorem Ipsum Jacket",
        image: "assets/jacket3.png",
        price: "2800 Rs",
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
    }
};

document.querySelectorAll('.main-navbar ul li a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        document.querySelector(this.hash).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

document.querySelectorAll('.about-btn').forEach(button => {
    button.addEventListener('click', function() {
        const jacketId = this.dataset.jacketId;
        const product = products[jacketId];

        if (product) {
            document.getElementById('modalJacketImage').src = product.image;
            document.getElementById('modalJacketName').textContent = product.name;
            document.getElementById('modalJacketPrice').textContent = product.price;
            document.getElementById('modalJacketDescription').textContent = product.description;
            document.getElementById('productModal').classList.add('show');
        }
    });
});

document.querySelector('.modal-close-btn').addEventListener('click', function() {
    document.getElementById('productModal').classList.remove('show');
});

window.addEventListener('click', function(event) {
    const modal = document.getElementById('productModal');
    const modalContent = document.querySelector('.modal-content');
    if (event.target == modal && !modalContent.contains(event.target)) {
        modal.classList.remove('show');
    }
});

document.getElementById('enquiryForm').addEventListener('submit', function(event) {
    event.preventDefault();

    const fullName = document.getElementById('fullName').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const jacketSelect = document.getElementById('jacketSelect').value;
    const sizeSelect = document.getElementById('sizeSelect').value;
    const message = document.getElementById('message').value;

    if (!fullName || !email || !jacketSelect || !sizeSelect) {
        alert('Please fill in all required fields (Full Name, Email Address, Select Jacket, Size).');
        return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Please enter a valid email address.');
        return;
    }

    // EmailJS setup instructions:
    // 1. Go to https://www.emailjs.com/ and create an account.
    // 2. Add a new service (e.g., Gmail) and copy your Service ID.
    // 3. Create a new email template and copy your Template ID.
    // 4. In your EmailJS dashboard, navigate to Account -> API Keys and copy your Public Key.
    // 5. Replace the placeholder values below with your actual Service ID, Template ID, and Public Key.
    // 6. Also, update your Public Key in the `emailjs.init()` call in `index.html`.
    const serviceID = 'YOUR_EMAILJS_SERVICE_ID';
    const templateID = 'YOUR_EMAILJS_TEMPLATE_ID';
    const publicKey = 'YOUR_EMAILJS_PUBLIC_KEY';

    const templateParams = {
        from_name: fullName,
        from_email: email,
        phone_number: phone,
        jacket_selected: jacketSelect,
        size_selected: sizeSelect,
        message: message,
        to_email: 'store_owner@example.com',
        customer_email: email
    };

    emailjs.send(serviceID, templateID, templateParams, publicKey)
        .then(function(response) {
            alert('Your enquiry has been sent successfully!');
            document.getElementById('enquiryForm').reset();
        }, function(error) {
            alert('Failed to send enquiry. Please try again later.');
        });
});