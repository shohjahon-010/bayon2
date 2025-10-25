function closeSideAnimation() {
  const animation = document.getElementById("sideAnimation")
  if (animation) {
    animation.style.display = "none"
  }
}

// Sample Books Database
const booksDatabase = [
  {
    id: 1,
    title: "Alisher Navoi - Hayoti va Ijodiyoti",
    author: "Abdulla Qahhor",
    category: "Adabiyot",
    price: 45000,
    rating: 5,
    reviews: 128,
    image: "📚",
    description: "Alisher Navoi haqida chuqur tahlil va uning ijodiy merosining tavsifi.",
    pages: 320,
    year: 2020,
    publisher: "Bayon Nashriyoti",
  },
  {
    id: 2,
    title: "Artificial Intelligence Asoslari",
    author: "Andrew Ng",
    category: "Ilm",
    price: 85000,
    rating: 4.5,
    reviews: 256,
    image: "🤖",
    description: "AI va machine learning haqida to'liq qo'llanma.",
    pages: 450,
    year: 2021,
    publisher: "Tech Publishers",
  },
  {
    id: 3,
    title: "Uzbekiston Tarixining Asoslari",
    author: "Miroj Abdullayev",
    category: "Tarix",
    price: 55000,
    rating: 4.8,
    reviews: 189,
    image: "🏛️",
    description: "Qadimiy zamondan bugungi kunga qadar Uzbekiston tarixining to'liq tavsifi.",
    pages: 380,
    year: 2019,
    publisher: "Sharq Nashriyoti",
  },
  {
    id: 4,
    title: "Biznesni Boshqarish Asoslari",
    author: "Peter Drucker",
    category: "Biznes",
    price: 65000,
    rating: 4.7,
    reviews: 342,
    image: "💼",
    description: "Muvaffaqiyatli biznes boshqarish uchun zarur bilimlar.",
    pages: 400,
    year: 2020,
    publisher: "Business Academy",
  },
  {
    id: 5,
    title: "Sog'liq va Fitness Qo'llanmasi",
    author: "Dr. Sarah Johnson",
    category: "Sog'liq",
    price: 35000,
    rating: 4.6,
    reviews: 215,
    image: "❤️",
    description: "Sog'lom hayot uchun to'liq qo'llanma va maslahatlar.",
    pages: 280,
    year: 2021,
    publisher: "Health Publishers",
  },
  {
    id: 6,
    title: "Bolalar Uchun Sehrli Hikoyalar",
    author: "Zulfiya Qodirova",
    category: "Bolalar",
    price: 25000,
    rating: 4.9,
    reviews: 456,
    image: "🎨",
    description: "Bolalar uchun qiziqarli va o'qituvchi hikoyalar to'plami.",
    pages: 150,
    year: 2022,
    publisher: "Kids Publishers",
  },
  {
    id: 7,
    title: "Python Dasturlash Asoslari",
    author: "Guido van Rossum",
    category: "Ilm",
    price: 75000,
    rating: 4.8,
    reviews: 523,
    image: "🐍",
    description: "Python dasturlash tilini o'rganish uchun to'liq qo'llanma.",
    pages: 520,
    year: 2021,
    publisher: "Code Academy",
  },
  {
    id: 8,
    title: "Dunyoning Eng Yaxshi Kitoblari",
    author: "Various Authors",
    category: "Adabiyot",
    price: 95000,
    rating: 5,
    reviews: 789,
    image: "📖",
    description: "Dunyoning eng mashhur va yaxshi kitoblarining to'plami.",
    pages: 600,
    year: 2020,
    publisher: "World Publishers",
  },
  {
    id: 9,
    title: "O'zbek Tilining Tarixiy Rivojlanishi",
    author: "Shukur Kholmirzayev",
    category: "Adabiyot",
    price: 48000,
    rating: 4.7,
    reviews: 134,
    image: "📕",
    description: "O'zbek tilining qadimiy zamondan bugungi kunga qadar rivojlanishi.",
    pages: 350,
    year: 2021,
    publisher: "Bayon Nashriyoti",
  },
  {
    id: 10,
    title: "Quantum Computing Kirish",
    author: "Isaac Chuang",
    category: "Ilm",
    price: 95000,
    rating: 4.6,
    reviews: 178,
    image: "⚛️",
    description: "Kvant hisoblashining asosiy tushunchalarini o'rganish.",
    pages: 480,
    year: 2022,
    publisher: "Tech Publishers",
  },
  {
    id: 11,
    title: "Temur Devonining Tarixiy Ahamiyati",
    author: "Bartold Vasiliy",
    category: "Tarix",
    price: 62000,
    rating: 4.9,
    reviews: 267,
    image: "🏰",
    description: "Temur Devonining siyosiy va ijtimoiy ahamiyati.",
    pages: 420,
    year: 2020,
    publisher: "Sharq Nashriyoti",
  },
  {
    id: 12,
    title: "Startup Yaratish va Rivojlantirish",
    author: "Eric Ries",
    category: "Biznes",
    price: 72000,
    rating: 4.8,
    reviews: 445,
    image: "🚀",
    description: "Yangi biznes loyihalarini yaratish va rivojlantirishning sirlari.",
    pages: 410,
    year: 2021,
    publisher: "Business Academy",
  },
  {
    id: 13,
    title: "Yoga va Meditatsiya Asoslari",
    author: "B.K.S. Iyengar",
    category: "Sog'liq",
    price: 42000,
    rating: 4.7,
    reviews: 289,
    image: "🧘",
    description: "Yoga va meditatsiya orqali ruhiy va jismoniy sog'liqni saqlash.",
    pages: 320,
    year: 2021,
    publisher: "Health Publishers",
  },
  {
    id: 14,
    title: "Bolalar Uchun Matematika Oyunlari",
    author: "Martin Gardner",
    category: "Bolalar",
    price: 28000,
    rating: 4.8,
    reviews: 512,
    image: "🎲",
    description: "Bolalar uchun matematikani o'rganishni qiziqarli qiluvchi oyunlar.",
    pages: 200,
    year: 2022,
    publisher: "Kids Publishers",
  },
  {
    id: 15,
    title: "JavaScript Dasturlash Mukammali Qo'llanma",
    author: "Kyle Simpson",
    category: "Ilm",
    price: 82000,
    rating: 4.9,
    reviews: 634,
    image: "⚙️",
    description: "JavaScript dasturlash tilining barcha jihatlari.",
    pages: 550,
    year: 2022,
    publisher: "Code Academy",
  },
  {
    id: 16,
    title: "Abdulla Qahhor - Ijodiy Merosi",
    author: "Miroj Abdullayev",
    category: "Adabiyot",
    price: 51000,
    rating: 4.6,
    reviews: 156,
    image: "📗",
    description: "Abdulla Qahhor ijodiyotining chuqur tahlili.",
    pages: 380,
    year: 2020,
    publisher: "Bayon Nashriyoti",
  },
  {
    id: 17,
    title: "Biotexnologiya va Genetika",
    author: "James Watson",
    category: "Ilm",
    price: 88000,
    rating: 4.7,
    reviews: 201,
    image: "🧬",
    description: "Biotexnologiya va genetikaning zamonaviy rivojlanishi.",
    pages: 490,
    year: 2021,
    publisher: "Tech Publishers",
  },
  {
    id: 18,
    title: "Samarqand va Buxoro Tarixlari",
    author: "Yuri Bregel",
    category: "Tarix",
    price: 58000,
    rating: 4.8,
    reviews: 298,
    image: "🕌",
    description: "Samarqand va Buxoro shaharlarining boy tarixlari.",
    pages: 440,
    year: 2020,
    publisher: "Sharq Nashriyoti",
  },
  {
    id: 19,
    title: "Marketing Strategiyalari XXI Asrda",
    author: "Philip Kotler",
    category: "Biznes",
    price: 68000,
    rating: 4.7,
    reviews: 378,
    image: "📊",
    description: "Zamonaviy marketing strategiyalari va ularning qo'llanilishi.",
    pages: 420,
    year: 2021,
    publisher: "Business Academy",
  },
  {
    id: 20,
    title: "Oila Sog'ligini Saqlash",
    author: "Dr. Fatima Aliyeva",
    category: "Sog'liq",
    price: 38000,
    rating: 4.6,
    reviews: 267,
    image: "👨‍👩‍👧‍👦",
    description: "Oila a'zolarining sog'ligini saqlash va profilaktika.",
    pages: 300,
    year: 2021,
    publisher: "Health Publishers",
  },
  {
    id: 21,
    title: "Bolalar Uchun Tabiiy Fanlar",
    author: "Carl Sagan",
    category: "Bolalar",
    price: 32000,
    rating: 4.9,
    reviews: 478,
    image: "🌍",
    description: "Bolalar uchun tabiiy fanlarni qiziqarli tarzda o'rganish.",
    pages: 280,
    year: 2022,
    publisher: "Kids Publishers",
  },
  {
    id: 22,
    title: "Web Dizayn va UX Asoslari",
    author: "Don Norman",
    category: "Ilm",
    price: 79000,
    rating: 4.8,
    reviews: 567,
    image: "🎨",
    description: "Web dizayn va foydalanuvchi tajribasining asosiy qoidalari.",
    pages: 480,
    year: 2021,
    publisher: "Code Academy",
  },
  {
    id: 23,
    title: "Mirza Bedil - Falsafiy Shiirlari",
    author: "Abdulla Qahhor",
    category: "Adabiyot",
    price: 49000,
    rating: 4.7,
    reviews: 189,
    image: "📘",
    description: "Mirza Bedil falsafiy shiirlari va ularning tahlili.",
    pages: 360,
    year: 2020,
    publisher: "Bayon Nashriyoti",
  },
  {
    id: 24,
    title: "Kosmologiya va Koinot Tarixlari",
    author: "Stephen Hawking",
    category: "Ilm",
    price: 91000,
    rating: 4.9,
    reviews: 723,
    image: "🌌",
    description: "Koinotning rivojlanishi va kosmologiyaning asosiy qoidalari.",
    pages: 520,
    year: 2021,
    publisher: "Tech Publishers",
  },
  {
    id: 25,
    title: "Xiva Xonligining Siyosiy Tarixlari",
    author: "Vasily Bartold",
    category: "Tarix",
    price: 60000,
    rating: 4.8,
    reviews: 234,
    image: "👑",
    description: "Xiva Xonligining siyosiy va ijtimoiy tarixlari.",
    pages: 400,
    year: 2020,
    publisher: "Sharq Nashriyoti",
  },
  {
    id: 26,
    title: "Raqamli Marketing Inqilobi",
    author: "Seth Godin",
    category: "Biznes",
    price: 70000,
    rating: 4.7,
    reviews: 412,
    image: "💻",
    description: "Raqamli marketingning yangi usullari va strategiyalari.",
    pages: 430,
    year: 2021,
    publisher: "Business Academy",
  },
  {
    id: 27,
    title: "Nutrisiya va Oziq-Ovqat Xavfsizligi",
    author: "Dr. Walter Willett",
    category: "Sog'liq",
    price: 40000,
    rating: 4.6,
    reviews: 301,
    image: "🥗",
    description: "To'g'ri nutrisiya va oziq-ovqat xavfsizligining ahamiyati.",
    pages: 340,
    year: 2021,
    publisher: "Health Publishers",
  },
  {
    id: 28,
    title: "Bolalar Uchun Tarix Oyunlari",
    author: "Usborne",
    category: "Bolalar",
    price: 30000,
    rating: 4.8,
    reviews: 445,
    image: "🎭",
    description: "Bolalar uchun tarixni o'rganishni qiziqarli qiluvchi oyunlar.",
    pages: 220,
    year: 2022,
    publisher: "Kids Publishers",
  },
  {
    id: 29,
    title: "React.js Mukammali Qo'llanma",
    author: "Dan Abramov",
    category: "Ilm",
    price: 84000,
    rating: 4.9,
    reviews: 612,
    image: "⚛️",
    description: "React.js framework-ning barcha jihatlari va best practices.",
    pages: 510,
    year: 2022,
    publisher: "Code Academy",
  },
  {
    id: 30,
    title: "Hafiz Abdulla - Shiirlari va Asarlari",
    author: "Miroj Abdullayev",
    category: "Adabiyot",
    price: 46000,
    rating: 4.7,
    reviews: 167,
    image: "📙",
    description: "Hafiz Abdulla shiirlari va asarlarining to'liq to'plami.",
    pages: 370,
    year: 2020,
    publisher: "Bayon Nashriyoti",
  },
  {
    id: 31,
    title: "Nanotehnologiya va Kelajak",
    author: "Eric Drexler",
    category: "Ilm",
    price: 89000,
    rating: 4.8,
    reviews: 289,
    image: "🔬",
    description: "Nanotehnologiyaning rivojlanishi va kelajakdagi imkoniyatlari.",
    pages: 500,
    year: 2021,
    publisher: "Tech Publishers",
  },
  {
    id: 32,
    title: "Qo'qon Xonligining Tarixlari",
    author: "Yuri Bregel",
    category: "Tarix",
    price: 57000,
    rating: 4.8,
    reviews: 212,
    image: "🏯",
    description: "Qo'qon Xonligining siyosiy va ijtimoiy tarixlari.",
    pages: 390,
    year: 2020,
    publisher: "Sharq Nashriyoti",
  },
  {
    id: 33,
    title: "E-Commerce Biznesini Boshqarish",
    author: "Jeff Bezos",
    category: "Biznes",
    price: 73000,
    rating: 4.7,
    reviews: 389,
    image: "🛍️",
    description: "E-commerce biznesini muvaffaqiyatli boshqarish usullari.",
    pages: 440,
    year: 2021,
    publisher: "Business Academy",
  },
  {
    id: 34,
    title: "Psixologiya va Ruhiy Sog'liq",
    author: "Dr. Mihaly Csikszentmihalyi",
    category: "Sog'liq",
    price: 41000,
    rating: 4.6,
    reviews: 334,
    image: "🧠",
    description: "Psixologiya va ruhiy sog'liqni saqlashning usullari.",
    pages: 360,
    year: 2021,
    publisher: "Health Publishers",
  },
  {
    id: 35,
    title: "Bolalar Uchun Ilm Eksperimenti",
    author: "Steve Spangler",
    category: "Bolalar",
    price: 29000,
    rating: 4.9,
    reviews: 523,
    image: "🧪",
    description: "Bolalar uchun qiziqarli ilmiy eksperimentlar.",
    pages: 240,
    year: 2022,
    publisher: "Kids Publishers",
  },
  {
    id: 36,
    title: "Node.js va Express.js Qo'llanma",
    author: "Wes Bos",
    category: "Ilm",
    price: 81000,
    rating: 4.8,
    reviews: 589,
    image: "🖥️",
    description: "Node.js va Express.js orqali backend dasturlash.",
    pages: 490,
    year: 2022,
    publisher: "Code Academy",
  },
  {
    id: 37,
    title: "Cho'lpon - Shiirlari va Asarlari",
    author: "Abdulla Qahhor",
    category: "Adabiyot",
    price: 47000,
    rating: 4.7,
    reviews: 145,
    image: "📔",
    description: "Cho'lpon shiirlari va asarlarining to'liq to'plami.",
    pages: 350,
    year: 2020,
    publisher: "Bayon Nashriyoti",
  },
  {
    id: 38,
    title: "Arifmetika va Raqamlar Nazariyasi",
    author: "Carl Friedrich Gauss",
    category: "Ilm",
    price: 76000,
    rating: 4.7,
    reviews: 267,
    image: "🔢",
    description: "Arifmetika va raqamlar nazariyasining asosiy qoidalari.",
    pages: 420,
    year: 2021,
    publisher: "Tech Publishers",
  },
  {
    id: 39,
    title: "Bukhara Emirligining Tarixlari",
    author: "Bartold Vasiliy",
    category: "Tarix",
    price: 59000,
    rating: 4.8,
    reviews: 256,
    image: "🏛️",
    description: "Bukhara Emirligining siyosiy va ijtimoiy tarixlari.",
    pages: 410,
    year: 2020,
    publisher: "Sharq Nashriyoti",
  },
  {
    id: 40,
    title: "Korporativ Strategiya va Raqobat",
    author: "Michael Porter",
    category: "Biznes",
    price: 71000,
    rating: 4.7,
    reviews: 401,
    image: "📈",
    description: "Korporativ strategiya va raqobatda yutish usullari.",
    pages: 450,
    year: 2021,
    publisher: "Business Academy",
  },
  {
    id: 41,
    title: "Uyqu va Istirohat Tibbiyoti",
    author: "Dr. Matthew Walker",
    category: "Sog'liq",
    price: 39000,
    rating: 4.6,
    reviews: 289,
    image: "😴",
    description: "Sog'lom uyqu va istirohatning ahamiyati.",
    pages: 320,
    year: 2021,
    publisher: "Health Publishers",
  },
  {
    id: 42,
    title: "Bolalar Uchun Astronomiya",
    author: "Neil deGrasse Tyson",
    category: "Bolalar",
    price: 31000,
    rating: 4.8,
    reviews: 467,
    image: "🌟",
    description: "Bolalar uchun kosmosni o'rganishni qiziqarli qiluvchi kitob.",
    pages: 260,
    year: 2022,
    publisher: "Kids Publishers",
  },
  {
    id: 43,
    title: "Database Dizayn va SQL",
    author: "C.J. Date",
    category: "Ilm",
    price: 83000,
    rating: 4.8,
    reviews: 534,
    image: "🗄️",
    description: "Database dizayn va SQL dasturlashning asosiy qoidalari.",
    pages: 500,
    year: 2021,
    publisher: "Code Academy",
  },
  {
    id: 44,
    title: "Fitrat - Shiirlari va Asarlari",
    author: "Miroj Abdullayev",
    category: "Adabiyot",
    price: 50000,
    rating: 4.7,
    reviews: 178,
    image: "📓",
    description: "Fitrat shiirlari va asarlarining to'liq to'plami.",
    pages: 380,
    year: 2020,
    publisher: "Bayon Nashriyoti",
  },
  {
    id: 45,
    title: "Fizika va Koinot Qonunlari",
    author: "Richard Feynman",
    category: "Ilm",
    price: 87000,
    rating: 4.9,
    reviews: 678,
    image: "⚡",
    description: "Fizika va koinot qonunlarining asosiy tushunchalar.",
    pages: 530,
    year: 2021,
    publisher: "Tech Publishers",
  },
  {
    id: 46,
    title: "Tashkent Shaharining Tarixlari",
    author: "Yuri Bregel",
    category: "Tarix",
    price: 56000,
    rating: 4.8,
    reviews: 234,
    image: "🏙️",
    description: "Tashkent shaharining boy tarixlari va rivojlanishi.",
    pages: 400,
    year: 2020,
    publisher: "Sharq Nashriyoti",
  },
  {
    id: 47,
    title: "Innovatsiya va Ijodiy Fikrlash",
    author: "Clayton Christensen",
    category: "Biznes",
    price: 69000,
    rating: 4.7,
    reviews: 378,
    image: "💡",
    description: "Innovatsiya va ijodiy fikrlashning ahamiyati biznesda.",
    pages: 420,
    year: 2021,
    publisher: "Business Academy",
  },
  {
    id: 48,
    title: "Stressni Boshqarish va Relaksatsiya",
    author: "Dr. Herbert Benson",
    category: "Sog'liq",
    price: 37000,
    rating: 4.6,
    reviews: 312,
    image: "🧘‍♀️",
    description: "Stressni boshqarish va relaksatsiya usullari.",
    pages: 300,
    year: 2021,
    publisher: "Health Publishers",
  },
  {
    id: 49,
    title: "Bolalar Uchun Geografiya",
    author: "National Geographic",
    category: "Bolalar",
    price: 33000,
    rating: 4.9,
    reviews: 489,
    image: "🗺️",
    description: "Bolalar uchun dunyoning geografiyasini o'rganish.",
    pages: 270,
    year: 2022,
    publisher: "Kids Publishers",
  },
  {
    id: 50,
    title: "Cloud Computing va AWS",
    author: "Jeff Barr",
    category: "Ilm",
    price: 86000,
    rating: 4.8,
    reviews: 612,
    image: "☁️",
    description: "Cloud computing va AWS platformasining asosiy qoidalari.",
    pages: 510,
    year: 2022,
    publisher: "Code Academy",
  },
]

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.getElementById("hamburger")
  const navMenu = document.getElementById("nav-menu")

  if (hamburger) {
    hamburger.addEventListener("click", () => {
      hamburger.classList.toggle("active")
      navMenu.classList.toggle("active")
    })

    // Close menu when a link is clicked
    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        hamburger.classList.remove("active")
        navMenu.classList.remove("active")
      })
    })
  }

  loadCart()
  loadWishlist()
  updateBadges()

  // Load featured books on homepage
  if (document.getElementById("featured-books")) {
    displayFeaturedBooks()
  }

  // Load catalog books
  if (document.getElementById("catalog-books")) {
    displayCatalogBooks()
  }

  // Load cart items
  if (document.getElementById("cart-content")) {
    displayCart()
  }

  // Load wishlist
  if (document.getElementById("wishlist-books")) {
    displayWishlist()
  }

  // Load account data
  if (document.getElementById("profile-tab")) {
    loadAccountData()
  }
})

