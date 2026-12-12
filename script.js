/* =========================================================
   VECTRA® — Smooth Page Load + MacBook Frosted Dock Nav
   + Hero Fan + Marquee + i18n + Modal
   ========================================================= */

let currentLang = 'vi';
try {
  if (localStorage.getItem('vectra_lang') === 'en') currentLang = 'en';
} catch (_) {}

function lockTopPositionBeforeReveal() {
  const htmlEl = document.documentElement;
  const bodyEl = document.body;
  const prevBehavior = htmlEl.style.scrollBehavior;

  htmlEl.style.scrollBehavior = 'auto';
  window.scrollTo(0, 0);
  htmlEl.scrollTop = 0;
  if (bodyEl) bodyEl.scrollTop = 0;
  htmlEl.style.scrollBehavior = prevBehavior;
}

if ('scrollRestoration' in history) {
  try {
    history.scrollRestoration = 'manual';
  } catch (_) {}
}
lockTopPositionBeforeReveal();

const i18n = {
  vi: {
    page_title: 'VECTRA® — Làm Website Chỉ 500K Chuẩn Đẹp, Dễ Lên Top Google & Chốt Đơn Cao',
    nav_intro: 'Giới thiệu',
    nav_pain: 'Vấn đề',
    nav_pricing: 'Gói 500K',
    nav_consult: 'Báo giá',
    nav_contact: 'Liên hệ',
    nav_cta: 'Bắt đầu dự án',
    mnav_consult: 'Nhận báo giá',
    hero_title: 'Biến khách ghé thăm<br />thành <em>khách mua hàng</em>',
    hero_desc: 'Thiết kế đẹp mắt, dễ lên Top Google và mở trang chưa tới 1 giây — giúp thương hiệu của bạn tạo niềm tin ngay từ lần đầu khách ghé thăm.',
    hero_500k_tag: 'Chỉ với 500k',
    hero_proof: '500+ website đã bàn giao',
    hero_pill_consult: '+ Tư vấn',
    hero_pill_food: '1. Đồ ăn',
    hero_pill_fitness: '2. Fitness',
    hero_pill_delivery: '3. Giao hàng',
    ol_label: 'Thực trạng & Giải pháp',
    ol_title: 'Một giải pháp trọn vẹn<br />cho <em>mọi điểm nghẽn</em>',
    ol_cta_btn: 'Xem gói 500K ngay',
    sol_label: 'Gói duy nhất • Minh bạch chi phí',
    promo_pill: 'TRỌN GÓI 500K • FREE HOST & TẶNG 1 NĂM TÊN MIỀN',
    title_500k_3d: 'Làm website chỉ <span class="num-3d-pop">500K</span>',
    sub_500k_3d: 'Trọn gói chỉ 500K • Tặng Free Host & Miễn phí 1 năm tên miền.',
    currency_vnd: 'VNĐ',
    chip_one_time: 'Đóng 1 lần',
    pkg1_tag: 'TRỌN GÓI 500K',
    pkg1_badge: 'Ưu đãi đặc biệt',
    pkg1_name: 'Website Trọn Gói 500K',
    pkg1_perk: '🎁 Tặng Free Host + Miễn phí 1 năm tên miền',
    pkg1_btn: 'Chốt gói 500K + Nhận quà ngay →',
    gift_badge: 'QUÀ TẶNG KÈM GÓI 500K',
    gift_host_title: 'FREE HOST',
    gift_host_sub: 'Chạy ổn định, sẵn sàng hoạt động',
    gift_domain_title: '1 NĂM TÊN MIỀN',
    gift_domain_sub: 'Miễn phí năm đầu sử dụng',
    gift_note: 'Đưa website lên mạng nhanh gọn, không lo tốn thêm chi phí khởi tạo ban đầu.',
    cta_label: 'Trao đổi trực tiếp',
    cta_title: 'Nhận phương án & báo giá trong 24h.',
    cta_desc: 'Không gọi làm phiền. Để lại SĐT/Zalo hoặc nhắn trực tiếp qua Zalo để nhận bản mẫu & chi phí rõ ràng.',
    direct_zalo_tag: 'Zalo / Hotline Studio',
    direct_zalo_btn: 'Nhắn Zalo ngay ↗',
    direct_copy_btn: 'Sao chép SĐT',
    f_phone: 'Số điện thoại / Zalo của bạn *',
    f_note: 'Nhu cầu làm web (tùy chọn)',
    f_submit: 'Gửi thông tin nhận báo giá →',
    ph_phone: '0909 123 456',
    ph_note: 'Ví dụ: Web bán hàng, quán ăn, spa, dịch vụ...',
    form_error: 'Vui lòng nhập Số điện thoại / Zalo để nhận phương án & báo giá.',
    form_success: (phone, note) => `Đã nhận SĐT/Zalo ${phone}${note ? ` (${note})` : ''}. Studio sẽ nhắn mẫu & báo giá qua Zalo ngay!`,
    modal_title: 'Để lại yêu cầu & số điện thoại ngay',
    modal_sub: 'Nhập yêu cầu của bạn và số điện thoại/Zalo — chúng tôi sẽ gửi phương án & báo giá nhanh nhất.',
    modal_req_label: 'Yêu cầu chi tiết *',
    modal_req_ph: 'Ví dụ: Làm website đồ ăn có menu món, combo và đặt bàn...',
    modal_submit: 'Gửi yêu cầu ngay →',
    modal_zalo_head: 'Liên hệ trực tiếp Studio VECTRA®',
    modal_zalo_label: 'SĐT & Zalo Studio:',
    modal_zalo_copy: '📋 Sao chép SĐT/Zalo',
    modal_zalo_chat: '💬 Mở Zalo ngay',
    modal_err: 'Vui lòng nhập đầy đủ Số điện thoại / Zalo và Yêu cầu của bạn.',
    modal_ok: (pkg, phone, req) => `Đã nhận yêu cầu (${pkg}) từ SĐT ${phone}: "${req}". SĐT/Zalo 0909 888 777 sẽ liên hệ ngay!`,
    c3_val: 'TP. HCM • Biên Hòa',
    foot_short_sub: 'Thiết kế website trọn gói 500K • © 2026',
    fnav_top: 'Đầu trang ↑',
    toast_copied: 'Đã sao chép: ',
    toast_lang: 'Đã chuyển sang Tiếng Việt',
  },
  en: {
    page_title: 'VECTRA® — 500K Website Studio, Fast Load & High Conversion',
    nav_intro: 'Overview',
    nav_pain: 'Challenges',
    nav_pricing: '500K Plan',
    nav_consult: 'Quote',
    nav_contact: 'Contact',
    nav_cta: 'Start a Project',
    mnav_consult: 'Get a Quote',
    hero_title: 'Turn website visitors<br />into <em>paying buyers</em>',
    hero_desc: 'Bespoke aesthetics, top Google rankings, and sub-second page loads — helping your brand earn instant customer trust from the very first click.',
    hero_500k_tag: 'Just 500K',
    hero_proof: '500+ websites delivered',
    hero_pill_consult: '+ Consult',
    hero_pill_food: '1. Food',
    hero_pill_fitness: '2. Fitness',
    hero_pill_delivery: '3. Delivery',
    ol_label: 'Problems & Solutions',
    ol_title: 'One complete solution<br />for <em>every conversion leak</em>',
    ol_cta_btn: 'See 500K Plan now',
    sol_label: 'Single Plan • Clear Pricing',
    promo_pill: 'ALL-IN 500K • FREE HOST & 1-YEAR FREE DOMAIN',
    title_500k_3d: 'Website for just <span class="num-3d-pop">500K</span>',
    sub_500k_3d: 'All-in 500K • Free Host & 1-Year Free Domain included.',
    currency_vnd: 'VND',
    chip_one_time: 'One-time fee',
    pkg1_tag: 'ALL-IN 500K',
    pkg1_badge: 'Special Bonus',
    pkg1_name: '500K All-In Website',
    pkg1_perk: '🎁 Free Host + 1-Year Free Domain included',
    pkg1_btn: 'Claim 500K + Free Gifts →',
    gift_badge: 'INCLUDED BONUSES',
    gift_host_title: 'FREE HOST',
    gift_host_sub: 'Stable hosting, ready to launch',
    gift_domain_title: '1-YEAR DOMAIN',
    gift_domain_sub: 'Free for the first year',
    gift_note: 'Get your website live fast without extra initial setup fees.',
    cta_label: 'Direct Contact',
    cta_title: 'Get a plan & quote within 24h.',
    cta_desc: 'Zero spam calls. Leave your phone/Zalo or message us directly on Zalo for samples & exact pricing.',
    direct_zalo_tag: 'Studio Zalo / Hotline',
    direct_zalo_btn: 'Message Zalo ↗',
    direct_copy_btn: 'Copy Phone',
    f_phone: 'Your Phone / Zalo *',
    f_note: 'Website brief (optional)',
    f_submit: 'Request Quote Now →',
    ph_phone: '+84 909 123 456',
    ph_note: 'Example: Online store, restaurant, spa, service...',
    form_error: 'Please enter your Phone / Zalo number to receive a quote.',
    form_success: (phone, note) => `Received ${phone}${note ? ` (${note})` : ''}. We will send concepts & quote via Zalo shortly!`,
    modal_title: 'Share your request & phone number',
    modal_sub: 'Enter your project requirements and phone/Zalo — we will respond with a tailored plan & quote.',
    modal_req_label: 'Project Requirements *',
    modal_req_ph: 'Example: Food website with dish menu, combos, and table booking...',
    modal_submit: 'Send Request Now →',
    modal_zalo_head: 'Direct Studio Contact & Zalo',
    modal_zalo_label: 'Studio Phone & Zalo:',
    modal_zalo_copy: '📋 Copy Phone/Zalo',
    modal_zalo_chat: '💬 Chat on Zalo',
    modal_err: 'Please enter both your Phone / Zalo number and your requirements.',
    modal_ok: (pkg, phone, req) => `Request received (${pkg}) from ${phone}: "${req}". We will reach out on 0909 888 777 / Zalo shortly!`,
    c3_val: 'Ho Chi Minh City • Bien Hoa',
    foot_short_sub: '500K All-In Website Studio • © 2026',
    fnav_top: 'Top ↑',
    toast_copied: 'Copied: ',
    toast_lang: 'Switched to English',
  },
};

