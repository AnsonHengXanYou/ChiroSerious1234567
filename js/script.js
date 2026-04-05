console.log("JS is running");

// Select all elements with the "reveal" class
const reveals = document.querySelectorAll('.reveal');

/**
 * Function to reveal or hide elements based on viewport
 */
function revealOnScroll() {
  reveals.forEach(reveal => {
    const rect = reveal.getBoundingClientRect();
    const windowHeight = window.innerHeight;

    if (rect.top < windowHeight && rect.bottom > 0) {
      // Element is in viewport → show it
      reveal.classList.add('active');
      reveal.classList.remove('hide');
    } else {
      // Element is out of viewport → hide it
      reveal.classList.remove('active');
      reveal.classList.add('hide');
    }
  });
}

// Optimize scroll events using requestAnimationFrame
let ticking = false;
function onScroll() {
  if (!ticking) {
    window.requestAnimationFrame(() => {
      revealOnScroll();
      ticking = false;
    });
    ticking = true;
  }
}

window.addEventListener('scroll', onScroll);
window.addEventListener('load', revealOnScroll); // 页面加载时触发


// Event listeners
window.addEventListener("load", () => {
  const loader = document.getElementById("loading-screen");
  const percentage = document.querySelector(".loading-percentage");

  let progress = 0;

  // 模拟加载进度 0 → 100
  const interval = setInterval(() => {
    progress += Math.floor(Math.random() * 5) + 1; // 每次增加 1~5
    if (progress > 100) progress = 100;
    percentage.textContent = progress + "%";

    if (progress >= 100) {
      clearInterval(interval);
      // 渐隐
      loader.style.opacity = "0";
      setTimeout(() => loader.remove(), 800);

      // 页面 reveal 动画
      if (typeof revealOnScroll === "function") revealOnScroll();
    }
  }, 50); // 每50ms更新一次
});





// FAQ Toggle
// FAQ 折叠功能，只在 FAQ 页面生效
if(document.body.classList.contains('faq-page')) {
    const items = document.querySelectorAll(".faq-item");
    items.forEach(item => {
        const question = item.querySelector(".faq-question");
        question.addEventListener("click", () => {
            // 单开折叠
            items.forEach(i => { if(i !== item) i.classList.remove("active"); });
            item.classList.toggle("active");
        });
    });
}


document.addEventListener("DOMContentLoaded", function () {

    const text = "Welcome to Caro Chiro";
    let i = 0;

    function type() {
        if (i < text.length) {
            document.getElementById("typing").innerHTML += text.charAt(i);
            i++;
            setTimeout(type, 80);
        }
    }

    type();
});

const footer = document.querySelector(".footer");

window.addEventListener("scroll", () => {
    const trigger = window.innerHeight * 0.85;
    const top = footer.getBoundingClientRect().top;

    if(top < trigger){
        footer.style.opacity = "1";
        footer.style.transform = "translateY(0)";
    }
});


const cards = document.querySelectorAll(".service-card");

cards.forEach(card => {
    const textEl = card.querySelector(".typing-text");
    const fullText = textEl.innerText;

    textEl.innerText = "";

    let index = 0;
    let typingInterval;

    card.addEventListener("mouseenter", () => {
        textEl.innerText = "";
        index = 0;
        textEl.classList.add("active");

        typingInterval = setInterval(() => {
            if (index < fullText.length) {
                textEl.innerText += fullText.charAt(index);
                index++;
            } else {
                clearInterval(typingInterval);
            }
        }, 25); // 打字速度（越小越快）
    });

    card.addEventListener("mouseleave", () => {
  clearInterval(typingInterval);
});

}); // ❌ 这一行你现在少了（关闭 forEach）
