const getStr = (index) => {
    // Đây là hàm giải mã chuỗi, chúng ta sẽ bỏ qua logic phức tạp của nó
    // và chỉ sử dụng kết quả chuỗi đã được ánh xạ.
    // Các chuỗi chính là: 'innerHeight', 'fontSize', 'length', 'block', 'push', 'random', 
    // 'animationDuration', 'hidden', 'innerText', 'closeButton', 'display', 'innerWidth', 
    // '--start-x', 'appendChild', 'top', 'div', 'style', 'none', 'splice', 'getElementById', 
    // 'Merry', 'createElement', 'show', 'setProperty', 'remove', 'forEach', 'showButton', 
    // 'click', 'classList', 'linear', 'addEventListener', '--end-x'
};

// 1. Khai báo các phần tử
const showButton = document.getElementById('showButton');
const christmasMessage = document.getElementById('christmasMessage');

// 2. Chức năng Hiển thị/Ẩn thông báo Giáng sinh
showButton.addEventListener('click', function() {
    // Chuyển đổi giữa 'none' và 'block'
    if (christmasMessage.style.display === 'none') {
        christmasMessage.style.display = 'block';
    } else {
        christmasMessage.style.display = 'none';
    }
});

// 3. Chức năng Đóng thông báo Giáng sinh
document.getElementById('closeButton').addEventListener('click', function() {
    document.getElementById('christmasMessage').style.display = 'none';
});

// 4. Logic quản lý trạng thái hiển thị (guideInfo/showButton)
document.getElementById('showButton').addEventListener('click', function() {
    var guideInfo = document.getElementById('guideInfo');
    var buttonElement = document.getElementById('showButton');
    
    // Thêm class 'hidden' vào showButton và loại bỏ nó khỏi guideInfo
    buttonElement.classList.add('hidden');
    guideInfo.classList.remove('hidden');
    guideInfo.classList.add('show');
});

document.getElementById('closeButton').addEventListener('click', function() {
    var guideInfo = document.getElementById('guideInfo');
    var buttonElement = document.getElementById('showButton');

    // Loại bỏ class 'show' khỏi guideInfo
    guideInfo.classList.remove('show');
    
    // Sau 500ms, thêm class 'hidden' vào guideInfo và loại bỏ 'hidden' khỏi showButton
    setTimeout(function() {
        guideInfo.classList.add('hidden');
        buttonElement.classList.remove('hidden');
    }, 500);
});

// 5. Hiệu ứng Tuyết rơi (Snowfall Effect)
document.addEventListener('DOMContentLoaded', () => {
    const snowContainer = document.getElementById('snow-container');
    let snowflakes = []; // Mảng chứa các bông tuyết đang hoạt động
    
    // Hàm tạo bông tuyết
    function createSnowflake(count) {
        if (snowflakes.length >= 20) return; // Giới hạn 20 bông tuyết
        
        for (let i = 0; i < count; i++) {
            if (snowflakes.length >= 20) break;
            
            let snowflake = document.createElement('div');
            snowflake.classList.add('snowflake');
            snowflake.innerText = '❄'; // Ký tự bông tuyết
            
            // Cài đặt kích thước ngẫu nhiên (0.5em đến 2em)
            let size = Math.random() * 1.5 + 0.5;
            snowflake.style.fontSize = size + 'em';
            
            // Cài đặt vị trí X ngẫu nhiên (start và end)
            let startX = Math.random() * window.innerWidth;
            let endX = Math.random() * window.innerWidth;
            
            // Cài đặt thời gian rơi ngẫu nhiên (5s đến 15s)
            let duration = Math.random() * 10 + 5;
            
            snowflake.style.setProperty('--start-x', startX + 'px');
            snowflake.style.setProperty('--end-x', endX + 'px');
            snowflake.style.animationDuration = duration + 's';
            snowflake.style.animationTimingFunction = 'linear'; // Tốc độ rơi đều
            
            snowContainer.appendChild(snowflake);
            snowflakes.push(snowflake);
        }
    }

    // Tạo 15 bông tuyết ban đầu
    createSnowflake(15);
    
    // Tạo thêm 10 bông tuyết mỗi 200ms
    setInterval(() => {
        createSnowflake(10);
    }, 200);
    
    // Kiểm tra và loại bỏ các bông tuyết đã rơi ra khỏi màn hình mỗi 1000ms
    setInterval(() => {
        snowflakes.forEach((snowflake, index) => {
            // Kiểm tra nếu vị trí 'top' (phía dưới) lớn hơn chiều cao cửa sổ
            if (snowflake.getBoundingClientRect().top > window.innerHeight) {
                snowflake.remove(); // Xóa khỏi DOM
                snowflakes.splice(index, 1); // Xóa khỏi mảng
            }
        });
    }, 1000);
});