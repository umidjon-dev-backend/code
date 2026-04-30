// ko'proq tugmasi
const qoshimcha = document.querySelector('.desktop-Additional-container')
const koproq = document.querySelector('.koproq-btn')
const toggle = document.querySelector('.koproq-btn-toggle')

koproq.addEventListener('click', () => {
    qoshimcha.classList.toggle('active')
    toggle.classList.toggle('active')
})

// menu navbarni ochish va yopish
const mobileNavOpenBtn = document.querySelector('.mobile-nav-open-btn')
const mobileNavContainer = document.querySelector('.mobie-nav-container')
const mobileNav = document.querySelector('.mobile-nav')
const escNavBtn = document.querySelector('.escape-nav-btn')

const mobileNavOpen = () => {
    mobileNavContainer.classList.add('active')
    mobileNav.classList.add('active')
}
const mobileNavClose = () => {
    mobileNavContainer.classList.remove('active')
    mobileNav.classList.remove('active')
}
mobileNavOpenBtn.addEventListener('click', () => { mobileNavOpen() })

mobileNavContainer.addEventListener('click', () => { mobileNavClose() })
escNavBtn.addEventListener('click', () => { mobileNavClose() })

// set active tab =============================================================
let setActiveTab = 'asosiy';

const error = document.querySelector('.error');
const boglanish = document.querySelector('.boglanish');
const haqida = document.querySelector('.haqida');
const asosiy = document.querySelector('.asosiy');

setInterval(function () {
    if (setActiveTab === 'error') {
        error.style.display = 'block';
        boglanish.style.display = 'none';
        haqida.style.display = 'none';
        asosiy.style.display = 'none';
    } else if (setActiveTab === 'boglanish') {
        error.style.display = 'none';
        boglanish.style.display = 'block';
        haqida.style.display = 'none';
        asosiy.style.display = 'none';
    } else if (setActiveTab === 'haqida') {
        error.style.display = 'none';
        boglanish.style.display = 'none';
        haqida.style.display = 'block';
        asosiy.style.display = 'none';
    } else if (setActiveTab === 'asosiy') {
        error.style.display = 'none';
        boglanish.style.display = 'none';
        haqida.style.display = 'none';
        asosiy.style.display = 'block';
    }
}, 100);

const errorBtns = document.querySelectorAll('.e');

for (let e = 0; e < errorBtns.length; e++) {
    errorBtns[e].onclick = () => {
        setActiveTab = 'error';
        mobileNavClose();
    };
}

const boglanishBtns = document.querySelectorAll('.b');

for (let b = 0; b < boglanishBtns.length; b++) {
    boglanishBtns[b].onclick = () => {
        setActiveTab = 'boglanish';
        mobileNavClose();
    };
}

const haqidaBtns = document.querySelectorAll('.h');

for (let h = 0; h < haqidaBtns.length; h++) {
    haqidaBtns[h].onclick = () => {
        setActiveTab = 'haqida';
    };
}

const asosiyBtns = document.querySelectorAll('.a');

for (let a = 0; a < asosiyBtns.length; a++) {
    asosiyBtns[a].onclick = () => {
        setActiveTab = 'asosiy';
        mobileNavClose();
    };
}

const card = document.querySelectorAll('.main-card');
const chiziq = document.querySelectorAll('.chiziq')

card[0].addEventListener('pointerenter', () => {
    card[0].style.opacity = '1';
    card[0].style.boxShadow = '0 0 2rem black'
    chiziq[3].style.width = '45%';
    chiziq[3].style.backgroundColor = 'rgb(0, 136, 255)';
});

card[0].addEventListener('pointerleave', () => {
    card[0].style.opacity = '0.5';
    card[0].style.boxShadow = '0 0 2rem white'
    chiziq[3].style.width = '15%';
    chiziq[3].style.backgroundColor = 'rgba(0, 136, 255, 0.74)';
});

card[1].addEventListener('pointerenter', () => {
    card[1].style.opacity = '1';
    card[1].style.boxShadow = '0 0 2rem black'
    chiziq[4].style.width = '45%';
    chiziq[4].style.backgroundColor = 'rgb(0, 136, 255)';
});

card[1].addEventListener('pointerleave', () => {
    card[1].style.opacity = '0.5';
    card[1].style.boxShadow = '0 0 2rem white'
    chiziq[4].style.width = '15%';
    chiziq[4].style.backgroundColor = 'rgba(0, 136, 255, 0.74)';
});

card[2].addEventListener('pointerenter', () => {
    card[2].style.opacity = '1';
    card[2].style.boxShadow = '0 0 2rem black'
    chiziq[5].style.width = '45%';
    chiziq[5].style.backgroundColor = 'rgb(0, 136, 255)';
});

card[2].addEventListener('pointerleave', () => {
    card[2].style.opacity = '0.5';
    card[2].style.boxShadow = '0 0 2rem white'
    chiziq[5].style.width = '15%';
    chiziq[5].style.backgroundColor = 'rgba(0, 136, 255, 0.74)';
});

const scrollBtn = document.querySelector(".scrollToTop");

window.addEventListener("scroll", () => {
    if (window.scrollY > 1) {
        scrollBtn.style.display = "block";
    } else {
        scrollBtn.style.display = "none";
    }
});

scrollBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0
    });
});

document.getElementById('year').textContent = new Date().getFullYear();