// Cart Management
let cart = []
let wishlist = []

function loadCart() {
  const savedCart = localStorage.getItem("cart")
  cart = savedCart ? JSON.parse(savedCart) : []
}

function loadWishlist() {
  const savedWishlist = localStorage.getItem("wishlist")
  wishlist = savedWishlist ? JSON.parse(savedWishlist) : []
}

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart))
  updateBadges()
}

function saveWishlist() {
  localStorage.setItem("wishlist", JSON.stringify(wishlist))
  updateBadges()
}

function updateBadges() {
  const cartBadges = document.querySelectorAll("#cart-count")
  const wishlistBadges = document.querySelectorAll("#wishlist-count")

  cartBadges.forEach((badge) => (badge.textContent = cart.length))
  wishlistBadges.forEach((badge) => (badge.textContent = wishlist.length))
}

function addToCart(bookId) {
  const book = booksDatabase.find((b) => b.id === bookId)
  const existingItem = cart.find((item) => item.id === bookId)

  if (existingItem) {
    existingItem.quantity += 1
  } else {
    cart.push({ ...book, quantity: 1 })
  }

  saveCart()
  alert(book.title + " savatga qo'shildi!")
}

function removeFromCart(bookId) {
  cart = cart.filter((item) => item.id !== bookId)
  saveCart()
  displayCart()
}