function t(key) {
  return (i18n[currentLang] && i18n[currentLang][key]) || i18n.vi[key] || '';
}

const showcaseSites = {
  vi: [
    {
      searchText: 'Đồ ăn: Chạm là thèm, mở là đặt',
      pubText: 'Đã xuất bản',
      left: {
        avatar: '🍜',
        brand: 'Bếp Nhà VECTRA',
        sub: 'món ngon mỗi ngày',
        badge: 'MÓN MỚI',
        titleTop: 'MÓN ĐỒ',
        titleSub: 'ĂN NGON',
        desc: 'Menu món nóng hổi, topping đầy đặn, đặt giao ngay',
        image: 'assets/demo-healthy.jpg',
        pill: 'MÓN HOT 🔥',
        c1Val: '28+',
        c1Lab: 'món ăn',
        c2Val: '39K',
        c2Lab: 'từ',
        requestLabel: 'Website Đồ ăn — Món ăn',
      },
      center: {
        topName: 'BẾP VECTRA',
        image: 'assets/demo-healthy.jpg',
        title: 'Bếp Ngon Mỗi Ngày',
        cta: 'Đặt món nóng ngay • 24/7',
        s1Val: '28+',
        s1Lab: 'món ngon',
        s2Val: '1.2K+',
        s2Lab: 'đơn/tháng',
        s3Val: '25p',
        s3Lab: 'giao tới',
        thumbImg: 'assets/demo-healthy.jpg',
        statBig: '4.9★',
        statLab: 'khách mê',
        floatCta: 'Làm Web Đồ ăn ngay ↗',
        requestLabel: 'Website Đồ ăn — Trang chủ',
      },
      right: {
        topLeft: '← MENU / MÓN',
        topRight: 'CHI TIẾT MÓN',
        title: 'Mì Ý Sốt Kem<br/><em>Nấm Tươi</em>',
        image: 'assets/demo-healthy.jpg',
        price: '49K',
        unit: '1 phần',
        r1: ['Topping', '+Phô mai, xúc xích'],
        r2: ['Giao nhanh', '20–30 phút'],
        r3: ['Combo', 'Giảm 15% nhóm 3+'],
        addBtn: '+ Thêm vào giỏ đặt ngay',
        requestLabel: 'Website Đồ ăn — Đặt món',
      },
    },
    {
      searchText: 'Fitness: Đặt lịch tập PT & lớp nhóm 1 chạm',
      pubText: 'Đã xuất bản',
      left: {
        kicker: 'NHẬT KÝ TẬP',
        session: 'Buổi #14',
        headingTop: 'Lịch tập',
        headingSub: 'rõ ràng từng buổi',
        image: 'assets/gym-left.jpg',
        badge: 'Form chuẩn • An toàn',
        r1: ['Khởi động', '10 phút'],
        r2: ['Tập chính', '45 phút'],
        r3: ['Hồi phục', '10 phút'],
        requestLabel: 'Website Fitness — Nhật ký tập',
      },
      center: {
        topName: 'VECTRA FIT',
        image: 'assets/demo-gym.jpg',
        title: 'Tập Luyện Bền Vững Cùng HLV 1-1',
        cta: 'Đăng ký buổi tập thử miễn phí',
        s1Val: '45p',
        s1Lab: 'mỗi buổi',
        s2Val: '12+',
        s2Lab: 'HLV chuẩn',
        s3Val: '100%',
        s3Lab: 'theo dõi',
        thumbImg: 'assets/gym-left.jpg',
        statBig: '96%',
        statLab: 'duy trì',
        floatCta: 'Làm Web Fitness ngay ↗',
        requestLabel: 'Website Fitness — Trang chủ',
      },
      right: {
        topLeft: 'ĐẶT LỊCH PT',
        topRight: 'HÔM NAY',
        title: 'Giữ slot tập<br/><em>đúng giờ</em>',
        image: 'assets/gym-right.jpg',
        coach: 'HLV Minh • 1-1',
        slots: ['07:00', '17:30', '19:00'],
        pickedIndex: 1,
        confirmText: 'Xác nhận lịch 17:30 →',
        requestLabel: 'Website Fitness — Đặt lịch PT',
      },
    },
    {
      searchText: 'Giao hàng: Tra mã vận đơn & đặt ship tức thì',
      pubText: 'Đã xuất bản',
      left: {
        avatar: '📦',
        brand: 'VECTRA Express',
        sub: 'giao nhanh nội thành',
        badge: 'GIAO 2H',
        titleTop: 'SHIP NHANH',
        titleSub: 'ĐÚNG HẸN',
        desc: 'Tạo đơn nhanh, báo giá minh bạch, theo dõi lộ trình rõ ràng',
        image: 'assets/delibox.jpg',
        pill: '24/7 EXPRESS',
        c1Val: '2h',
        c1Lab: 'nội thành',
        c2Val: '15K',
        c2Lab: 'từ',
        requestLabel: 'Website Giao hàng — Bảng giá',
      },
      center: {
        topName: 'VECTRA SHIP',
        image: 'assets/demo-delivery.jpg',
        title: 'Giao Hàng Nhanh & Minh Bạch',
        cta: 'Tạo đơn giao ngay',
        s1Val: '99.2%',
        s1Lab: 'đúng hẹn',
        s2Val: '24/7',
        s2Lab: 'hỗ trợ',
        s3Val: '< 1s',
        s3Lab: 'tải trang',
        thumbImg: 'assets/delibox.jpg',
        statBig: '4.9★',
        statLab: 'đánh giá',
        floatCta: 'Làm Web Giao hàng ngay ↗',
        requestLabel: 'Website Giao hàng — Trang chủ',
      },
      right: {
        topLeft: 'TRA VẬN ĐƠN',
        topRight: 'LIVE',
        title: 'Theo dõi đơn<br/><em>từng chặng</em>',
        image: 'assets/demo-delivery.jpg',
        price: '15K',
        unit: 'từ',
        r1: ['Mã đơn', '#VX8092'],
        r2: ['Trạng thái', 'Đang giao'],
        r3: ['Dự kiến', '18 phút'],
        addBtn: '+ Tạo vận đơn mới',
        requestLabel: 'Website Giao hàng — Tra cứu',
      },
    },
  ],
  en: [
    {
      searchText: 'Food: Tap to crave, open to order',
      pubText: 'Published',
      left: {
        avatar: '🍜',
        brand: 'VECTRA Kitchen',
        sub: 'fresh daily menu',
        badge: 'NEW DISH',
        titleTop: 'HOT FOOD',
        titleSub: 'MENU',
        desc: 'Fresh dishes, generous toppings, instant delivery order',
        image: 'assets/demo-healthy.jpg',
        pill: 'TOP PICK 🔥',
        c1Val: '28+',
        c1Lab: 'dishes',
        c2Val: '$2',
        c2Lab: 'from',
        requestLabel: 'Food Website — Menu',
      },
      center: {
        topName: 'VECTRA KITCHEN',
        image: 'assets/demo-healthy.jpg',
        title: 'Fresh Meals Every Day',
        cta: 'Order hot food now • 24/7',
        s1Val: '28+',
        s1Lab: 'dishes',
        s2Val: '1.2K+',
        s2Lab: 'orders/mo',
        s3Val: '25m',
        s3Lab: 'delivery',
        thumbImg: 'assets/demo-healthy.jpg',
        statBig: '4.9★',
        statLab: 'rating',
        floatCta: 'Build Food Site ↗',
        requestLabel: 'Food Website — Home',
      },
      right: {
        topLeft: '← MENU',
        topRight: 'DISH DETAIL',
        title: 'Creamy Pasta<br/><em>Fresh Mushroom</em>',
        image: 'assets/demo-healthy.jpg',
        price: '$3',
        unit: 'serving',
        r1: ['Extras', '+Cheese, sausage'],
        r2: ['Delivery', '20–30 mins'],
        r3: ['Combo', '15% off 3+'],
        addBtn: '+ Add to order now',
        requestLabel: 'Food Website — Order',
      },
    },
    {
      searchText: 'Fitness: Book PT sessions & classes in one tap',
      pubText: 'Published',
      left: {
        kicker: 'WORKOUT LOG',
        session: 'Session #14',
        headingTop: 'Training plan',
        headingSub: 'clear every session',
        image: 'assets/gym-left.jpg',
        badge: 'Safe form • Guided',
        r1: ['Warm-up', '10 mins'],
        r2: ['Main set', '45 mins'],
        r3: ['Cool-down', '10 mins'],
        requestLabel: 'Fitness Website — Log',
      },
      center: {
        topName: 'VECTRA FIT',
        image: 'assets/demo-gym.jpg',
        title: 'Sustainable Training With 1-1 Coaches',
        cta: 'Book a free trial session',
        s1Val: '45m',
        s1Lab: 'per session',
        s2Val: '12+',
        s2Lab: 'coaches',
        s3Val: '100%',
        s3Lab: 'tracked',
        thumbImg: 'assets/gym-left.jpg',
        statBig: '96%',
        statLab: 'retention',
        floatCta: 'Build Fitness Site ↗',
        requestLabel: 'Fitness Website — Home',
      },
      right: {
        topLeft: 'BOOK PT',
        topRight: 'TODAY',
        title: 'Lock your slot<br/><em>on schedule</em>',
        image: 'assets/gym-right.jpg',
        coach: 'Coach Minh • 1-1',
        slots: ['07:00', '17:30', '19:00'],
        pickedIndex: 1,
        confirmText: 'Confirm 17:30 slot →',
        requestLabel: 'Fitness Website — Booking',
      },
    },
    {
      searchText: 'Delivery: Track parcels & book courier fast',
      pubText: 'Published',
      left: {
        avatar: '📦',
        brand: 'VECTRA Express',
        sub: 'citywide courier',
        badge: '2H EXPRESS',
        titleTop: 'FAST SHIP',
        titleSub: 'ON TIME',
        desc: 'Quick dispatch, clear rates, live route status',
        image: 'assets/delibox.jpg',
        pill: '24/7 EXPRESS',
        c1Val: '2h',
        c1Lab: 'citywide',
        c2Val: '$1',
        c2Lab: 'from',
        requestLabel: 'Delivery Website — Rates',
      },
      center: {
        topName: 'VECTRA SHIP',
        image: 'assets/demo-delivery.jpg',
        title: 'Fast & Transparent Delivery',
        cta: 'Create shipment now',
        s1Val: '99.2%',
        s1Lab: 'on time',
        s2Val: '24/7',
        s2Lab: 'support',
        s3Val: '< 1s',
        s3Lab: 'load time',
        thumbImg: 'assets/delibox.jpg',
        statBig: '4.9★',
        statLab: 'rating',
        floatCta: 'Build Delivery Site ↗',
        requestLabel: 'Delivery Website — Home',
      },
      right: {
        topLeft: 'TRACK ORDER',
        topRight: 'LIVE',
        title: 'Track shipment<br/><em>step by step</em>',
        image: 'assets/demo-delivery.jpg',
        price: '$1',
        unit: 'from',
        r1: ['Tracking', '#VX8092'],
        r2: ['Status', 'Out for delivery'],
        r3: ['ETA', '18 mins'],
        addBtn: '+ New shipment',
        requestLabel: 'Delivery Website — Tracking',
      },
    },
  ],
};

