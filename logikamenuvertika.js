// logikamenurvertikal.js

const menuBtn = document.querySelector(".menu-toggle");
const menuBox = document.querySelector(".sidebar-menu");
const menuItems = document.querySelectorAll(".sidebar-menu button");

/* buka tutup menu */
menuBtn.addEventListener("click", () => {
  menuBox.classList.toggle("show");

  if(menuBox.classList.contains("show")){
    menuItems.forEach((item, i) => {
      item.style.animation = `slideFade .5s ease forwards`;
      item.style.animationDelay = `${i * 0.08}s`;
    });
  } else {
    menuItems.forEach(item => {
      item.style.animation = "";
    });
  }
});

/* hover glow otomatis */
menuItems.forEach(btn => {
  btn.addEventListener("mouseenter", () => {
    btn.style.transform = "translateX(8px) scale(1.03)";
  });

  btn.addEventListener("mouseleave", () => {
    btn.style.transform = "translateX(0) scale(1)";
  });
});
// logikamenurvertikal.js



menuBtn.addEventListener("click", () => {

  if(menuBox.classList.contains("show")){
    
    menuBox.classList.remove("show");
    menuBox.classList.add("hide");

  } else {

    menuBox.classList.remove("hide");
    menuBox.classList.add("show");

  }

});