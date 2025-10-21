function showMessage() {
  alert("Halo! Tombol sudah diklik :)");
}

document.getElementById("contactForm")?.addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (name === "" || email === "" || message === "") {
    alert("Form tidak boleh ada yang kosong!");
  } else {
    alert("Pesan berhasil dikirim!\n\nNama: " + name + "\nEmail: " + email + "\nPesan: " + message);
  }
});

const scrollElements = document.querySelectorAll(".scroll-anim");

window.addEventListener("scroll", () => {
  scrollElements.forEach(el => {
    const position = el.getBoundingClientRect().top;
    if (position < window.innerHeight - 50) {
      el.classList.add("show");
    }
  });
});
