const form = document.getElementById("osisForm");
const modal = document.getElementById("modalOverlay");
const modalNama = document.getElementById("modalNama");
const modalClose = document.getElementById("modalClose");

// submit form
form.addEventListener("submit", function(e) {
  e.preventDefault();

  // ambil value
  const nama = document.getElementById("nama").value;
  const kelas = document.getElementById("kelas").value;
  const jurusan = document.getElementById("jurusan").value;
  const kontak = document.getElementById("kontak").value;
  const gender = document.querySelector('input[name="jenis_kelamin"]:checked');

  let valid = true;

  // validasi sederhana
  if (nama === "") {
    document.getElementById("err-nama").innerText = "Nama wajib diisi";
    valid = false;
  } else {
    document.getElementById("err-nama").innerText = "";
  }

  if (!kelas) {
    document.getElementById("err-kelas").innerText = "Pilih kelas";
    valid = false;
  } else {
    document.getElementById("err-kelas").innerText = "";
  }

  if (!jurusan) {
    document.getElementById("err-jurusan").innerText = "Pilih jurusan";
    valid = false;
  } else {
    document.getElementById("err-jurusan").innerText = "";
  }

  if (kontak === "") {
    document.getElementById("err-kontak").innerText = "Isi nomor HP";
    valid = false;
  } else {
    document.getElementById("err-kontak").innerText = "";
  }

  if (!gender) {
    document.getElementById("err-gender").innerText = "Pilih jenis kelamin";
    valid = false;
  } else {
    document.getElementById("err-gender").innerText = "";
  }

  // kalau valid
  if (valid) {
    modalNama.innerText = nama;
    modal.style.display = "flex";
  }
});

// tombol close modal
modalClose.addEventListener("click", function() {
  modal.style.display = "none";
});