const neonSignboardData = {
  vi: [
    { theme: 'orange', sign: 'TỐC ĐỘ < 1 GIÂY', stat: '0.7s TẢI', badge: 'HIỆU NĂNG', caption: 'Mở trang mượt • Giữ chân khách', prob: 'Web chậm khiến khách tắt trang sớm', sol: 'Tối ưu nhẹ, mở nhanh dưới 1 giây' },
    { theme: 'emerald', sign: 'CHUẨN DI ĐỘNG', stat: 'MOBILE 100%', badge: 'GIAO DIỆN', caption: 'Hiển thị đẹp trên mọi màn hình', prob: 'Vỡ khung khi mở từ Zalo/Facebook', sol: 'Canh chỉnh chuẩn cả điện thoại & PC' },
    { theme: 'amber', sign: 'CHỐT ĐƠN ZALO', stat: '1 CHẠM', badge: 'CHUYỂN ĐỔI', caption: 'Nút gọi, Zalo & form nhận khách rõ', prob: 'Khách tìm số liên hệ & nút mua khó', sol: 'Đặt CTA rõ ràng, nhắn Zalo tức thì' },
    { theme: 'sky', sign: 'CHUẨN SEO GOOGLE', stat: 'TOP INDEX', badge: 'TÌM KIẾM', caption: 'Cấu trúc rõ ràng dễ lên Google', prob: 'Web khó được Google đọc & lập chỉ mục', sol: 'Thẻ tiêu đề, cấu trúc & tốc độ chuẩn' },
    { theme: 'orange', sign: 'FREE HOST + DOMAIN', stat: '1 NĂM MIỄN PHÍ', badge: 'QUÀ TẶNG', caption: 'Tặng Free Host & 1 năm tên miền', prob: 'Tốn thêm chi phí khởi tạo lúc đầu', sol: 'Tặng Free Host & miễn phí 1 năm tên miền' },
  ],
  en: [
    { theme: 'orange', sign: 'UNDER 1S LOAD', stat: '0.7s SPEED', badge: 'PERFORMANCE', caption: 'Instant load • Lower bounce rate', prob: 'Slow pages make visitors leave early', sol: 'Lightweight build under 1 second' },
    { theme: 'emerald', sign: 'MOBILE FIRST', stat: '100% FIT', badge: 'LAYOUT', caption: 'Crisp layout on every screen', prob: 'Broken layout from Zalo or social links', sol: 'Responsive across mobile & desktop' },
    { theme: 'amber', sign: 'INSTANT ZALO CTA', stat: '1 TAP', badge: 'CONVERSION', caption: 'Clear call, Zalo & inquiry actions', prob: 'Hard to find contact & order buttons', sol: 'Clear CTAs with instant Zalo chat' },
    { theme: 'sky', sign: 'SEO READY', stat: 'CLEAN INDEX', badge: 'SEARCH', caption: 'Structured for Google indexing', prob: 'Poor structure slows search visibility', sol: 'Clean headings & fast performance' },
    { theme: 'orange', sign: 'FREE HOST + DOMAIN', stat: '1 YEAR FREE', badge: 'BONUS', caption: 'Free Host & 1-Year Free Domain', prob: 'Extra upfront setup costs at launch', sol: 'Free Host & 1-year free domain included' },
  ],
};