function updateQuantity(bookId, quantity) {
  const item = cart.find((item) => item.id === bookId)
  if (item) {
    item.quantity = Math.max(1, quantity)
    saveCart()
    displayCart()
  }
}

function addToWishlist(bookId) {
  const book = booksDatabase.find((b) => b.id === bookId)
  const exists = wishlist.find((item) => item.id === bookId)

  if (exists) {
    wishlist = wishlist.filter((item) => item.id !== bookId)
  } else {
    wishlist.push(book)
  }

  saveWishlist()
  updateWishlistButtons()
}

function updateWishlistButtons() {
  document.querySelectorAll(".wishlist-icon").forEach((btn) => {
    const bookId = Number.parseInt(btn.dataset.bookId)
    if (wishlist.find((item) => item.id === bookId)) {
      btn.classList.add("active")
      btn.textContent = "❤️"
    } else {
      btn.classList.remove("active")
      btn.textContent = "♡"
    }
  })
}

// Display Functions
function displayFeaturedBooks() {
  const container = document.getElementById("featured-books")
  const featured = booksDatabase.slice(0, 20)

  container.innerHTML = featured.map((book) => createBookCard(book)).join("")
  updateWishlistButtons()
}

function displayCatalogBooks() {
  const container = document.getElementById("catalog-books")
  container.innerHTML = booksDatabase.map((book) => createBookCard(book)).join("")
  updateWishlistButtons()
}

