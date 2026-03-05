// Accordion Logic
document.querySelectorAll('.accordion-header').forEach(header => {
    header.addEventListener('click', () => {
        const item = header.parentElement;
        item.classList.toggle('active');
    });
});

// Basic Slider Logic
const track = document.querySelector('.slider-track');
const nextBtn = document.getElementById('slideNext');
const prevBtn = document.getElementById('slidePrev');
let index = 0;

nextBtn.addEventListener('click', () => {
    if (index < 2) { // Adjust based on number of slides
        index++;
        track.style.transform = `translateX(-${index * 320}px)`;
    }
});

prevBtn.addEventListener('click', () => {
    if (index > 0) {
        index--;
        track.style.transform = `translateX(-${index * 320}px)`;
    }
});

// Tab Logic
document.querySelectorAll('.tab-link').forEach((tab, idx) => {
    tab.addEventListener('click', () => {
        document.querySelector('.tab-link.active').classList.remove('active');
        tab.classList.add('active');
        // Note: In a real app, you would switch content here based on index
    });
});


