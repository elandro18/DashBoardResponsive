const sideMenu = document.querySelector('aside');
const menuBtn = document.getElementById('menu-btn');
const closeBtn = document.getElementById('close-btn');

const darkModeToggle = document.querySelector('.dark-mode');

menuBtn.addEventListener('click', () => {
    sideMenu.style.display = 'block';
});

closeBtn.addEventListener('click', () => {
    sideMenu.style.display = 'none';
});

darkModeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode-variables');
    darkModeToggle.querySelector('span:nth-child(1)').classList.toggle('active');
    darkModeToggle.querySelector('span:nth-child(2)').classList.toggle('active');
});


Orders.forEach(order=>{
    const tr = document.createElement('tr');
    const trContent = `
        <td class="product-name">${order.productName}</td>
        <td class="product-number">${order.productNumber}</td>
        <td class="payment-status">${order.paymentStatus}</td>
        <td class="status ${order.status === 'Declined' ? 'danger' 
                           :order.status === 'Pending' ? 'warning'
                           : 'primary'}">${order.status}</td>         
        <td class="primary">Details</td>
    `;
    tr.innerHTML = trContent;
    document.querySelector('table tbody').appendChild(tr);
});