function createBookCard(book) {
  const isInWishlist = wishlist.find((item) => item.id === book.id)
  return `
        <div class="book-card" onclick="goToBookDetail(${book.id})">
            <div class="book-image">
                ${book.image}
                <button class="wishlist-icon ${isInWishlist ? "active" : ""}" 
                        data-book-id="${book.id}"
                        onclick="event.stopPropagation(); addToWishlist(${book.id})">
                    ${isInWishlist ? "❤️" : "♡"}
                </button>
            </div>
            <div class="book-info">
                <div class="book-title">${book.title}</div>
                <div class="book-author">${book.author}</div>
                <div class="book-rating">⭐ ${book.rating} (${book.reviews} sharhlar)</div>
                <div class="book-price">${book.price.toLocaleString()} so'm</div>
                <div class="book-actions">
                    <button class="add-to-cart-btn" onclick="event.stopPropagation(); addToCart(${book.id})">
                        Savatga Qo'sh
                    </button>
                </div>
            </div>
        </div>
    `
}

function goToBookDetail(bookId) {
  localStorage.setItem("selectedBookId", bookId)
  window.location.href = "book-detail.html"
}

function displayCart() {
  const container = document.getElementById("cart-content")

  if (cart.length === 0) {
    container.innerHTML = `
            <div style="text-align: center; padding: 2rem;">
                <p style="font-size: 1.2rem; color: var(--text-light);">Savat bo'sh</p>
                <a href="catalog.html" class="btn btn-primary" style="margin-top: 1rem;">Katalogga O'tish</a>
            </div>
        `
    return
  }

  let total = 0
  const itemsHTML = cart
    .map((item) => {
      const itemTotal = item.price * item.quantity
      total += itemTotal
      return `
            <div class="cart-item">
                <div class="cart-item-image">${item.image}</div>
                <div class="cart-item-details">
                    <h3>${item.title}</h3>
                    <p>${item.author}</p>
                </div>
                <div class="cart-item-quantity">
                    <button onclick="updateQuantity(${item.id}, ${item.quantity - 1})">-</button>
                    <input type="number" value="${item.quantity}" readonly>
                    <button onclick="updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
                </div>
                <div class="cart-item-price">
                    <div class="price">${itemTotal.toLocaleString()} so'm</div>
                    <button class="cart-item-remove" onclick="removeFromCart(${item.id})">O'chirish</button>
                </div>
            </div>
        `
    })
    .join("")

  const discount = Math.floor(total * 0.05)
  const finalTotal = total - discount

  container.innerHTML = `
        ${itemsHTML}
        <div class="cart-summary">
            <div class="summary-row">
                <span>Jami:</span>
                <span>${total.toLocaleString()} so'm</span>
            </div>
            <div class="summary-row">
                <span>Chegirma (5%):</span>
                <span>-${discount.toLocaleString()} so'm</span>
            </div>
            <div class="summary-row total">
                <span>Jami To'lov:</span>
                <span>${finalTotal.toLocaleString()} so'm</span>
            </div>
            <a href="checkout.html" class="checkout-btn">To'lovga O'tish</a>
        </div>
    `
}

