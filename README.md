# Brew Space ☕

Platform e-commerce kopi dengan login, product catalog, shopping cart, dan payment integration Midtrans.

## 🌟 Fitur

- **User Authentication**: Login & Registrasi dengan MySQL database
- **Product Catalog**: 5 produk kopi unggulan dengan gambar dan harga
- **Shopping Cart**: Tambah/hapus produk, kalkulasi total otomatis
- **Payment Integration**: Midtrans Snap API untuk checkout
- **Responsive Design**: Mobile-friendly dengan CSS Grid & Flexbox

## 🛠️ Tech Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Framework**: Alpine.js 3.x (reactive UI)
- **Backend**: PHP 8.0+
- **Database**: MySQL/MariaDB
- **Payment**: Midtrans SDK
- **Icons**: Feather Icons

## 📋 Setup Instructions

### Prerequisites

- XAMPP (Apache + PHP 8.0+ + MySQL)
- Git

### 1. Clone Repository

```bash
git clone https://github.com/barrujamisrg/brew-space.git
cd brew-space
```

### 2. Setup Database

```bash
mysql -u root
```

```sql
CREATE DATABASE IF NOT EXISTS brewspace;
USE brewspace;

CREATE TABLE register (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100) UNIQUE NOT NULL,
  nama VARCHAR(100) NOT NULL,
  gender ENUM('Laki-laki', 'Perempuan') NOT NULL,
  notelp VARCHAR(15) NOT NULL,
  alamat TEXT NOT NULL,
  email VARCHAR(100) NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Test user
INSERT INTO register (username, nama, gender, notelp, alamat, email, password) 
VALUES ('testuser', 'Test User', 'Laki-laki', '081234567890', 'Jakarta', 'test@example.com', '5f4dcc3b5aa765d61d8327deb882cf99');
```

### 3. Configure Database Connection

```bash
cp brewspace-login\ registrasi/brewspace/koneksi/koneksi.php.example brewspace-login\ registrasi/brewspace/koneksi/koneksi.php
```

Edit `koneksi.php` dan sesuaikan dengan credentials database Anda:

```php
$host = "localhost";
$db = "brewspace";
$user = "root";
$pass = "your_password"; // Ganti dengan password Anda
```

### 4. Setup Midtrans (Optional - untuk payment)

Edit `index.html` dan sesuaikan Midtrans Client Key (line ~400):

```javascript
snap.pay('<?php echo $snapToken; ?>', {
  onSuccess: function(result) { ... },
  onPending: function(result) { ... },
  onError: function(result) { ... },
  onClose: function() { ... }
});
```

### 5. Run with XAMPP

```bash
# Copy project ke htdocs
cp -r brew-space /Applications/XAMPP/xamppfiles/htdocs/

# Start XAMPP
# Mac: Open XAMPP Control Panel & start Apache + MySQL
```

Akses di browser: `http://localhost/brew-space/`

## 📁 Project Structure

```
brew-space/
├── index.html                 # Main website
├── src/
│   └── app.js                 # Alpine.js data & cart logic
├── css/
│   └── style.css              # Main stylesheet
├── js/
│   └── script.js              # Utility functions
├── img/
│   ├── menu/                  # Menu images
│   └── products/              # Product images (1.jpg - 5.jpg)
├── php/
│   ├── brewOrder.php          # Order processing
│   └── midtrans-php-master/   # Midtrans SDK
├── brewspace-login registrasi/
│   └── brewspace/
│       ├── login.php          # Login form
│       ├── registrasi.php     # Registration form
│       └── koneksi/
│           ├── koneksi.php         # DB connection (excluded)
│           ├── koneksi.php.example # Template
│           ├── ceklogin.php        # Login handler
│           └── add_registrasi.php  # Registration handler
└── .gitignore
```

## 🔐 Security Notes

- `.gitignore` mengexclude `koneksi.php` (jangan push credentials!)
- Password user di-hash dengan MD5 (rekomendasi: upgrade ke bcrypt)
- Session-based authentication dengan `$_SESSION`

## 🧪 Testing

### Test Login

```bash
curl -X POST http://localhost/brew-space/brewspace-login\ registrasi/brewspace/koneksi/ceklogin.php \
  -d "username=testuser&password=password"
```

Expected response: HTTP 302 redirect ke `/brew-space/index.html`

### Test Product Display

Buka `http://localhost/brew-space/` dan lihat 5 produk kopi dengan gambar di section "Produk Unggulan"

## 📝 Features Checklist

- [x] User Login & Registrasi
- [x] Product Display (5 kopi unggulan)
- [x] Shopping Cart
- [x] Session Management
- [ ] Checkout Process
- [ ] Payment with Midtrans
- [ ] Order History
- [ ] Admin Dashboard

## 🐛 Troubleshooting

**Gambar produk tidak muncul?**
- Alpine.js harus load sebelum `app.js` dipanggil
- Pastikan `src/app.js` ada di akhir `<body>` (non-defer)
- Check browser console (F12) untuk JavaScript errors

**Database connection error?**
- Pastikan MySQL running di XAMPP
- Verify credentials di `koneksi.php`
- Check database & table sudah created

**Login tidak bekerja?**
- Pastikan `register` table ada di database `brewspace`
- Test user credentials: username=`testuser`, password=`password`
- Check PHP error logs di XAMPP

## 📞 Support

Untuk issues & feature requests, buat issue di GitHub repository ini.

## 📄 License

MIT License - feel free to use for personal & commercial projects

---

Made with ☕ by barrujamisrg
