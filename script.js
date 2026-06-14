const hijau = document.querySelector(".lampu-hijau");
const kuning = document.querySelector(".lampu-kuning");
const merah = document.querySelector(".lampu-merah");
const infoLampu = document.querySelector(".text-lampu");

let statusLampu = hijau;

function lampuUpdate() {
  if (statusLampu === hijau) {
    //hapus var lain
    hijau.classList.remove("on");
    kuning.classList.remove("on");
    merah.classList.remove("on");

    hijau.classList.add("on");
    //info
    infoLampu.textContent = "Jalan";
    console.log("hijau");

    setTimeout(() => {
      statusLampu = kuning;
      lampuUpdate();
    }, 3000);
  } else if (statusLampu === kuning) {
    //hapus var lain
    hijau.classList.remove("on");
    kuning.classList.remove("on");
    merah.classList.remove("on");

    kuning.classList.add("on");
    console.log("kuning");
    infoLampu.textContent = "Hati-hati!";
    setTimeout(() => {
      statusLampu = merah;
      lampuUpdate();
    }, 3000);
  } else {
    //hapus var lain
    hijau.classList.remove("on");
    kuning.classList.remove("on");
    merah.classList.remove("on");

    merah.classList.add("on");
      console.log("merah");
      infoLampu.textContent = "STOP!";
    setTimeout(() => {

      statusLampu = hijau;
      lampuUpdate();
    }, 3000);
  }
} //end function

lampuUpdate();
