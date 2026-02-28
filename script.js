// 1. Footer Injection
const footerHTML = `
<footer class="main-footer">
    <div class="footer-container">
        <div class="footer-col">
            <div class="logo" style="font-size:20px; color:#c9a050;">Ali<span> Hair Salon</span></div>
            <p>Shama Road Ichhra Pir Ghazi Road, Lahore<br>Mob: 03067532650</p>
        </div>
        <div class="footer-col">
            <h4>SERVICES</h4>
            <ul style="list-style:none; padding:0;">
                <li><a href="#services" style="color:#888; text-decoration:none;">> Skin Care</a></li>
                <li><a href="#services" style="color:#888; text-decoration:none;">> Hair Cut</a></li>
            </ul>
        </div>
        <div class="footer-col">
            <h4>LOCATION</h4>
            <div style="background:#222; height:100px; width:100%; display:flex; align-items:center; justify-content:center; color:#555;">[Map Placeholder]</div>
        </div>
    </div>
</footer>`;
const footerPlaceholder = document.getElementById('footer-placeholder');
if(footerPlaceholder) footerPlaceholder.innerHTML = footerHTML;

// 2. Bill Calculation
const checkboxes = document.querySelectorAll('.service-check');
const totalDisplay = document.getElementById('total');

checkboxes.forEach(checkbox => {
    checkbox.addEventListener('change', () => {
        let currentTotal = 0;
        checkboxes.forEach(cb => {
            if (cb.checked) {
                currentTotal += parseInt(cb.getAttribute('data-price'));
            }
        });
        if(totalDisplay) totalDisplay.innerText = currentTotal;
    });
});

// 3. FIXED WhatsApp Booking Function
function sendToWhatsApp() {
    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const date = document.getElementById('date').value;
    const total = document.getElementById('total').innerText;

    if (!name || !phone || !date) {
        alert("Please fill all details (Name, Phone, and Date) before booking.");
        return;
    }

    // Number strictly 92 format mein hona chahiye bina spaces aur + ke
    const myNumber = "923067532650"; 

    const message = `*--- NEW APPOINTMENT ---*%0A%0A` +
                    `*Customer Name:* ${name}%0A` +
                    `*Phone:* ${phone}%0A` +
                    `*Appointment Date:* ${date}%0A` +
                    `*Total Bill:* Rs. ${total}%0A%0A` +
                    `_Main ne payment screenshot attach kar diya hai, please confirm kar dein._`;

    // Direct redirection for better compatibility
    const url = "https://api.whatsapp.com/send?phone=" + myNumber + "&text=" + message;
    
    // Force open link
    window.location.href = url;
}

// 4. File Upload UI
function updateFileName(input) {
    if (input.files[0]) {
        const fileName = input.files[0].name;
        document.getElementById('file-name').innerText = "Selected: " + fileName;
    }
}

// 5. Navigation Smooth Scroll
document.querySelectorAll('.nav-links a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId && targetId.startsWith("#")) {
            e.preventDefault();
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerHeight = 90;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                window.scrollTo({ top: targetPosition, behavior: 'smooth' });
            }
        }
    });
});

// 6. About Modal Functions
function openAbout() {
    const modal = document.getElementById("aboutModal");
    if(modal) modal.style.display = "block";
}

function closeAbout() {
    const modal = document.getElementById("aboutModal");
    if(modal) modal.style.display = "none";
}

window.onclick = function(event) {
    let modal = document.getElementById("aboutModal");
    if (event.target == modal) {
        closeAbout();
    }
}

// 7. Comparison Slider
const sliderComp = document.getElementById('comparison-slider');
const beforeBoxComp = document.getElementById('before-box');

if(sliderComp && beforeBoxComp) {
    sliderComp.addEventListener('input', (e) => {
        let val = e.target.value;
        beforeBoxComp.style.width = val + "%";
        const btn = document.querySelector('.slider-button');
        if(btn) btn.style.left = val + "%";
    });
}