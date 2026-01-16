document.addEventListener("DOMContentLoaded", () => {

  /* ================= DARK MODE ================= */
  const darkBtn = document.getElementById("darkModeToggle");
  if (darkBtn) {
    darkBtn.onclick = () => {
      document.body.classList.toggle("dark-mode");
    };
  }

  /* ================= FADE ANIMATION ================= */
  const faders = document.querySelectorAll(".fade");

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("appear");
      }
    });
  }, { threshold: 0.15 });

  faders.forEach(f => observer.observe(f));

  /* ================= IMAGE MODAL ================= */
  const modal = document.getElementById("imgModal");
  const modalImg = document.getElementById("modalImg");
  const closeBtn = document.querySelector(".close-modal");

  if (!modal || !modalImg) return;

  // open image (HTML onclick वापरतो म्हणून global)
  window.openImg = function(img){
    modal.classList.add("active");
    modalImg.src = img.src;
  };

  // close image
  window.closeImg = function(){
    modal.classList.remove("active");
  };

  // background click = close
  modal.addEventListener("click", e => {
    if (e.target === modal) {
      closeImg();
    }
  });

  // cross click = close
  if (closeBtn) {
    closeBtn.addEventListener("click", closeImg);
  }

});
