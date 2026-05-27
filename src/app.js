const setupAlpine = () => {
  Alpine.data("products", () => ({
    activeItem: null,
    items: [
      {
        id: 1,
        name: "Robusta Brazil",
        img: "1.jpg",
        price: 20000,
        description:
          "Nikmati sensasi kopi klasik dengan karakter body yang tebal dan tingkat keasaman rendah, menjadikannya pilihan sempurna untuk membakar semangat harimu. ",
      },
      {
        id: 2,
        name: "Arabica Blend",
        img: "2.jpg",
        price: 25000,
        description:
          "Racikan seimbang dari biji kopi Arabika pilihan. Memiliki perpaduan rasa yang lembut dengan sentuhan rasa manis karamel di akhir regukan. Cocok dinikmati di sore hari saat bersantai atau menemani waktu produktifmu.",
      },
      {
        id: 3,
        name: "Primo Passo",
        img: "3.jpg",
        price: 30000,
        description:
          "Dibuat khusus bagi pencinta kopi susu maupun espresso murni, house blend ini menawarkan aroma floral yang wangi dan body yang halus.",
      },
      {
        id: 4,
        name: "Aceh Gayo",
        img: "4.jpg",
        price: 35000,
        description:
          "Kopi legendaris dari dataran tinggi Gayo yang mendunia. Dikenal dengan aromanya yang sangat harum, kopi ini memiliki keasaman bersih dengan sentuhan rasa manis alami menyerupai gula aren.",
      },
      {
        id: 5,
        name: "Sumatra Mandheling",
        img: "5.jpg",
        price: 40000,
        description:
          "Kopi dengan cita rasa paling berkarakter dan berani. Menghadirkan kombinasi unik antara rasa herbal alami. Body-nya yang sangat tebal memberikan kepuasan maksimal di setiap sesapan.",
      },
    ],
  }));

  Alpine.store("cart", {
    items: [],
    total: 0,
    quantity: 0,
    add(newItem) {
      const cartItem = this.items.find((item) => item.id === newItem.id);

      if (!cartItem) {
        this.items.push({ ...newItem, quantity: 1, total: newItem.price });
        this.quantity++;
        this.total += newItem.price;
      } else {
        this.items = this.items.map((item) => {
          if (item.id !== newItem.id) {
            return item;
          } else {
            item.quantity++;
            item.total = item.price * item.quantity;
            this.quantity++;
            this.total += item.price;
            return item;
          }
        });
      }
    },
    remove(id) {
      const cartItem = this.items.find((item) => item.id === id);

      if (cartItem.quantity > 1) {
        this.items = this.items.map((item) => {
          if (item.id !== id) {
            return item;
          } else {
            item.quantity--;
            item.total = item.price * item.quantity;
            this.quantity--;
            this.total -= item.price;
            return item;
          }
        });
      } else if (cartItem.quantity === 1) {
        this.items = this.items.filter((item) => item.id !== id);
        this.quantity--;
        this.total -= cartItem.price;
      }
    },
  });
};

// Tunggu Alpine siap dengan event listener yang reliable
if (window.Alpine && window.Alpine.onready) {
  window.Alpine.onready(() => {
    setupAlpine();
  });
} else if (window.Alpine) {
  setupAlpine();
} else {
  // Fallback: polling untuk Alpine
  const checkAlpineReady = () => {
    if (!window.Alpine) {
      setTimeout(checkAlpineReady, 100);
      return;
    }
    setupAlpine();
  };
  checkAlpineReady();
}

const checkoutButton = document.querySelector(".checkout-button");
if (checkoutButton) checkoutButton.disabled = true;

const form = document.querySelector("#checkoutForm");
if (form) form.addEventListener("keyup", function () {
  for (let i = 0; i < form.elements.length; i++) {
    if (form.elements[i].value.length !== 0) {
      checkoutButton.classList.remove("disabled");
      checkoutButton.classList.add("disabled");
    } else {
      return false;
    }
  }
  checkoutButton.disabled = false;
  checkoutButton.classList.remove("disabled");
});

checkoutButton.addEventListener("click", async function (e) {
  e.preventDefault();
  const formData = new FormData(form);
  const data = new URLSearchParams(formData);
  const objData = Object.fromEntries(data);

  try {
    const response = await fetch("php/brewOrder.php", {
      method: "POST",
      body: data,
    });
    const token = await response.text();
    window.snap.pay(token);
  } catch (err) {
    console.log(err.message);
  }
});

const formatMessage = (obj) => {
  return `Data Customer
  Nama: ${obj.name}
  Email: ${obj.email}
  No HP: ${obj.phone}
Data Pesanan
  ${JSON.parse(obj.items).map((item) => `${item.name} (${item.quantity} x ${rupiah(item.total)}) \n`)}
TOTAL: ${rupiah(obj.total)}
Terima Kasih.`;
};

const rupiah = (number) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(number);
};
