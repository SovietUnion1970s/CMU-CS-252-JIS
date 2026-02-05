function hienThiThongTin() {
  const sinhVien = {
    ten: "Nguyễn Văn A",
    mssv: "22123456",
    lop: "DHKTPM17A"
  };

  document.getElementById("ten").innerText = "Tên: " + sinhVien.ten;
  document.getElementById("mssv").innerText = "MSSV: " + sinhVien.mssv;
  document.getElementById("lop").innerText = "Lớp: " + sinhVien.lop;
}