function displayWishlist() {
  const container = document.getElementById("wishlist-books")

  if (wishlist.length === 0) {
    container.innerHTML = `
            <div style="text-align: center; padding: 2rem; grid-column: 1/-1;">
                <p style="font-size: 1.2rem; color: var(--text-light);">Sevimli kitoblar yo'q</p>
                <a href="catalog.html" class="btn btn-primary" style="margin-top: 1rem;">Katalogga O'tish</a>
            </div>
        `
    return
  }

  container.innerHTML = wishlist.map((book) => createBookCard(book)).join("")
  updateWishlistButtons()
}

// Filtering
function applyFilters() {
  const searchInput = document.getElementById("search-input")?.value.toLowerCase() || ""
  const priceRange = document.getElementById("price-range")?.value || 500000
  const categoryCheckboxes = document.querySelectorAll('.filter-group input[type="checkbox"]:checked')
  const selectedCategories = Array.from(categoryCheckboxes).map((cb) => cb.value)

  const filtered = booksDatabase.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(searchInput) || book.author.toLowerCase().includes(searchInput)
    const matchesPrice = book.price <= priceRange
    const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(book.category)

    return matchesSearch && matchesPrice && matchesCategory
  })

  const container = document.getElementById("catalog-books")
  if (container) {
    container.innerHTML = filtered.map((book) => createBookCard(book)).join("")
    updateWishlistButtons()
  }

  // Update price display
  const priceValue = document.getElementById("price-value")
  if (priceValue) {
    priceValue.textContent = priceRange
  }
}

