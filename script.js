// ==========================
// ELEMENT
// ==========================

const home = document.getElementById("home");
const saldoPage = document.getElementById("saldoPage");

const lihatSaldo = document.getElementById("lihatSaldo");
const ubahSaldo = document.getElementById("ubahSaldo");

const popup = document.getElementById("popup");
const saldoInput = document.getElementById("saldoInput");

const simpanSaldo = document.getElementById("simpanSaldo");
const batalPopup = document.getElementById("batalPopup");

const saldoNominal = document.getElementById("saldoNominal");

// ==========================
// LOCAL STORAGE
// ==========================

let saldo = Number(localStorage.getItem("saldoTabungan")) || 0;

// ==========================
// FORMAT RUPIAH
// ==========================

function formatRupiah(angka) {
    return "Rp " + Number(angka).toLocaleString("id-ID");
}

// ==========================
// COUNT UP
// ==========================

function animateSaldo(target) {

    const start = Number(
        saldoNominal.innerText.replace(/[^\d]/g, "")
    ) || 0;

    const duration = 700;

    const startTime = performance.now();

    function update(now) {

        const progress = Math.min((now - startTime) / duration, 1);

        const value = Math.floor(
            start + (target - start) * progress
        );

        saldoNominal.innerText = formatRupiah(value);

        if (progress < 1) {
            requestAnimationFrame(update);
        }

    }

    requestAnimationFrame(update);

}

// ==========================
// LOAD SALDO
// ==========================

animateSaldo(saldo);

// ==========================
// PINDAH HALAMAN
// ==========================

lihatSaldo.addEventListener("click", () => {

    home.style.opacity = "0";
    home.style.transform = "translateX(-40px)";

    setTimeout(() => {

        home.classList.remove("active");

        saldoPage.classList.add("active");

        saldoPage.style.opacity = "0";
        saldoPage.style.transform = "translateX(40px)";

        setTimeout(() => {

            saldoPage.style.transition = ".45s";

            saldoPage.style.opacity = "1";
            saldoPage.style.transform = "translateX(0)";

        }, 30);

    }, 350);

});

// ==========================
// BUKA POPUP
// ==========================

ubahSaldo.addEventListener("click", () => {

    popup.classList.add("active");

    saldoInput.value = saldo;

    setTimeout(() => {

        saldoInput.focus();

    }, 200);

});

// ==========================
// TUTUP POPUP
// ==========================

batalPopup.addEventListener("click", () => {

    popup.classList.remove("active");

});

// klik area luar popup

popup.addEventListener("click", (e) => {

    if (e.target === popup) {

        popup.classList.remove("active");

    }

});

// ==========================
// SIMPAN SALDO
// ==========================

simpanSaldo.addEventListener("click", () => {

    let value = Number(saldoInput.value);

    if (isNaN(value) || value < 0) {

        value = 0;

    }

    saldo = value;

    localStorage.setItem(
        "saldoTabungan",
        saldo
    );

    animateSaldo(saldo);

    popup.classList.remove("active");

});

// ==========================
// ENTER
// ==========================

saldoInput.addEventListener("keydown", (e) => {

    if (e.key === "Enter") {

        simpanSaldo.click();

    }

});

// ==========================
// RIPPLE EFFECT
// ==========================

document.querySelectorAll(".ripple").forEach(button => {

    button.addEventListener("click", function(e) {

        const circle = document.createElement("span");

        const diameter = Math.max(
            this.clientWidth,
            this.clientHeight
        );

        circle.style.width = diameter + "px";
        circle.style.height = diameter + "px";

        const rect = this.getBoundingClientRect();

        circle.style.left =
            e.clientX - rect.left - diameter / 2 + "px";

        circle.style.top =
            e.clientY - rect.top - diameter / 2 + "px";

        this.appendChild(circle);

        setTimeout(() => {

            circle.remove();

        }, 600);

    });

});

// ==========================
// ANIMASI SAAT WEBSITE DIBUKA
// ==========================

window.addEventListener("load", () => {

    document.body.style.opacity = "1";

});

// ==========================
// BLOK SCROLL KE KANAN
// ==========================

document.documentElement.style.overflowX = "hidden";
document.body.style.overflowX = "hidden";