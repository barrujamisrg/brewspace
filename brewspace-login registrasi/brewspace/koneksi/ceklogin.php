<?php
session_start();

include('koneksi.php');

if (!isset($_POST['username']) || !isset($_POST['password'])) {
    header('Location: ../login.php');
    exit;
}

$username = $_POST['username'];
$password = md5($_POST['password']);

$stmt = $conn->prepare('SELECT * FROM register WHERE username = ? AND password = ?');
$stmt->bind_param('ss', $username, $password);
$stmt->execute();
$result = $stmt->get_result();

if ($result && $result->num_rows === 1) {
    $userData = $result->fetch_assoc();
    $_SESSION['id'] = $userData['id'];
    $_SESSION['username'] = $userData['username'];
    header('Location: /brew-space/index.html'); // Halaman coffee shop setelah login
    exit;
} else {
    echo "<script>
            alert('Username atau Password salah!');
            window.location='../login.php';
          </script>";
}

$stmt->close();
$conn->close();
?>