function resetFilters() {
  document.querySelectorAll('.filter-group input[type="checkbox"]').forEach((cb) => (cb.checked = false))
  document.getElementById("price-range").value = 500000
  document.getElementById("search-input").value = ""
  applyFilters()
}

function filterByCategory(category) {
  window.location.href = "catalog.html"
  setTimeout(() => {
    const checkbox = Array.from(document.querySelectorAll('.filter-group input[type="checkbox"]')).find(
      (cb) => cb.value === category,
    )
    if (checkbox) {
      checkbox.checked = true
      applyFilters()
    }
  }, 100)
}

// Book Detail
function displayBookDetail() {
  const bookId = Number.parseInt(localStorage.getItem("selectedBookId"))
  const book = booksDatabase.find((b) => b.id === bookId)

  if (!book) return

  const container = document.getElementById("book-detail")
  const isInWishlist = wishlist.find((item) => item.id === book.id)

  container.innerHTML = `
        <div class="book-detail-image">${book.image}</div>
        <div class="book-detail-info">
            <h1>${book.title}</h1>
            <div class="author">${book.author}</div>
            <div class="rating">⭐ ${book.rating} (${book.reviews} sharhlar)</div>
            <div class="price">${book.price.toLocaleString()} so'm</div>
            <div class="description">${book.description}</div>
            <div class="book-detail-actions">
                <button class="add-btn" onclick="addToCart(${book.id})">Savatga Qo'shish</button>
                <button class="wishlist-btn" onclick="addToWishlist(${book.id})">
                    ${isInWishlist ? "Sevimlilardan O'chirish" : "Sevimli Qo'shish"}
                </button>
            </div>
            <div class="book-specs">
                <div class="spec-row">
                    <span>Muallif:</span>
                    <span>${book.author}</span>
                </div>
                <div class="spec-row">
                    <span>Nashriyot:</span>
                    <span>${book.publisher}</span>
                </div>
                <div class="spec-row">
                    <span>Sahifalar:</span>
                    <span>${book.pages}</span>
                </div>
                <div class="spec-row">
                    <span>Nashr Yili:</span>
                    <span>${book.year}</span>
                </div>
                <div class="spec-row">
                    <span>Kategoriya:</span>
                    <span>${book.category}</span>
                </div>
            </div>
        </div>
    `

  // Load related books
  const relatedBooks = booksDatabase.filter((b) => b.category === book.category && b.id !== book.id)
  const relatedContainer = document.getElementById("related-books")
  if (relatedContainer) {
    relatedContainer.innerHTML = relatedBooks.map((b) => createBookCard(b)).join("")
    updateWishlistButtons()
  }
}

