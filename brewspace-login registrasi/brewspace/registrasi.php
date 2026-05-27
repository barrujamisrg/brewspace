<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Registrasi Brewspace</title>
  <link rel="stylesheet" href="css/main.css">
</head>
<body>
<div class="registration-wrapper">
  <div class="login-container">
    <h2>Form Registrasi</h2>
    <form action="koneksi/add_registrasi.php" method="POST" onsubmit="return validateForm()">
    <input type="text" name="username" id="username" placeholder="Username" required>
    <input type="text" name="nama" id="nama" placeholder="Nama Lengkap" required>
    
    <label class="radio-label">Jenis Kelamin:</label>
    <div class="radio-group">
      <label><input type="radio" name="gender" value="L" required> Laki-laki</label>
      <label><input type="radio" name="gender" value="P" required> Perempuan</label>
    </div>
  </div><div class="space"></div>
  <div class="login-container">
    <input type="number" name="notelp" id="notelp" placeholder="Nomor Telephone" required>
    <input type="text" name="alamat" id="alamat" placeholder="Alamat" required>
    <input type="email" name="email" id="email" placeholder="E-Mail" required>
    <input type="password" name="password" id="password" placeholder="Password" required>
    
    <button type="submit">Daftar</button>
    </form>
    <p id="registerError" class="error-message"></p>
    <p>Sudah punya akun? <a href="login.php">Login di sini</a></p>
  </div>
</div>

  <script src="script.js"></script>
</body>
</html>