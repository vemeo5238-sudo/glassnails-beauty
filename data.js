/* =========================================================
   GLASS NAILS PMU — TOÀN BỘ NỘI DUNG CÓ THỂ SỬA Ở ĐÂY
   (Địa chỉ, điện thoại, giá, khuyến mãi, đánh giá...)
   Những chỗ ghi "SỬA" là thông tin mẫu — thay bằng thông tin thật.
   ========================================================= */

const SALON = {
  name: "Glass Nails & Spa",
  tagline: "Nails · Lash · Wax · PMU",
  owner: "Stephen Chi Ly",
  founded: 2017,
  address: "1680 N College Ave, Ste 5, Fayetteville, AR 72703",
  phone: "(479) 444-7005",
  phoneRaw: "+14794447005",
  email: "",                                                   // SỬA: thêm email nếu có ("" = ẩn)
  mapQuery: "Glass Nails & Spa",
  hours: [                                                     // SỬA: điền giờ thật, ví dụ ["Monday – Saturday", "9:30 AM – 7:00 PM"],
    ["Opening hours", "Please call us"],
  ],
  social: {
    facebook: "https://www.facebook.com/search/top?q=Glass%20Nails%20%26%20Spa%20Fayetteville", // SỬA: thay bằng link trang Facebook thật
    instagram: "https://www.instagram.com/glass_nails_spa/",
    tiktok: "",
    yelp: "",
    google: "",
  },
};

/* Con số nổi bật — chỉ dùng thông tin thật */
const STATS = [
  { num: "2017", label: "Established" },
  { num: "4", label: "Specialties: Nails · Lash · Wax · PMU" },
  { num: "AR", label: "Proudly in Fayetteville" },
];

/* Ưu đãi phổ biến (trang chủ) — lấy từ menu thật của tiệm (giá tiền mặt) */
const POPULAR = [
  { name: "Volcano SPA Pedicure", price: "$70", desc: "5-step spa in a box, 4 hot stones massage, paraffin wax" },
  { name: "Rose SPA Pedicure", price: "$65", desc: "Rose petals & rose water to soothe and pamper" },
  { name: "Signature Glass Manicure", price: "$55", desc: "Our signature deluxe manicure" },
  { name: "Gel X Full Set", price: "$55", desc: "Soft gel extensions" },
  { name: "Acrylic Full Set", price: "$55", desc: "Classic acrylic enhancements" },
  { name: "Collagen Manicure", price: "$50", desc: "Deluxe hydrating manicure" },
  { name: "Detox SPA Pedicure", price: "$50", desc: "Charcoal sugar scrub, charcoal foot mask, hot lotion" },
];

/* Bảng giá đầy đủ — theo menu Pedicure & Manicure thật của tiệm.
   Giá là TIỀN MẶT; trả thẻ cộng 3%. Mục [tên, giá, mô tả, ảnh] — "ảnh" là đường dẫn file (vd "images/services/ten.webp")
   hoặc tên hình vẽ dùng tạm khi chưa có ảnh thật: stones snow citrus lotus foot rose volcano steam jar file drop bowl polish nail gem brush spark lash brow */
