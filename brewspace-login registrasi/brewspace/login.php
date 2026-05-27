<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Brew Space.</title>
  <link rel="stylesheet" href="css/main.css">
</head>
<body>

  <nav class="navbar">
    <div class="navbar-logo">Brew<span> Space</span>.</div>
  </nav>

  <div class="login-container">
    <h2>Login</h2>
    
    <form id="loginForm" action="koneksi/ceklogin.php" method="POST" onsubmit="return validateForm()">
      <input type="text" name="username" id="username" placeholder="Username" required>
      <input type="password" name="password" id="password" placeholder="Password" required>
      <button type="submit">Login</button>
    </form>
    
    <p id="errorMessage" class="error-message"></p>
    
    <p><a href="registrasi.php">Klik Untuk Registrasi</a></p>
  </div>

  <script src="script.js"></script>
</body>
</html>