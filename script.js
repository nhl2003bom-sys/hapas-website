// Cập nhật số lượng giỏ hàng
let cartCount = 0;
const cartElement = document.getElementById('cart-count');
const addButtons = document.querySelectorAll('.add-to-cart');

addButtons.forEach(button => {
    button.addEventListener('click', () => {
        cartCount++;
        cartElement.innerText = cartCount;
        
        // Hiệu ứng nút bấm
        button.innerText = 'Đã thêm ✓';
        button.style.background = '#28a745';
        
        setTimeout(() => {
            button.innerText = 'Thêm vào giỏ';
            button.style.background = '#333';
            // Khôi phục màu hover qua CSS sẽ tự hoạt động lại
        }, 1500);
    });
});

// Cuộn trang mượt mà cho menu
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        window.scrollTo({
            top: targetElement.offsetTop - 70, // Trừ đi chiều cao của header
            behavior: 'smooth'
        });
    });
});