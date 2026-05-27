<?php
include('koneksi.php');

$username  = $_POST['username'];
$nama  = $_POST['nama'];
$gender  = $_POST['gender'];
$no_hp  = $_POST['notelp'];
$alamat  = $_POST['alamat'];
$email  = $_POST['email'];
$password  = md5($_POST['password']);

$sql = 'INSERT INTO register (username, nama, gender, notelp, alamat, email, password)
VALUES (?, ?, ?, ?, ?, ?, ?)';

$stmt = $conn->prepare($sql);
$stmt->bind_param('sssssss', $username, $nama, $gender, $no_hp, $alamat, $email, $password);

if ($stmt->execute()) {
  echo "<script>alert('Registrasi berhasil!');
window.location='../login.php';</script>";
} else {
  echo "Gagal Menyimpan Data: " . $stmt->error;
}

$stmt->close();
$conn->close();
?>