/* image: ảnh trên thẻ dịch vụ ở trang chủ (ảnh minh họa Unsplash, trừ PMU) — thay bằng ảnh thật của tiệm khi có, tỉ lệ 16:10 */
const MENU = [
  {
    id: "pedicure", title: "Pedicure", icon: "✦",
    image: "images/services/pedicure.webp",
    intro: "Luxury care · healthy feet · beautiful you. Every spa pedicure starts with our basic pedicure.",
    items: [
      ["Basic", "$35", "Nail shaping, cuticle removal, light callus removal, light foot massage, 2 hot towels, regular polish", "images/services/pedicure.webp"],
      ["Rocky SPA", "$45", "Basic pedicure + sugar scrub + 2 hot rocks", "images/services/pedi-addons.webp"],
      ["Sea-Side SPA", "$45", "Basic pedicure + peppermint sugar scrub + peppermint foot mask + cold lotion", "images/menu/mint.webp"],
      ["Tangerine Twist SPA", "$45", "Basic pedicure + orange sugar scrub + orange foot mask + orange lotion", "images/menu/orange.webp"],
      ["Detox SPA", "$50", "Basic pedicure + charcoal sugar scrub + charcoal foot mask + hot lotion", "images/menu/charcoal.webp"],
      ["Heel Treatment SPA", "$55", "Basic pedicure + special callus treatment, scrub, lotion and collagen sock", "images/menu/heel.webp"],
      ["Rose SPA", "$65", "Rose petals, rose water and rose-infused products to nourish, soothe and calm", "images/menu/rose.webp"],
      ["Volcano SPA", "$70", "Basic pedicure + callus removal, 5-step spa in a box with bubbling & fizzing, 4 hot stones massage, paraffin hot wax", "images/menu/spa-salt.webp"],
      ["Therapy SPA", "$90", "Relax with a hot wrap for headache relief", "images/menu/therapy.webp"],
    ],
  },
  {
    id: "pedi-addons", title: "Make Your Own Pedicure", short: "Pedicure Extras", icon: "✦",
    image: "images/services/pedi-addons.webp",
    intro: "Add any extra to your pedicure.",
    items: [
      ["Hot Stone", "$5", "", "images/services/pedi-addons.webp"],
      ["In-grown Check", "$5", "", "images/menu/toes-red.webp"],
      ["Extra Sugar Scrub", "$7", "", "images/menu/sugar-scrub.webp"],
      ["Extra Callus Removal", "$7", "", "images/menu/callus.webp"],
      ["Paraffin Hot Wax", "$8", "", "images/menu/paraffin.webp"],
      ["Soak Off / Remove", "$5+", "", "images/menu/pedi-tools.webp"],
      ["Extra Massage", "$10", "10 minutes", "images/menu/foot-massage.webp"],
      ["Extra Gel Polish", "$15", "", "images/menu/toes-blue.webp"],
    ],
  },
  {
    id: "manicure", title: "Manicure", icon: "✦",
    image: "images/services/manicure.webp",
    intro: "Nail care for beautiful you — from a quick polish to our Signature Glass Manicure.",
    items: [
      ["Basic Manicure", "$25", "", "images/services/manicure.webp"],
      ["Spa Manicure", "$35", "", "images/menu/spa-manicure.webp"],
      ["Gel Manicure", "$30", "", "images/menu/gel-manicure.webp"],
      ["Gel Polish Change (Hands)", "$25", "", "images/menu/gel-polish.webp"],
      ["Manicure + Nail Repair", "$5+", "", "images/menu/buffing.webp"],
      ["Shape Nails (Nail Design)", "$5+", "", "images/menu/filing.webp"],
      ["Deluxe Spa Manicure", "$45", "", "images/menu/arm-massage.webp"],
      ["Collagen Manicure", "$50", "", "images/menu/lotion.webp"],
      ["Signature Glass Manicure", "$55", "", "images/menu/glass-pink.webp"],
    ],
  },
  {
    id: "enhancements", title: "Enhancements", icon: "✦",
    image: "images/services/enhancements.webp",
    intro: "Acrylic, Gel X and builder gel sets, finished with chrome, cat eye or gems.",
    items: [
      ["Polish Change (Hands)", "$15", "", "images/menu/polish.webp"],
      ["Gel Polish Change (Hands)", "$25", "", "images/menu/gel-polish.webp"],
      ["Acrylic", "$55", "", "images/services/enhancements.webp"],
      ["Gel X", "$55", "", "images/menu/gel-x.webp"],
      ["Gel Builder (New Set)", "$60", "", "images/menu/builder.webp"],
      ["Refill Gel Builder", "$50", "", "images/menu/refill.webp"],
      ["Chrome / Cat Eye", "$15", "", "images/menu/chrome.webp"],
      ["Rhinestones / Gems", "$5+", "", "images/menu/gems-nail.webp"],
    ],
  },
  {
    id: "addons", title: "Add-on & Extra Services", short: "Add-ons", icon: "✦",
    image: "images/services/addons.webp",
    intro: "Little extras to finish your look.",
    items: [
      ["Nail Art (Simple)", "$5+", "", "images/services/addons.webp"],
      ["Nail Art (Detailed)", "$10+", "", "images/menu/nail-art.webp"],
      ["Rhinestones / Gems", "$5+", "", "images/menu/gems.webp"],
      ["Chrome / Cat Eye", "$15", "", "images/menu/metallic.webp"],
      ["Nail Repair (Each Nail)", "$5+", "", "images/menu/mani-tools.webp"],
      ["Cut Down", "$5", "", "images/menu/files.webp"],
      ["Callus Treatment (Hands)", "$10", "", "images/menu/hand-cream.webp"],
      ["Extra Massage", "$10", "10 minutes", "images/menu/massage.webp"],
      ["Hand Massage", "$15", "10 minutes", "images/menu/hand-oil.webp"],
    ],
  },
  {
    id: "kids", title: "Kids Services", short: "Kids", icon: "✦",
    image: "images/services/kids.webp",
    intro: "Gentle mani & pedi for little ones 10 and under.",
    items: [
      ["Kid Manicure (10 & under)", "$20", "", "images/services/kids.webp"],
      ["Kid Pedicure (10 & under)", "$30", "", "images/menu/kid-pedi.webp"],
    ],
  },
  /* SỬA: tiệm chưa gửi giá Lash / Wax / PMU — điền giá thật thay cho "Call" */
  {
    id: "lash-wax", title: "Lash & Waxing", short: "Lash & Wax", icon: "✦",
    image: "images/services/lash-wax.webp",
    intro: "Lash extensions, lash lift and waxing. Call us for current pricing.",
    items: [
      ["Lash Extensions", "Call", "", "images/services/lash-wax.webp"],
      ["Lash Lift & Tint", "Call", "", "images/menu/lash-lift.webp"],
      ["Waxing", "Call", "", "images/menu/waxing.webp"],
    ],
  },
  {
    id: "pmu", title: "Permanent Makeup (PMU)", short: "PMU", icon: "✦",
    image: "images/services/pmu.webp",
    intro: "Soft, natural-looking brows, lips and eyeliner. By appointment.",
    items: [
      ["Brows", "Call", "", "images/menu/brows.webp"],
      ["Lips", "Call", "Lip blush & lip neutralization", "images/lips/lip-blush-5.webp"],
      ["Eyeliner", "Call", "Classic & winged permanent eyeliner", "images/eyeliner/eyeliner-4.webp"],
    ],
    /* Ảnh dịch vụ — thêm/bớt file trong images/lips/ hoặc images/eyeliner/ rồi sửa số trong danh sách.
       feature: ảnh lớn nằm riêng một hàng; caption: chú thích dưới ảnh lớn */
    photos: [
      {
        title: "Lip Blush Results",
        list: [1, 2, 3, 4, 5, 6, 7].map((n) => `images/lips/lip-blush-${n}.webp`),
      },
      {
        title: "Permanent Eyeliner",
        wide: true,
        feature: "images/eyeliner/eyeliner-1.webp",
        caption: "Winged eyeliner — before (top) and after (bottom)",
        list: [2, 3, 4, 5, 6, 7].map((n) => `images/eyeliner/eyeliner-${n}.webp`),
      },
    ],
  },
];