function revealPageSmoothly() {
  lockTopPositionBeforeReveal();
  window.requestAnimationFrame(() => {
    lockTopPositionBeforeReveal();
    window.requestAnimationFrame(() => {
      document.documentElement.classList.remove('is-page-loading');
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  try {
    lockTopPositionBeforeReveal();

    const progressBar = document.getElementById('scroll-progress');
    const siteHeader = document.querySelector('.site-header');
    const navLinks = document.querySelectorAll('.nav-desktop .nav-link, .mobile-menu .nav-link');
    const sections = document.querySelectorAll('main section[id], footer[id]');
    const mobileToggle = document.getElementById('mobile-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    const toastEl = document.getElementById('toast');

    let toastTimer = null;
    function showToast(msg) {
      if (!toastEl) return;
      toastEl.textContent = msg;
      toastEl.classList.add('show');
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2400);
    }

    // Modal
    const pkgModal = document.getElementById('pkg-modal');
    const pkgModalClose = document.getElementById('pkg-modal-close');
    const pkgModalBadge = document.getElementById('pkg-modal-badge');
    const pkgPhoneInput = document.getElementById('pkg-phone');
    const pkgReqInput = document.getElementById('pkg-req');
    const pkgForm = document.getElementById('pkg-quick-form');
    const pkgFormMsg = document.getElementById('pkg-form-msg');
    let currentSelectedPkg = 'Website 500K (Free Host + 1 Năm Tên Miền)';
    let lastFocusedElement = null;

    function openPkgModal(pkgName, prefillReq = '') {
      lastFocusedElement = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      currentSelectedPkg = pkgName || 'Website 500K (Free Host + 1 Năm Tên Miền)';
      if (pkgModalBadge) pkgModalBadge.textContent = currentSelectedPkg;
      if (pkgReqInput && prefillReq) pkgReqInput.value = prefillReq;
      if (pkgFormMsg) {
        pkgFormMsg.textContent = '';
        pkgFormMsg.className = 'form-msg';
      }
      if (pkgModal) {
        pkgModal.classList.add('open');
        setTimeout(() => {
          if (pkgPhoneInput) pkgPhoneInput.focus();
        }, 50);
      }
    }

    function closePkgModal() {
      if (pkgModal) pkgModal.classList.remove('open');
      if (lastFocusedElement && document.contains(lastFocusedElement)) {
        lastFocusedElement.focus();
      }
      lastFocusedElement = null;
    }

    document.querySelectorAll('.select-pkg').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        openPkgModal(btn.dataset.pkg || 'Website 500K (Free Host + 1 Năm Tên Miền)');
      });
    });

    if (pkgModalClose) pkgModalClose.addEventListener('click', closePkgModal);
    if (pkgModal) {
      pkgModal.addEventListener('click', (e) => {
        if (e.target === pkgModal) closePkgModal();
      });
    }
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && pkgModal && pkgModal.classList.contains('open')) closePkgModal();
    });

    if (pkgForm && pkgFormMsg) {
      pkgForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const phone = pkgPhoneInput ? pkgPhoneInput.value.trim() : '';
        const req = pkgReqInput ? pkgReqInput.value.trim() : '';
        if (!phone || !req) {
          pkgFormMsg.textContent = t('modal_err');
          pkgFormMsg.className = 'form-msg error';
          return;
        }
        pkgFormMsg.textContent = t('modal_ok')(currentSelectedPkg, phone, req);
        pkgFormMsg.className = 'form-msg success';
        pkgForm.reset();
      });
    }

    const leadForm = document.getElementById('lead-form');
    const formMsg = document.getElementById('form-msg');
    if (leadForm && formMsg) {
      leadForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const phoneEl = document.getElementById('phone');
        const noteEl = document.getElementById('note');
        const phone = phoneEl ? phoneEl.value.trim() : '';
        const note = noteEl ? noteEl.value.trim() : '';
        if (!phone) {
          formMsg.textContent = t('form_error');
          formMsg.className = 'form-msg error';
          return;
        }
        formMsg.textContent = t('form_success')(phone, note);
        formMsg.className = 'form-msg success';
        leadForm.reset();
      });
    }

    document.querySelectorAll('.copy-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = btn.dataset.copy || '';
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(val).catch(() => {});
        }
        showToast(t('toast_copied') + val);
      });
    });

    // MacBook Frosted Dock + Scroll Progress (giữ opacity: 1)
    function setCompactHeader(compact) {
      if (!siteHeader) return;
      siteHeader.classList.toggle('is-compact', compact);
      siteHeader.classList.toggle('scrolled', compact);
    }

    function updateOnScroll() {
      const scrollY = window.scrollY || window.pageYOffset || 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progressBar) {
        progressBar.style.width = (max > 0 ? Math.min(100, Math.max(0, (scrollY / max) * 100)) : 0) + '%';
      }

      const menuIsOpen = !!(mobileMenu && mobileMenu.classList.contains('open'));
      setCompactHeader(scrollY > 70 && !menuIsOpen);

      let currentId = '';
      const offset = 120;
      sections.forEach((sec) => {
        if (scrollY >= sec.offsetTop - offset) {
          currentId = sec.getAttribute('id') || '';
        }
      });
      if (scrollY + window.innerHeight >= document.documentElement.scrollHeight - 20) {
        currentId = 'lien-he';
      }
      navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
      });
    }

    let scrollTicking = false;
    window.addEventListener(
      'scroll',
      () => {
        if (!scrollTicking) {
          scrollTicking = true;
          window.requestAnimationFrame(() => {
            updateOnScroll();
            scrollTicking = false;
          });
        }
      },
      { passive: true }
    );
    updateOnScroll();

    window.addEventListener('pageshow', () => {
      lockTopPositionBeforeReveal();
      updateOnScroll();
      revealPageSmoothly();
    });

    if (mobileToggle && mobileMenu) {
      function setMobileMenu(isOpen) {
        mobileMenu.classList.toggle('open', isOpen);
        if (siteHeader) siteHeader.classList.toggle('menu-open', isOpen);
        mobileToggle.textContent = isOpen ? '✕' : '☰';
        mobileToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        if (isOpen) setCompactHeader(false);
        else updateOnScroll();
      }

      mobileToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        setMobileMenu(!mobileMenu.classList.contains('open'));
      });

      mobileMenu.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => setMobileMenu(false));
      });

      document.addEventListener('click', (e) => {
        if (!mobileMenu.contains(e.target) && !mobileToggle.contains(e.target)) {
          setMobileMenu(false);
        }
      });
    }

    // Hero Showcase
    let activeSiteIndex = 0;
    let searchTypedTimer = null;
    let leftRevealTimer = null;
    let rightRevealTimer = null;

    function clearFanSequenceTimers() {
      if (searchTypedTimer) clearInterval(searchTypedTimer);
      if (leftRevealTimer) clearTimeout(leftRevealTimer);
      if (rightRevealTimer) clearTimeout(rightRevealTimer);
      searchTypedTimer = null;
      leftRevealTimer = null;
      rightRevealTimer = null;
    }

    function buildLeftCardHtml(left) {
      if (left.kicker) {
        return `
          <div class="fit-log-top">
            <span class="fit-log-kicker">${left.kicker}</span>
            <span class="fit-log-session">${left.session}</span>
          </div>
          <div class="fit-log-heading">${left.headingTop}<span>${left.headingSub}</span></div>
          <div class="fit-log-media">
            <img src="${left.image}" alt="${left.headingTop}" />
            <span class="fit-log-badge">${left.badge}</span>
          </div>
          <div class="fit-log-rows">
            <div class="fit-log-row"><span>${left.r1[0]}</span><strong>${left.r1[1]}</strong></div>
            <div class="fit-log-row"><span>${left.r2[0]}</span><strong>${left.r2[1]}</strong></div>
            <div class="fit-log-row"><span>${left.r3[0]}</span><strong>${left.r3[1]}</strong></div>
          </div>
        `;
      }
      return `
        <div class="ai-hl-head">
          <div class="ai-hl-brand-wrap">
            <span class="ai-hl-avatar">${left.avatar}</span>
            <div class="ai-hl-brand">${left.brand}<span>${left.sub}</span></div>
          </div>
          <span class="ai-hl-tag-pill">${left.badge}</span>
        </div>
        <div class="ai-hl-title">${left.titleTop}<span>${left.titleSub}</span></div>
        <div class="ai-hl-sub">${left.desc}</div>
        <div class="ai-hl-photo">
          <img src="${left.image}" alt="${left.titleTop}" />
          <span class="ai-hl-pill-time">${left.pill}</span>
        </div>
        <div class="ai-hl-chips">
          <div class="ai-hl-chip">${left.c1Val}<span>${left.c1Lab}</span></div>
          <div class="ai-hl-chip">${left.c2Val}<span>${left.c2Lab}</span></div>
        </div>
      `;
    }

    function buildRightCardHtml(right) {
      if (right.slots) {
        const slotsHtml = right.slots
          .map((s, idx) => `<span class="fit-slot ${idx === right.pickedIndex ? 'is-picked' : ''}">${s}</span>`)
          .join('');
        return `
          <div class="fit-book-header"><span>${right.topLeft}</span><span>${right.topRight}</span></div>
          <div class="fit-book-title">${right.title}</div>
          <div class="fit-book-photo">
            <img src="${right.image}" alt="${right.coach}" />
            <span class="fit-book-coach">${right.coach}</span>
          </div>
          <div class="fit-book-slots">${slotsHtml}</div>
          <div class="fit-book-confirm">${right.confirmText}</div>
        `;
      }
      return `
        <div class="ai-dl-top"><span>${right.topLeft}</span><span>${right.topRight}</span></div>
        <div class="ai-dl-title">${right.title}</div>
        <div class="ai-dl-photo">
          <img src="${right.image}" alt="${right.r1[1]}" />
          <div class="ai-dl-price-circle">${right.price}<span>${right.unit}</span></div>
        </div>
        <div class="ai-dl-rows">
          <div><span>${right.r1[0]}</span><strong>${right.r1[1]}</strong></div>
          <div><span>${right.r2[0]}</span><strong>${right.r2[1]}</strong></div>
          <div><span>${right.r3[0]}</span><strong>${right.r3[1]}</strong></div>
        </div>
        <div class="ai-dl-add-btn">${right.addBtn}</div>
      `;
    }

    function runSearchTypingThenRevealCards(fullText, stage, instant = false) {
      clearFanSequenceTimers();
      const el = document.getElementById('hero-search-typed');
      if (!el || !stage) return;

      if (instant) {
        el.textContent = fullText;
        stage.classList.remove('is-typing-text');
        stage.classList.add('is-show-left', 'is-show-right');
        return;
      }

      stage.classList.remove('is-show-left', 'is-show-right');
      stage.classList.add('is-typing-text');
      el.textContent = '';

      let i = 0;
      searchTypedTimer = setInterval(() => {
        i += 1;
        el.textContent = fullText.slice(0, i);
        if (i >= fullText.length) {
          clearInterval(searchTypedTimer);
          searchTypedTimer = null;
          leftRevealTimer = setTimeout(() => {
            stage.classList.remove('is-typing-text');
            stage.classList.add('is-show-left');
            rightRevealTimer = setTimeout(() => {
              stage.classList.add('is-show-right');
            }, 300);
          }, 120);
        }
      }, 22);
    }

    function renderShowcaseSite(idx, animateSequence = true) {
      const list = showcaseSites[currentLang] || showcaseSites.vi;
      const site = list[idx] || list[0];
      activeSiteIndex = idx;

      document.querySelectorAll('.hero-site-switcher .site-pill').forEach((btn) => {
        btn.classList.toggle('active', Number(btn.dataset.siteIdx) === idx);
      });

      const stage = document.getElementById('ai-fan-stage');
      if (!stage) return;

      const isFitness = idx === 1;
      stage.innerHTML = `
        <div class="ai-fan-card ${isFitness ? 'fit-log-card' : ''} is-left" data-req="${site.left.requestLabel}">
          ${buildLeftCardHtml(site.left)}
        </div>
        <div class="ai-fan-card ${isFitness ? 'fit-center-card' : ''} is-center" data-req="${site.center.requestLabel}">
          <span class="ai-pub-badge"><i>✓</i> ${site.pubText}</span>
          <div class="ai-gym-hero">
            <img src="${site.center.image}" alt="${site.center.title}" />
            <div class="ai-gym-topbar">
              <span class="ai-gym-name">${site.center.topName}</span>
              <span class="ai-gym-menu">☰</span>
            </div>
          </div>
          <div class="ai-gym-body">
            <div class="ai-gym-title">${site.center.title}</div>
            <div class="ai-gym-cta">${site.center.cta}</div>
            <div class="ai-gym-stats">
              <div><strong>${site.center.s1Val}</strong><span>${site.center.s1Lab}</span></div>
              <div><strong>${site.center.s2Val}</strong><span>${site.center.s2Lab}</span></div>
              <div><strong>${site.center.s3Val}</strong><span>${site.center.s3Lab}</span></div>
            </div>
            <div class="ai-gym-thumbs">
              <div class="ai-gym-thumb-box"><img src="${site.center.thumbImg}" alt="${site.center.topName}" /></div>
              <div class="ai-gym-thumb-box"><strong>${site.center.statBig}</strong><span>${site.center.statLab}</span></div>
            </div>
          </div>
          <span class="ai-float-cta">${site.center.floatCta}</span>
        </div>
        <div class="ai-fan-card ${isFitness ? 'fit-book-card' : ''} is-right" data-req="${site.right.requestLabel}">
          ${buildRightCardHtml(site.right)}
        </div>
      `;

      runSearchTypingThenRevealCards(site.searchText, stage, !animateSequence);

      stage.querySelectorAll('.ai-fan-card').forEach((card) => {
        card.addEventListener('click', () => {
          openPkgModal('Website 500K (Free Host + 1 Năm Tên Miền)', card.dataset.req || site.center.requestLabel);
        });
      });
    }

    document.querySelectorAll('.hero-site-switcher .site-pill').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        renderShowcaseSite(Number(btn.dataset.siteIdx || 0), true);
      });
    });

    const heroSearchTrigger = document.getElementById('hero-search-trigger');
    if (heroSearchTrigger) {
      heroSearchTrigger.addEventListener('click', () => {
        const list = showcaseSites[currentLang] || showcaseSites.vi;
        const current = list[activeSiteIndex] || list[0];
        openPkgModal('Website 500K (Free Host + 1 Năm Tên Miền)', current.center.requestLabel);
      });
    }

    document.querySelectorAll('.hero-500k-tag').forEach((tag) => {
      tag.addEventListener('click', (e) => {
        const target = document.getElementById('nhan-bao-gia') || document.getElementById('lead-form');
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'center' });
          const phoneInput = document.getElementById('phone');
          if (phoneInput) setTimeout(() => phoneInput.focus({ preventScroll: true }), 450);
        }
      });
    });

    // Marquee chạy Trái -> Phải + Vuốt/kéo mượt trên Mobile & Desktop
    const olViewport = document.getElementById('ol-marquee-viewport');
    const olTrack = document.getElementById('ol-marquee-track');
    let olUserInteracting = false;
    let olIsMouseDown = false;
    let olDragStartX = 0;
    let olDragStartScroll = 0;
    let olResumeTimer = null;

    function normalizeMarqueeScroll() {
      if (!olViewport || !olTrack) return;
      const halfWidth = olTrack.scrollWidth / 2;
      if (halfWidth <= 0) return;
      if (olViewport.scrollLeft <= 1) {
        olViewport.scrollLeft += halfWidth;
      } else if (olViewport.scrollLeft >= halfWidth) {
        olViewport.scrollLeft -= halfWidth;
      }
    }

    function renderNeonMarquee() {
      const primary = document.getElementById('ol-group-primary');
      const clone = document.getElementById('ol-group-clone');
      if (!primary || !clone) return;

      const probLabel = currentLang === 'en' ? 'ISSUE' : 'VẤN ĐỀ';
      const solLabel = currentLang === 'en' ? 'FIX' : 'GIẢI PHÁP';
      const items = neonSignboardData[currentLang] || neonSignboardData.vi;

      const html = items
        .map(
          (item) => `
          <article class="ol-neon-card is-${item.theme}">
            <div class="ol-neon-screen">
              <div class="ol-neon-meta">
                <span>${item.badge}</span>
                <span class="ol-neon-stat">${item.stat}</span>
              </div>
              <div class="ol-neon-center">
                <div class="ol-neon-box">${item.sign}</div>
              </div>
              <div class="ol-neon-caption">${item.caption}</div>
            </div>
            <div class="ol-rows-wrap">
              <div class="ol-row-item is-prob">
                <span class="ol-row-tag">${probLabel}</span>
                <span class="ol-row-text">${item.prob}</span>
              </div>
              <div class="ol-row-item is-sol">
                <span class="ol-row-tag">${solLabel}</span>
                <span class="ol-row-text">${item.sol}</span>
              </div>
            </div>
          </article>
        `
        )
        .join('');

      primary.innerHTML = html;
      clone.innerHTML = html;

      if (olViewport && olTrack) {
        window.requestAnimationFrame(() => {
          const halfWidth = olTrack.scrollWidth / 2;
          if (halfWidth > 0 && olViewport.scrollLeft === 0) {
            olViewport.scrollLeft = halfWidth;
          }
        });
      }
    }

    function pauseMarqueeForTouch() {
      olUserInteracting = true;
      if (olResumeTimer) clearTimeout(olResumeTimer);
    }

    function resumeMarqueeAfterTouch() {
      if (olResumeTimer) clearTimeout(olResumeTimer);
      olResumeTimer = setTimeout(() => {
        olUserInteracting = false;
      }, 900);
    }

    if (olViewport && olTrack) {
      olViewport.addEventListener('touchstart', pauseMarqueeForTouch, { passive: true });
      olViewport.addEventListener('touchend', resumeMarqueeAfterTouch, { passive: true });
      olViewport.addEventListener('touchcancel', resumeMarqueeAfterTouch, { passive: true });

      olViewport.addEventListener('mousedown', (e) => {
        olIsMouseDown = true;
        pauseMarqueeForTouch();
        olDragStartX = e.pageX - olViewport.offsetLeft;
        olDragStartScroll = olViewport.scrollLeft;
      });

      window.addEventListener('mouseup', () => {
        if (!olIsMouseDown) return;
        olIsMouseDown = false;
        resumeMarqueeAfterTouch();
      });

      olViewport.addEventListener('mousemove', (e) => {
        if (!olIsMouseDown) return;
        e.preventDefault();
        const x = e.pageX - olViewport.offsetLeft;
        const walk = (x - olDragStartX) * 1.4;
        olViewport.scrollLeft = olDragStartScroll - walk;
        normalizeMarqueeScroll();
      });

      olViewport.addEventListener('scroll', normalizeMarqueeScroll, { passive: true });

      function stepMarquee() {
        if (!olUserInteracting && !document.hidden) {
          const halfWidth = olTrack.scrollWidth / 2;
          if (halfWidth > 0 && olViewport.scrollLeft <= 1) {
            olViewport.scrollLeft += halfWidth;
          }
          olViewport.scrollLeft -= 0.65;
          normalizeMarqueeScroll();
        }
        window.requestAnimationFrame(stepMarquee);
      }
      window.requestAnimationFrame(stepMarquee);
    }

    // Language Switcher
    function applyLanguage(lang, notify = false) {
      currentLang = lang === 'en' ? 'en' : 'vi';
      try {
        localStorage.setItem('vectra_lang', currentLang);
      } catch (_) {}
      document.documentElement.lang = currentLang;
      document.title = t('page_title');

      document.querySelectorAll('.lang-btn').forEach((btn) => {
        const isActive = btn.dataset.lang === currentLang;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      });

      document.querySelectorAll('[data-i18n]').forEach((el) => {
        const val = t(el.dataset.i18n);
        if (val) el.textContent = val;
      });

      document.querySelectorAll('[data-i18n-html]').forEach((el) => {
        const val = t(el.dataset.i18nHtml);
        if (val) el.innerHTML = val;
      });

      document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
        const val = t(el.dataset.i18nPlaceholder);
        if (val) el.placeholder = val;
      });

      renderNeonMarquee();
      renderShowcaseSite(activeSiteIndex, true);
      if (notify) showToast(t('toast_lang'));
    }

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => applyLanguage(btn.dataset.lang, true));
    });

    applyLanguage(currentLang, false);
    revealPageSmoothly();
  } catch (err) {
    console.error('VECTRA init error:', err);
    document.documentElement.classList.remove('is-page-loading');
  }
});