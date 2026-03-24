// ===== WELCOME MESSAGE =====
window.onload = function() {
    if (document.getElementById('welcomeMessage')) {
        setTimeout(function() {
            alert("Welcome to Hamad Al-Affari's Personal Project Website! 🚀");
        }, 500);
    }
};

// ===== CHANGE BACKGROUND COLOR =====
function changeColor() {
    const colors = ['#f4f4f4', '#ffe6e6', '#e6f3ff', '#e6ffe6', '#fff0e6', '#f0e6ff'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    document.body.style.backgroundColor = randomColor;
    localStorage.setItem('bgColor', randomColor);
}

// ===== RESET BACKGROUND COLOR =====
function resetColor() {
    document.body.style.backgroundColor = '#f4f4f4';
    localStorage.setItem('bgColor', '#f4f4f4');
}

// ===== LOAD SAVED BACKGROUND COLOR =====
window.addEventListener('load', function() {
    const savedColor = localStorage.getItem('bgColor');
    if (savedColor) {
        document.body.style.backgroundColor = savedColor;
    }
});

// ===== CONTACT FORM HANDLING =====
const messageForm = document.getElementById('messageForm');
const formMessage = document.getElementById('formMessage');

if (messageForm) {
    messageForm.addEventListener('submit', function(event) {
        event.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;
        
        if (name && email && message) {
            formMessage.textContent = `Thank you ${name}! Your message has been sent. I will reply soon. ✅`;
            formMessage.style.color = 'green';
            messageForm.reset();
            
            console.log('Message from:', name);
            console.log('Email:', email);
            console.log('Message:', message);
        } else {
            formMessage.textContent = 'Please fill in all fields. ❌';
            formMessage.style.color = 'red';
        }
        
        setTimeout(function() {
            formMessage.textContent = '';
        }, 5000);
    });
}

// ===== ADD DYNAMIC YEAR TO FOOTER =====
const footer = document.querySelector('footer');
if (footer) {
    const currentYear = new Date().getFullYear();
    footer.innerHTML = `<p>&copy; ${currentYear} Hamad Al-Affari | IB MYP Personal Project | Grade 10</p>`;
}

console.log('✅ Website loaded successfully!');
console.log('📁 Personal Project by Hamad Al-Affari');