/* Popup khuyến mãi hiện khi khách mở web (giống popup 10% OFF của trang mẫu).
   SỬA: xác nhận với tiệm các ưu đãi này. Đặt enabled: false để tắt popup. */
const PROMO_POPUP = {
  enabled: true,
  image: "images/promo-10off.webp",   // ảnh popup; để "" thì dùng popup vẽ bằng chữ bên dưới
  percent: "10",
  days: [
    ["Monday", "Medical Staff"],
    ["Tuesday", "Students & Military"],
    ["Wednesday", "Teachers & Seniors"],
  ],
  birthday: true,
  note: "On main services · ID or badge required",
};

/* Khuyến mãi (danh sách trên trang About) — SỬA */
const PROMOS = [
  "10% OFF main services on your BIRTHDAY (ID required)",
  "10% OFF for MEDICAL STAFF every Monday (badge required)",
  "10% OFF for STUDENTS & MILITARY every Tuesday (ID required)",
  "10% OFF for TEACHERS & SENIORS 65+ every Wednesday",
];

/* Đánh giá của khách — CHỈ điền đánh giá thật (Google/Yelp). Để trống thì phần này tự ẩn.
   Mẫu dòng: { name: "Tên khách", text: "Nội dung", stars: 5 }, */
const REVIEWS = [];

/* Ảnh trong phần Gallery ở trang chủ — [đường dẫn ảnh, mô tả, vị trí cắt khung nếu cần]. Thêm/bớt dòng tùy ý (đẹp nhất là 4, 8, 12 ảnh) */
const GALLERY = [
  ["images/lips/lip-blush-4.webp", "Lip blush"],
  ["images/eyeliner/eyeliner-4.webp", "Winged permanent eyeliner"],
  ["images/lips/lip-blush-5.webp", "Lip blush before and after"],
  ["images/eyeliner/eyeliner-3.webp", "Permanent eyeliner from four angles"],
  ["images/eyeliner/eyeliner-7.webp", "Permanent eyeliner", "96% 50%"],
  ["images/lips/lip-blush-6.webp", "Lip blush"],
  ["images/eyeliner/eyeliner-2.webp", "Permanent eyeliner close-up"],
  ["images/lips/lip-blush-1.webp", "Lip color before and after"],
];
