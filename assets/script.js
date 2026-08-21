const colorButtons=document.querySelectorAll(".color");const selectedColor=document.getElementById("selectedColor");colorButtons.forEach(btn=>btn.addEventListener("click",()=>{colorButtons.forEach(x=>x.classList.remove("active"));btn.classList.add("active");selectedColor.textContent=btn.dataset.color;}));const sizeButtons=document.querySelectorAll(".size");const selectedSize=document.getElementById("selectedSize");sizeButtons.forEach(btn=>btn.addEventListener("click",()=>{sizeButtons.forEach(x=>x.classList.remove("active"));btn.classList.add("active");selectedSize.textContent=btn.textContent;}));let qty=1;const qtyEl=document.getElementById("qty");document.getElementById("plus").onclick=()=>{if(qty<10){qty++;qtyEl.textContent=qty}};document.getElementById("minus").onclick=()=>{if(qty>1){qty--;qtyEl.textContent=qty}};const modal=document.getElementById("modal");document.getElementById("checkout").onclick=()=>modal.classList.add("show");document.getElementById("closeModal").onclick=()=>modal.classList.remove("show");modal.onclick=e=>{if(e.target===modal)modal.classList.remove("show")};const slider=document.getElementById("slider");let current=0;function visible(){return innerWidth<=600?1:innerWidth<=900?2:4}function update(){const slides=document.querySelectorAll(".slide");const max=Math.max(0,slides.length-visible());if(current>max)current=max;slider.style.transform=`translateX(-${current*(slides[0].offsetWidth+20)}px)`}document.getElementById("next").onclick=()=>{const max=Math.max(0,document.querySelectorAll(".slide").length-visible());current=current<max?current+1:0;update()};document.getElementById("prev").onclick=()=>{const max=Math.max(0,document.querySelectorAll(".slide").length-visible());current=current>0?current-1:max;update()};setInterval(()=>{const max=Math.max(0,document.querySelectorAll(".slide").length-visible());current=current<max?current+1:0;update()},5000);addEventListener("resize",update);

const contactOpen=document.getElementById("contactOpen");
const contactModal=document.getElementById("contactModal");
const contactClose=document.getElementById("contactClose");
const contactForm=document.getElementById("contactForm");
const contactFormView=document.getElementById("contactFormView");
const contactSuccess=document.getElementById("contactSuccess");
const successClose=document.getElementById("successClose");

function clearContactErrors(){
  document.querySelectorAll("#contactModal .field-error").forEach(e=>e.textContent="");
}
function closeContact(){
  contactModal.classList.remove("show");
}
contactOpen.addEventListener("click",()=>{clearContactErrors();contactModal.classList.add("show")});
contactClose.addEventListener("click",closeContact);
successClose.addEventListener("click",closeContact);
contactModal.addEventListener("click",e=>{if(e.target===contactModal)closeContact()});

contactForm.addEventListener("submit",e=>{
  e.preventDefault();
  clearContactErrors();
  let valid=true;
  const name=document.getElementById("contactName");
  const email=document.getElementById("contactEmail");
  const subject=document.getElementById("contactSubject");
  const message=document.getElementById("contactMessage");
  if(!name.value.trim()){document.getElementById("nameError").textContent="Full name is required.";valid=false}
  if(!email.value.trim()){document.getElementById("emailError").textContent="Email address is required.";valid=false}
  else if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(email.value.trim())){document.getElementById("emailError").textContent="Please enter a valid email address.";valid=false}
  if(!subject.value.trim()){document.getElementById("subjectError").textContent="Subject is required.";valid=false}
  if(!message.value.trim()){document.getElementById("messageError").textContent="Message is required.";valid=false}
  if(!valid)return;

  contactFormView.style.display="none";
  contactSuccess.style.display="block";
  contactForm.reset();
});

// --- NEW UI ENHANCEMENTS ---

// Product Gallery Logic
const mainImage = document.getElementById('mainImage');
const thumbnails = document.querySelectorAll('.thumbnail');

if (mainImage && thumbnails.length > 0) {
  thumbnails.forEach(thumb => {
    thumb.addEventListener('click', function() {
      // Remove active class from all
      thumbnails.forEach(t => t.classList.remove('active'));
      // Add to clicked
      this.classList.add('active');
      
      // Update main image src
      const imgEl = this.querySelector('img');
      if (imgEl) {
        const newSrc = imgEl.src;
        mainImage.style.opacity = 0;
        setTimeout(() => {
          mainImage.src = newSrc.replace('&w=200', '&w=1000'); // Ensure high res for main image
          mainImage.style.opacity = 1;
        }, 200);
      }
    });
  });

  // Smooth zoom effect for main image
  mainImage.style.transition = 'opacity 0.2s ease, transform 0.4s ease';
  const imageWrap = document.querySelector('.product-image-wrap');
  if(imageWrap) {
    imageWrap.addEventListener('mousemove', function(e) {
      const { left, top, width, height } = this.getBoundingClientRect();
      const x = (e.clientX - left) / width * 100;
      const y = (e.clientY - top) / height * 100;
      mainImage.style.transformOrigin = `${x}% ${y}%`;
      mainImage.style.transform = 'scale(1.6)';
    });
    imageWrap.addEventListener('mouseleave', function() {
      mainImage.style.transformOrigin = 'center center';
      mainImage.style.transform = 'scale(1)';
    });
  }
}

// Scroll Animations using Intersection Observer
const animateElements = document.querySelectorAll('.reviews-section, .suggested');
animateElements.forEach(el => el.classList.add('fade-in-up'));

if (typeof IntersectionObserver !== 'undefined') {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // only animate once
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.fade-in-up').forEach(el => {
    observer.observe(el);
  });
}

// Sticky Header Border Logic
const header = document.querySelector('.site-header');
if (header) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 10) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }, { passive: true });
}
