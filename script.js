// 简单的滚动到顶部功能
window.addEventListener('scroll', function() {
    const scrollButton = document.getElementById('scrollToTop');
    if (window.pageYOffset > 100) {
        scrollButton.style.display = 'block';
    } else {
        scrollButton.style.display = 'none';
    }
});

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 添加滚动到顶部按钮到页面
document.addEventListener('DOMContentLoaded', function() {
    const button = document.createElement('button');
    button.id = 'scrollToTop';
    button.innerText = '回到顶部';
    button.onclick = scrollToTop;
    button.style.position = 'fixed';
    button.style.bottom = '20px';
    button.style.right = '20px';
    button.style.display = 'none';
    button.style.padding = '10px 15px';
    button.style.backgroundColor = '#2c3e50';
    button.style.color = '#fff';
    button.style.border = 'none';
    button.style.borderRadius = '5px';
    button.style.cursor = 'pointer';
    document.body.appendChild(button);
});