// Reviews
function addReview(event) {
  event.preventDefault()
  alert("Sharh qo'shildi! Rahmat!")
  event.target.reset()
}

// Checkout
function processCheckout(event) {
  event.preventDefault()
  alert("Buyurtma muvaffaqiyatli qabul qilindi! Tez orada siz bilan bog'lanamiz.")
  cart = []
  saveCart()
  window.location.href = "index.html"
}

// Account
function showTab(tabName) {
  document.querySelectorAll(".tab-content").forEach((tab) => tab.classList.remove("active"))
  document.querySelectorAll(".account-menu a").forEach((link) => link.classList.remove("active"))

  document.getElementById(tabName + "-tab").classList.add("active")
  event.target.classList.add("active")
}

function loadAccountData() {
  const userData = JSON.parse(localStorage.getItem("userData")) || {
    name: "Foydalanuvchi",
    email: "user@example.com",
    phone: "+998 90 123 45 67",
    address: "Tashkent",
  }

  document.getElementById("user-name").textContent = userData.name
  document.getElementById("profile-name").value = userData.name
  document.getElementById("profile-email").value = userData.email
  document.getElementById("profile-phone").value = userData.phone
  document.getElementById("profile-address").value = userData.address
}

function updateProfile(event) {
  event.preventDefault()
  const userData = {
    name: document.getElementById("profile-name").value,
    email: document.getElementById("profile-email").value,
    phone: document.getElementById("profile-phone").value,
    address: document.getElementById("profile-address").value,
  }
  localStorage.setItem("userData", JSON.stringify(userData))
  alert("Profil yangilandi!")
}

function logout() {
  localStorage.removeItem("userData")
  window.location.href = "index.html"
}

// Newsletter
function subscribeNewsletter(event) {
  event.preventDefault()
  alert("Obuna bo'lganingiz uchun rahmat!")
  event.target.reset()
}

// Contact
function sendMessage(event) {
  event.preventDefault()
  alert("Xabar yuborildi! Tez orada javob beramiz.")
  event.target.reset()
}

// Load book detail on page load
if (document.getElementById("book-detail")) {
  displayBookDetail()
}
