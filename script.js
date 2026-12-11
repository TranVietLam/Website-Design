/* =========================================================
   VECTRA® — Soft Aurora & Flowing Light Ribbons Background
   + Bilingual i18n + Hero Fan + Marquee + 3D Headline + Modal
   ========================================================= */

let currentLang = localStorage.getItem('vectra_lang') === 'en' ? 'en' : 'vi';

const i18n = {
  vi: {
    page_title: 'VECTRA® — Làm Website Chỉ 500K Chuẩn Đẹp, Dễ Lên Top Google & Chốt Đơn Cao',
    nav_intro: 'Giới thiệu',
    nav_pain: 'Vấn đề',
    nav_pricing: 'Gói 500K',
    nav_empathy: 'Đồng cảm',
    nav_consult: 'Báo giá',
    nav_contact: 'Liên hệ',
    nav_cta: 'Bắt đầu dự án',
    mnav_consult: 'Nhận báo giá',
    hero_title: 'Biến khách ghé thăm<br />thành <em>khách mua hàng</em><br />ngay trên website',
    hero_desc: 'Thiết kế đẹp mắt, dễ lên Top Google và mở trang chưa tới 1 giây — giúp thương hiệu của bạn tạo niềm tin ngay từ lần đầu khách ghé thăm.',
    hero_cta_1: 'Nhận báo giá 24h',
    hero_cta_2: 'Xem gói 500K',
    hero_proof: '500+ website đã bàn giao',
    hero_pill_consult: '+ Tư vấn',
    hero_pill_food: '1. Đồ ăn',
    hero_pill_fitness: '2. Fitness',
    hero_pill_delivery: '3. Giao hàng',
    ol_label: 'Thực trạng & Giải pháp',
    ol_title: 'Một giải pháp trọn vẹn<br />cho <em>mọi điểm nghẽn</em>',
    ol_stream_run: 'Đang chạy: Trái → Phải',
    ol_stream_paused: 'Đã tạm dừng',
    ol_pause: '⏸ Tạm dừng',
    ol_resume: '▶ Chạy tiếp',
    ol_bottom_note: 'Rê chuột hoặc chạm vào thẻ để tạm dừng • Gọn, sắc nét, dễ đọc.',
    ol_cta_btn: 'Xem gói 500K ngay',
    sol_label: 'Gói duy nhất • Minh bạch chi phí',
    promo_pill: 'TRỌN GÓI 500K • TẶNG SSL, ZALO/MESSENGER & BẢO HÀNH',
    title_500k_3d: 'Làm website chỉ <span class="num-3d-pop">500K</span>',
    sub_500k_3d: 'Chuẩn đẹp, tốc độ dưới 1 giây, không phát sinh chi phí ẩn.',
    currency_vnd: 'VNĐ',
    chip_one_time: 'Thanh toán 1 lần',
    pkg1_tag: 'GÓI TIÊU CHUẨN • BÀN GIAO 2–3 NGÀY',
    pkg1_badge: 'Tiết kiệm 65%',
    pkg1_name: 'Website Bán Hàng Trọn Gói',
    pkg1_compare: 'Giá gốc: <s>1.500.000đ</s>',
    pkg1_perk: '🎁 Tặng nút Zalo/Messenger + 1 banner riêng + Chuẩn Mobile & tốc độ <1s',
    pkg1_f1: 'Giao diện sắc nét chuẩn UI/UX, tối ưu chốt đơn ngay trên trang',
    pkg1_f2: 'Mượt mà mọi điện thoại & mở trang nhanh dưới 1 giây',
    pkg1_f3: 'Gắn sẵn Form nhận đơn, nút gọi/Zalo & bộ đếm lượt truy cập',
    pkg1_f4: 'Bàn giao nhanh chỉ 2–3 ngày • Hỗ trợ & bảo hành tận tâm',
    pkg1_btn: 'Đặt làm Website 500K ngay →',
    emp_label: 'Hiểu đúng nỗi lo chủ shop',
    emp_title: 'Làm web giá rẻ nhưng <em>khó dùng</em><br />thì vẫn là lãng phí.',
    emp_c1_t: 'Web chậm, khách rớt nửa chừng',
    emp_c1_d: 'Trang tải ì ạch khiến khách tắt tab trước khi kịp xem giá và nút đặt hàng.',
    emp_c2_t: 'Vỡ giao diện trên điện thoại',
    emp_c2_d: 'Khách bấm vào link trên Zalo hay Facebook thấy chữ lệch, khó bấm nút mua.',
    emp_c3_t: 'Gọn nhẹ, dễ sửa, chốt đơn thẳng',
    emp_c3_d: 'Tối ưu hiển thị trên máy tính lẫn điện thoại, gắn sẵn Zalo/Form nhận khách ngay.',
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
    nav_empathy: 'Empathy',
    nav_consult: 'Quote',
    nav_contact: 'Contact',
    nav_cta: 'Start a Project',
    mnav_consult: 'Get a Quote',
    hero_title: 'Turn website visitors<br />into <em>paying buyers</em><br />in seconds',
    hero_desc: 'Bespoke aesthetics, top Google rankings, and sub-second page loads — helping your brand earn instant customer trust from the very first click.',
    hero_cta_1: 'Get a 24h Quote',
    hero_cta_2: 'See 500K Plan',
    hero_proof: '500+ websites delivered',
    hero_pill_consult: '+ Consult',
    hero_pill_food: '1. Food',
    hero_pill_fitness: '2. Fitness',
    hero_pill_delivery: '3. Delivery',
    ol_label: 'Problems & Solutions',
    ol_title: 'One complete solution<br />for <em>every conversion leak</em>',
    ol_stream_run: 'Running: Left → Right',
    ol_stream_paused: 'Paused',
    ol_pause: '⏸ Pause',
    ol_resume: '▶ Resume',
    ol_bottom_note: 'Hover or touch any card to pause • Crisp, minimal, easy to scan.',
    ol_cta_btn: 'See 500K Plan now',
    sol_label: 'Single Plan • Clear Pricing',
    promo_pill: 'ALL-IN 500K • FREE SSL, ZALO/CHAT & WARRANTY',
    title_500k_3d: 'Website for just <span class="num-3d-pop">500K</span>',
    sub_500k_3d: 'Crisp UI, sub-1s loading, zero hidden fees.',
    currency_vnd: 'VND',
    chip_one_time: 'One-time fee',
    pkg1_tag: 'STANDARD PLAN • 2–3 DAY DELIVERY',
    pkg1_badge: 'Save 65%',
    pkg1_name: 'All-In Sales Website',
    pkg1_compare: 'Regular: <s>1,500,000đ</s>',
    pkg1_perk: '🎁 Free Zalo/Messenger chat + 1 custom banner + Mobile-first & <1s speed',
    pkg1_f1: 'Crisp UI/UX layout engineered to convert visitors fast',
    pkg1_f2: 'Smooth across all phones & sub-second page loading',
    pkg1_f3: 'Ready-to-use inquiry form, Zalo/call buttons & visit counter',
    pkg1_f4: 'Fast 2–3 day delivery • Friendly support & warranty',
    pkg1_btn: 'Order 500K Website Now →',
    emp_label: 'Real Shop Pain Points',
    emp_title: 'Cheap websites that are <em>hard to use</em><br />still cost you sales.',
    emp_c1_t: 'Slow load, visitors bounce early',
    emp_c1_d: 'Sluggish pages make buyers close the tab before seeing your offer or order button.',
    emp_c2_t: 'Broken layout on mobile screens',
    emp_c2_d: 'Links opened from Zalo or social apps look misaligned and hard to tap.',
    emp_c3_t: 'Lightweight, easy to edit, direct orders',
    emp_c3_d: 'Clean layout on desktop and mobile with ready Zalo & inquiry buttons.',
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

// 1. Soft Aurora & Flowing Light Ribbons (No stars/dots clutter, smooth & light)
(function initAuroraRibbonBackground() {
  const container = document.getElementById('vanta-bg');
  if (!container) return;

  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) return;

  container.innerHTML = '';
  container.appendChild(canvas);

  let width = 0;
  let height = 0;
  let dpr = 1;
  let rafId = null;
  let time = 0;

  const ribbons = [
    {
      yRatio: 0.28,
      amp: 58,
      freq: 0.0024,
      speed: 0.00055,
      phase: 0.2,
      lineWidth: 2.2,
      stroke: 'rgba(251, 146, 60, 0.34)',
      glowColor: 'rgba(234, 88, 12, 0.14)',
    },
    {
      yRatio: 0.52,
      amp: 72,
      freq: 0.0019,
      speed: 0.00042,
      phase: 2.1,
      lineWidth: 1.8,
      stroke: 'rgba(56, 189, 248, 0.28)',
      glowColor: 'rgba(56, 189, 248, 0.1)',
    },
    {
      yRatio: 0.76,
      amp: 50,
      freq: 0.0028,
      speed: 0.00065,
      phase: 4.0,
      lineWidth: 1.6,
      stroke: 'rgba(249, 115, 22, 0.26)',
      glowColor: 'rgba(234, 88, 12, 0.12)',
    },
  ];

  function resizeCanvas() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function drawAuroraOrbs() {
    const pulseX = width * (0.22 + Math.sin(time * 0.4) * 0.06);
    const pulseY = height * (0.24 + Math.cos(time * 0.35) * 0.05);

    const gradA = ctx.createRadialGradient(pulseX, pulseY, 10, pulseX, pulseY, Math.max(width, height) * 0.34);
    gradA.addColorStop(0, 'rgba(234, 88, 12, 0.14)');
    gradA.addColorStop(1, 'rgba(234, 88, 12, 0)');
    ctx.fillStyle = gradA;
    ctx.fillRect(0, 0, width, height);

    const rightX = width * (0.78 + Math.cos(time * 0.3) * 0.05);
    const rightY = height * (0.62 + Math.sin(time * 0.28) * 0.05);
    const gradB = ctx.createRadialGradient(rightX, rightY, 10, rightX, rightY, Math.max(width, height) * 0.32);
    gradB.addColorStop(0, 'rgba(56, 189, 248, 0.11)');
    gradB.addColorStop(1, 'rgba(56, 189, 248, 0)');
    ctx.fillStyle = gradB;
    ctx.fillRect(0, 0, width, height);
  }

  function drawRibbons() {
    const step = width < 768 ? 18 : 12;

    ribbons.forEach((rb) => {
      const baseY = height * rb.yRatio;

      ctx.beginPath();
      for (let x = 0; x <= width + step; x += step) {
        const y =
          baseY +
          Math.sin(x * rb.freq + time * (rb.speed * 1000) + rb.phase) * rb.amp +
          Math.cos(x * rb.freq * 0.55 - time * 0.45) * (rb.amp * 0.35);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }

      ctx.lineWidth = rb.lineWidth * 7;
      ctx.strokeStyle = rb.glowColor;
      ctx.stroke();

      ctx.lineWidth = rb.lineWidth;
      ctx.strokeStyle = rb.stroke;
      ctx.stroke();
    });
  }

  function renderFrame() {
    ctx.clearRect(0, 0, width, height);
    drawAuroraOrbs();
    drawRibbons();
  }

  function loop() {
    if (document.hidden) {
      rafId = null;
      return;
    }
    time += 0.016;
    renderFrame();
    rafId = window.requestAnimationFrame(loop);
  }

  function startLoop() {
    if (rafId === null && !document.hidden) {
      rafId = window.requestAnimationFrame(loop);
    }
  }

  function stopLoop() {
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  resizeCanvas();
  renderFrame();
  startLoop();

  window.addEventListener('resize', () => {
    resizeCanvas();
    renderFrame();
  }, { passive: true });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopLoop();
    else startLoop();
  });
})();

// 2. Scroll Progress, Header & Mobile Menu (rAF throttled)
const progressBar = document.getElementById('scroll-progress');
const siteHeader = document.querySelector('.site-header');
const navLinks = document.querySelectorAll('.nav-desktop .nav-link, .mobile-menu .nav-link');
const sections = document.querySelectorAll('main section[id], footer[id]');
let scrollRafId = null;

function updateOnScroll() {
  scrollRafId = null;
  const scrollY = window.scrollY;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  if (progressBar) progressBar.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + '%';

  if (siteHeader) {
    siteHeader.classList.toggle('scrolled', scrollY > 20);
  }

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

function requestScrollUpdate() {
  if (scrollRafId === null) {
    scrollRafId = window.requestAnimationFrame(updateOnScroll);
  }
}

window.addEventListener('scroll', requestScrollUpdate, { passive: true });
updateOnScroll();

const mobileToggle = document.getElementById('mobile-toggle');
const mobileMenu = document.getElementById('mobile-menu');
if (mobileToggle && mobileMenu) {
  function setMobileMenu(isOpen) {
    mobileMenu.classList.toggle('open', isOpen);
    if (siteHeader) siteHeader.classList.toggle('menu-open', isOpen);
    mobileToggle.textContent = isOpen ? '✕' : '☰';
    mobileToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  }

  mobileToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = mobileMenu.classList.contains('open');
    setMobileMenu(!isOpen);
  });

  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMobileMenu(false));
  });

  document.addEventListener('click', (e) => {
    if (!mobileMenu.contains(e.target) && !mobileToggle.contains(e.target)) {
      setMobileMenu(false);
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth >= 1024 && mobileMenu.classList.contains('open')) {
      setMobileMenu(false);
    }
  }, { passive: true });
}

// 3. Hero Right: 3-Website Search & Fan
const showcaseSites = {
  vi: [
    {
      searchText: 'Đồ ăn: Chạm là thèm, mở là đặt',
      badge: 'Mẫu Đồ ăn',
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
        circleVal: '68K',
        circleLab: 'SIZE L',
        r1Left: 'Thêm phô mai đút lò',
        r1Right: '+14.000đ',
        r2Left: 'Thêm trà đào cam sả',
        r2Right: '+18.000đ',
        addBtn: '+ Thêm vào giỏ món',
        requestLabel: 'Website Đồ ăn — Page inside chi tiết món',
      },
    },
    {
      searchText: 'Fitness: Giữ dáng gọn, giữ nhịp đều',
      badge: 'Mẫu Fitness',
      pubText: 'Đã xuất bản',
      isFitness: true,
      left: {
        kicker: 'NHẬT KÝ TẬP',
        session: 'BUỔI #18',
        titleTop: 'NHỊP TẬP',
        titleSub: 'THỰC CHIẾN',
        image: 'assets/gym-left.jpg',
        badge: 'FORM CHUẨN 💪',
        rows: [
          { label: 'Squat & Deadlift', val: '4 hiệp' },
          { label: 'Nhịp tim TB', val: '138 bpm' },
          { label: 'Tuân thủ lịch', val: '94%' },
        ],
        requestLabel: 'Website Fitness — Trang phụ Nhật ký tập',
      },
      center: {
        topName: 'APEX FITNESS',
        image: 'assets/demo-gym.jpg',
        title: 'Apex Fitness Studio',
        cta: 'Khóa tập luyện • Từ 499K',
        s1Val: '12',
        s1Lab: 'tuần tập',
        s2Val: '36',
        s2Lab: 'buổi PT',
        s3Val: '4.9★',
        s3Lab: 'học viên',
        thumbImg: 'assets/demo-gym.jpg',
        statBig: '30',
        statLab: 'ngày',
        floatCta: 'Làm Web Fitness ngay ↗',
        requestLabel: 'Website Fitness — Trang chủ',
      },
      right: {
        topLeft: 'ĐẶT LỊCH',
        topRight: 'THỨ 5',
        title: 'Chốt Lịch<br/><em>Buổi Tập</em>',
        image: 'assets/gym-right.jpg',
        coachTag: 'HLV Minh Khang',
        slots: [
          { time: '06:30', active: false },
          { time: '17:30', active: true },
          { time: '19:00', active: false },
        ],
        confirmBtn: 'Chốt lịch 17:30 →',
        requestLabel: 'Website Fitness — Trang phụ Chốt lịch tập',
      },
    },
    {
      searchText: 'Giao hàng: Nhanh tới tay, rõ từng km',
      badge: 'Mẫu Giao hàng',
      pubText: 'Đã xuất bản',
      left: {
        avatar: '🛵',
        brand: 'Swift Food',
        sub: 'giao đồ ăn siêu tốc',
        badge: 'SIÊU TỐC',
        titleTop: 'GIAO ĐỒ',
        titleSub: 'ĂN NHANH',
        desc: 'Giữ nhiệt chuẩn vị, giao tận tay trong 20–30 phút',
        image: 'assets/demo-healthy.jpg',
        pill: '20 PHÚT ⚡',
        c1Val: '2H',
        c1Lab: 'nội thành',
        c2Val: '15K',
        c2Lab: 'từ',
        requestLabel: 'Website Giao hàng — Giao đồ ăn nhanh',
      },
      center: {
        topName: 'SWIFT EXPRESS',
        image: 'assets/delibox.jpg',
        title: 'Delivery Dispatch',
        cta: 'Đặt giao hàng ngay • 24/7',
        s1Val: '210K',
        s1Lab: 'đơn/tháng',
        s2Val: '99.4%',
        s2Lab: 'đúng hẹn',
        s3Val: '0.7s',
        s3Lab: 'tải trang',
        thumbImg: 'assets/demo-delivery.jpg',
        statBig: '24/7',
        statLab: 'vận hành',
        floatCta: 'Làm Web Giao hàng ngay ↗',
        requestLabel: 'Website Giao hàng — Trang chủ',
      },
      right: {
        topLeft: '← MENU / MÓN',
        topRight: 'CHI TIẾT MÓN',
        title: 'Combo Cơm Bò<br/><em>Trứng Lòng Đào</em>',
        image: 'assets/demo-healthy.jpg',
        circleVal: '64K',
        circleLab: 'GIỮ NHIỆT',
        r1Left: 'Thêm kim chi giòn',
        r1Right: '+10.000đ',
        r2Left: 'Giao nóng trong 20p',
        r2Right: 'Sẵn sàng',
        addBtn: '+ Đặt giao món ngay',
        requestLabel: 'Website Giao hàng — Page inside món ăn',
      },
    },
  ],
  en: [
    {
      searchText: 'Food: Crave it, tap it, taste it',
      badge: 'Food Template',
      pubText: 'Published',
      left: {
        avatar: '🍜',
        brand: 'VECTRA Bistro',
        sub: 'fresh daily menu',
        badge: 'FRESH',
        titleTop: 'FOOD',
        titleSub: 'PRODUCTS',
        desc: 'Hot dishes, rich toppings, instant online ordering',
        image: 'assets/demo-healthy.jpg',
        pill: 'HOT DISH 🔥',
        c1Val: '28+',
        c1Lab: 'dishes',
        c2Val: '$2',
        c2Lab: 'from',
        requestLabel: 'Food Website — Dishes',
      },
      center: {
        topName: 'VECTRA BISTRO',
        image: 'assets/demo-healthy.jpg',
        title: 'Fresh Kitchen Hub',
        cta: 'Order hot dishes • 24/7',
        s1Val: '28+',
        s1Lab: 'dishes',
        s2Val: '1.2K+',
        s2Lab: 'orders/mo',
        s3Val: '25m',
        s3Lab: 'delivery',
        thumbImg: 'assets/demo-healthy.jpg',
        statBig: '4.9★',
        statLab: 'loved',
        floatCta: 'Build Food Site ↗',
        requestLabel: 'Food Website — Home',
      },
      right: {
        topLeft: '← MENU / DISH',
        topRight: 'DISH DETAIL',
        title: 'Creamy Mushroom<br/><em>Pasta Bowl</em>',
        image: 'assets/demo-healthy.jpg',
        circleVal: '$3.5',
        circleLab: 'LARGE',
        r1Left: 'Baked parmesan crust',
        r1Right: '+$0.55',
        r2Left: 'Peach lemongrass tea',
        r2Right: '+$0.75',
        addBtn: '+ Add dish to bag',
        requestLabel: 'Food Website — Dish Detail Inside Page',
      },
    },
    {
      searchText: 'Fitness: Sharp form, steady rhythm',
      badge: 'Fitness Template',
      pubText: 'Published',
      isFitness: true,
      left: {
        kicker: 'WORKOUT LOG',
        session: 'DAY #18',
        titleTop: 'TRAINING',
        titleSub: 'RHYTHM',
        image: 'assets/gym-left.jpg',
        badge: 'SOLID FORM 💪',
        rows: [
          { label: 'Squat & Deadlift', val: '4 sets' },
          { label: 'Avg Heart Rate', val: '138 bpm' },
          { label: 'Schedule Hit', val: '94%' },
        ],
        requestLabel: 'Fitness Website — Workout Log Subpage',
      },
      center: {
        topName: 'APEX FITNESS',
        image: 'assets/demo-gym.jpg',
        title: 'Apex Fitness Studio',
        cta: 'Workout plans • From $49',
        s1Val: '12',
        s1Lab: 'weeks',
        s2Val: '36',
        s2Lab: 'sessions',
        s3Val: '4.9★',
        s3Lab: 'members',
        thumbImg: 'assets/demo-gym.jpg',
        statBig: '30',
        statLab: 'days',
        floatCta: 'Build Fitness Site ↗',
        requestLabel: 'Fitness Website — Home',
      },
      right: {
        topLeft: 'BOOKING',
        topRight: 'THU',
        title: 'Book<br/><em>Session</em>',
        image: 'assets/gym-right.jpg',
        coachTag: 'Coach Minh',
        slots: [
          { time: '06:30', active: false },
          { time: '17:30', active: true },
          { time: '19:00', active: false },
        ],
        confirmBtn: 'Lock 17:30 slot →',
        requestLabel: 'Fitness Website — Session Booking Subpage',
      },
    },
    {
      searchText: 'Delivery: Fast to door, clear every mile',
      badge: 'Delivery Template',
      pubText: 'Published',
      left: {
        avatar: '🛵',
        brand: 'Swift Food',
        sub: 'express meal delivery',
        badge: 'EXPRESS',
        titleTop: 'FOOD',
        titleSub: 'DELIVERY',
        desc: 'Thermal-sealed food delivered in 20–30 minutes',
        image: 'assets/demo-healthy.jpg',
        pill: '20 MIN ⚡',
        c1Val: '2H',
        c1Lab: 'local',
        c2Val: '$1.5',
        c2Lab: 'from',
        requestLabel: 'Delivery Website — Food Delivery',
      },
      center: {
        topName: 'SWIFT EXPRESS',
        image: 'assets/delibox.jpg',
        title: 'Swift Dispatch Hub',
        cta: 'Book delivery now • 24/7',
        s1Val: '210K',
        s1Lab: 'orders/mo',
        s2Val: '99.4%',
        s2Lab: 'on-time',
        s3Val: '0.7s',
        s3Lab: 'load',
        thumbImg: 'assets/demo-delivery.jpg',
        statBig: '24/7',
        statLab: 'active',
        floatCta: 'Build Delivery Site ↗',
        requestLabel: 'Delivery Website — Home',
      },
      right: {
        topLeft: '← MENU / DISH',
        topRight: 'DISH DETAIL',
        title: 'Beef Rice Bowl &amp;<br/><em>Soft Egg</em>',
        image: 'assets/demo-healthy.jpg',
        circleVal: '$3.2',
        circleLab: 'THERMAL',
        r1Left: 'Crispy kimchi side',
        r1Right: '+$0.40',
        r2Left: '20m hot drop-off',
        r2Right: 'Ready',
        addBtn: '+ Order hot dish',
        requestLabel: 'Delivery Website — Dish Inside Page',
      },
    },
  ],
};

let activeSiteIdx = 0;
let typeTimer = null;
let cycleTimer = null;
let charCursor = 0;

function triggerFanUnfold(stage) {
  stage.classList.remove('is-fan-unfold');
  window.requestAnimationFrame(() => {
    stage.classList.add('is-fan-unfold');
  });
}

function renderHeroFanCards() {
  const stage = document.getElementById('ai-fan-stage');
  if (!stage) return;
  const list = showcaseSites[currentLang] || showcaseSites.vi;
  const site = list[activeSiteIdx] || list[0];

  if (site.isFitness) {
    stage.innerHTML = `
      <div class="ai-fan-card is-left fit-log-card" data-req-label="${site.left.requestLabel}">
        <div class="fit-log-top">
          <span class="fit-log-kicker">${site.left.kicker}</span>
          <span class="fit-log-session">${site.left.session}</span>
        </div>
        <div class="fit-log-heading">${site.left.titleTop}<span>${site.left.titleSub}</span></div>
        <div class="fit-log-media">
          <img src="${site.left.image}" alt="${site.left.titleTop} ${site.left.titleSub}" loading="eager" decoding="async" onerror="this.src='assets/demo-gym.jpg'" />
          <span class="fit-log-badge">${site.left.badge}</span>
        </div>
        <div class="fit-log-rows">
          ${site.left.rows.map((r) => `<div class="fit-log-row"><span>${r.label}</span><strong>${r.val}</strong></div>`).join('')}
        </div>
      </div>

      <div class="ai-fan-card is-center fit-center-card" data-req-label="${site.center.requestLabel}">
        <span class="ai-pub-badge"><i>✓</i> ${site.pubText}</span>
        <div class="ai-gym-hero">
          <div class="ai-gym-topbar">
            <span class="ai-gym-name">${site.center.topName}</span>
            <span class="ai-gym-menu">☰</span>
          </div>
          <img src="${site.center.image}" alt="${site.center.title}" loading="eager" decoding="async" />
        </div>
        <div class="ai-gym-body">
          <div class="ai-gym-title">${site.center.title}</div>
          <span class="ai-gym-cta">${site.center.cta}</span>
          <div class="ai-gym-stats">
            <div><strong>${site.center.s1Val}</strong><span>${site.center.s1Lab}</span></div>
            <div><strong>${site.center.s2Val}</strong><span>${site.center.s2Lab}</span></div>
            <div><strong>${site.center.s3Val}</strong><span>${site.center.s3Lab}</span></div>
          </div>
          <div class="ai-gym-thumbs">
            <div class="ai-gym-thumb-box"><img src="${site.center.thumbImg}" alt="" loading="eager" decoding="async" /></div>
            <div class="ai-gym-thumb-box"><strong>${site.center.statBig}</strong><span>${site.center.statLab}</span></div>
          </div>
        </div>
        <span class="ai-float-cta">${site.center.floatCta}</span>
      </div>

      <div class="ai-fan-card is-right fit-book-card" data-req-label="${site.right.requestLabel}">
        <div class="fit-book-header">
          <span>${site.right.topLeft}</span>
          <span>${site.right.topRight}</span>
        </div>
        <div class="fit-book-title">${site.right.title}</div>
        <div class="fit-book-photo">
          <img src="${site.right.image}" alt="" loading="eager" decoding="async" onerror="this.src='assets/demo-gym.jpg'" />
          <span class="fit-book-coach">${site.right.coachTag}</span>
        </div>
        <div class="fit-book-slots">
          ${site.right.slots.map((s) => `<div class="fit-slot ${s.active ? 'is-picked' : ''}">${s.time}</div>`).join('')}
        </div>
        <div class="fit-book-confirm">${site.right.confirmBtn}</div>
      </div>
    `;
  } else {
    stage.innerHTML = `
      <div class="ai-fan-card is-left" data-req-label="${site.left.requestLabel}">
        <div class="ai-hl-head">
          <div class="ai-hl-brand-wrap">
            <span class="ai-hl-avatar">${site.left.avatar}</span>
            <div class="ai-hl-brand">${site.left.brand}<span>${site.left.sub}</span></div>
          </div>
          <span class="ai-hl-tag-pill">${site.left.badge}</span>
        </div>
        <div class="ai-hl-title">${site.left.titleTop}<span>${site.left.titleSub}</span></div>
        <div class="ai-hl-sub">${site.left.desc}</div>
        <div class="ai-hl-photo">
          <img src="${site.left.image}" alt="${site.left.titleTop} ${site.left.titleSub}" loading="eager" decoding="async" />
          <span class="ai-hl-pill-time">${site.left.pill}</span>
        </div>
        <div class="ai-hl-chips">
          <div class="ai-hl-chip">${site.left.c1Val}<span>${site.left.c1Lab}</span></div>
          <div class="ai-hl-chip">${site.left.c2Val}<span>${site.left.c2Lab}</span></div>
        </div>
      </div>

      <div class="ai-fan-card is-center" data-req-label="${site.center.requestLabel}">
        <span class="ai-pub-badge"><i>✓</i> ${site.pubText}</span>
        <div class="ai-gym-hero">
          <div class="ai-gym-topbar">
            <span class="ai-gym-name">${site.center.topName}</span>
            <span class="ai-gym-menu">☰</span>
          </div>
          <img src="${site.center.image}" alt="${site.center.title}" loading="eager" decoding="async" />
        </div>
        <div class="ai-gym-body">
          <div class="ai-gym-title">${site.center.title}</div>
          <span class="ai-gym-cta">${site.center.cta}</span>
          <div class="ai-gym-stats">
            <div><strong>${site.center.s1Val}</strong><span>${site.center.s1Lab}</span></div>
            <div><strong>${site.center.s2Val}</strong><span>${site.center.s2Lab}</span></div>
            <div><strong>${site.center.s3Val}</strong><span>${site.center.s3Lab}</span></div>
          </div>
          <div class="ai-gym-thumbs">
            <div class="ai-gym-thumb-box"><img src="${site.center.thumbImg}" alt="" loading="eager" decoding="async" /></div>
            <div class="ai-gym-thumb-box"><strong>${site.center.statBig}</strong><span>${site.center.statLab}</span></div>
          </div>
        </div>
        <span class="ai-float-cta">${site.center.floatCta}</span>
      </div>

      <div class="ai-fan-card is-right" data-req-label="${site.right.requestLabel}">
        <div class="ai-dl-top">
          <span>${site.right.topLeft}</span>
          <span>${site.right.topRight}</span>
        </div>
        <div class="ai-dl-title">${site.right.title}</div>
        <div class="ai-dl-photo">
          <img src="${site.right.image}" alt="" loading="eager" decoding="async" />
          <div class="ai-dl-price-circle">${site.right.circleVal}<span>${site.right.circleLab}</span></div>
        </div>
        <div class="ai-dl-rows">
          <div><span>${site.right.r1Left}</span><b>${site.right.r1Right}</b></div>
          <div><span>${site.right.r2Left}</span><b>${site.right.r2Right}</b></div>
        </div>
        <div class="ai-dl-add-btn">${site.right.addBtn}</div>
      </div>
    `;
  }

  triggerFanUnfold(stage);

  stage.querySelectorAll('.ai-fan-card').forEach((card) => {
    card.addEventListener('click', () => {
      openPkgModal(card.dataset.reqLabel || site.badge);
    });
  });
}

function startTypingForCurrentSite() {
  clearTimeout(typeTimer);
  const typedEl = document.getElementById('hero-search-typed');
  const list = showcaseSites[currentLang] || showcaseSites.vi;
  const site = list[activeSiteIdx] || list[0];
  if (!typedEl) return;

  const fullText = site.searchText;
  charCursor = 0;
  typedEl.textContent = '';

  function step() {
    if (charCursor <= fullText.length) {
      typedEl.textContent = fullText.slice(0, charCursor);
      charCursor += 1;
      typeTimer = setTimeout(step, 34);
    }
  }
  step();
}

function selectShowcaseSite(idx, restartAutoCycle) {
  const list = showcaseSites[currentLang] || showcaseSites.vi;
  activeSiteIdx = ((idx % list.length) + list.length) % list.length;

  document.querySelectorAll('.hero-site-switcher .site-pill').forEach((pill, i) => {
    pill.classList.toggle('active', i === activeSiteIdx);
  });

  renderHeroFanCards();
  startTypingForCurrentSite();

  if (restartAutoCycle) {
    clearInterval(cycleTimer);
    cycleTimer = setInterval(() => {
      if (!document.hidden) {
        selectShowcaseSite(activeSiteIdx + 1, false);
      }
    }, 6800);
  }
}

document.querySelectorAll('.hero-site-switcher .site-pill').forEach((pill) => {
  pill.addEventListener('click', (e) => {
    e.stopPropagation();
    const idx = parseInt(pill.dataset.siteIdx, 10) || 0;
    selectShowcaseSite(idx, true);
  });
});

const heroSearchTrigger = document.getElementById('hero-search-trigger');
if (heroSearchTrigger) {
  heroSearchTrigger.addEventListener('click', () => {
    const list = showcaseSites[currentLang] || showcaseSites.vi;
    const site = list[activeSiteIdx] || list[0];
    openPkgModal(site.badge);
  });
  heroSearchTrigger.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      const list = showcaseSites[currentLang] || showcaseSites.vi;
      const site = list[activeSiteIdx] || list[0];
      openPkgModal(site.badge);
    }
  });
}

// 4. One-Link Pain & Solution — Neon Signboard Left-to-Right Marquee
const oneLinkData = {
  vi: [
    {
      theme: 'is-orange',
      code: '01 / GIAO DIỆN',
      stat: '+240% ĐƠN',
      neon: 'UI ĐỘC BẢN',
      caption: 'Giao diện độc quyền thương hiệu',
      prob: 'Web giống đối thủ, khách lướt qua.',
      sol: 'Thiết kế riêng, tạo niềm tin ngay.',
    },
    {
      theme: 'is-emerald',
      code: '02 / TỐC ĐỘ',
      stat: '0.7s',
      neon: 'TẢI DƯỚI 1S',
      caption: 'Tốc độ tải dưới 1 giây',
      prob: 'Tải chậm quá 3s, khách thoát ngay.',
      sol: 'Mở trang dưới 1s, giữ trọn khách.',
    },
    {
      theme: 'is-amber',
      code: '03 / ĐIỆN THOẠI',
      stat: '2.4x ĐƠN',
      neon: 'MOBILE CHUẨN',
      caption: 'Chuẩn trải nghiệm điện thoại',
      prob: 'Chữ nhỏ khó bấm trên điện thoại.',
      sol: 'Vừa khung tay, chốt đơn 1 chạm.',
    },
    {
      theme: 'is-sky',
      code: '04 / GOOGLE',
      stat: 'TOP 3',
      neon: 'TOP 1 GOOGLE',
      caption: 'Lên Top Google bền vững',
      prob: 'Tắt quảng cáo là hết khách hỏi.',
      sol: 'Lên Top tự nhiên, khách tìm đều.',
    },
  ],
  en: [
    {
      theme: 'is-orange',
      code: '01 / INTERFACE',
      stat: '+240% LEADS',
      neon: 'BESPOKE UI',
      caption: 'Bespoke Brand Interface',
      prob: 'Looks like rivals, visitors leave.',
      sol: 'Custom design, instant trust.',
    },
    {
      theme: 'is-emerald',
      code: '02 / SPEED',
      stat: '0.7s',
      neon: 'SUB-1S LOAD',
      caption: 'Sub-1s Page Speed',
      prob: 'Over 3s load time kills sales.',
      sol: 'Opens under 1s, keeps buyers.',
    },
    {
      theme: 'is-amber',
      code: '03 / MOBILE',
      stat: '2.4x SALES',
      neon: 'MOBILE FIRST',
      caption: 'Thumb-Friendly Mobile',
      prob: 'Tiny text & hard taps on mobile.',
      sol: 'Fits one hand, one-tap order.',
    },
    {
      theme: 'is-sky',
      code: '04 / GOOGLE',
      stat: 'TOP 3',
      neon: 'GOOGLE TOP',
      caption: 'Organic Google Top',
      prob: 'Stop ads and inquiries vanish.',
      sol: 'Organic Top rank, steady leads.',
    },
  ],
};

let isOlPaused = false;

function syncOlPauseUI() {
  const viewport = document.getElementById('ol-marquee-viewport');
  const statusEl = document.getElementById('ol-stream-label');
  const btnEl = document.getElementById('ol-pause-btn');
  if (viewport) viewport.classList.toggle('is-paused', isOlPaused);
  if (statusEl) statusEl.textContent = isOlPaused ? t('ol_stream_paused') : t('ol_stream_run');
  if (btnEl) btnEl.textContent = isOlPaused ? t('ol_resume') : t('ol_pause');
}

function renderOneLink() {
  const list = oneLinkData[currentLang] || oneLinkData.vi;
  const primaryEl = document.getElementById('ol-group-primary');
  const cloneEl = document.getElementById('ol-group-clone');
  if (!primaryEl || !cloneEl) return;

  const probLabel = currentLang === 'en' ? 'Reality' : 'Thực trạng';
  const solLabel = currentLang === 'en' ? 'Solution' : 'Giải pháp';

  const cardsHtml = list.map((item) => `
    <article class="ol-neon-card ${item.theme}">
      <div class="ol-neon-screen">
        <div class="ol-neon-meta">
          <span>${item.code}</span>
          <span class="ol-neon-stat">${item.stat}</span>
        </div>
        <div class="ol-neon-center">
          <div class="ol-neon-box">${item.neon}</div>
        </div>
        <div class="ol-neon-caption">${item.caption}</div>
      </div>
      <div class="ol-rows-wrap">
        <div class="ol-row-item is-prob">
          <span class="ol-row-tag">${probLabel}</span>
          <p class="ol-row-text">${item.prob}</p>
        </div>
        <div class="ol-row-item is-sol">
          <span class="ol-row-tag">${solLabel}</span>
          <p class="ol-row-text">${item.sol}</p>
        </div>
      </div>
    </article>
  `).join('');

  primaryEl.innerHTML = cardsHtml;
  cloneEl.innerHTML = cardsHtml;
  syncOlPauseUI();
}

const olPauseBtn = document.getElementById('ol-pause-btn');
if (olPauseBtn) {
  olPauseBtn.addEventListener('click', () => {
    isOlPaused = !isOlPaused;
    syncOlPauseUI();
  });
}

const olViewport = document.getElementById('ol-marquee-viewport');
if (olViewport) {
  olViewport.addEventListener('touchstart', () => {
    if (!isOlPaused) olViewport.classList.add('is-paused');
  }, { passive: true });
  olViewport.addEventListener('touchend', () => {
    if (!isOlPaused) olViewport.classList.remove('is-paused');
  }, { passive: true });
}

// 5. Language Switcher Controller
function applyLanguage(lang, showNotice) {
  currentLang = lang === 'en' ? 'en' : 'vi';
  localStorage.setItem('vectra_lang', currentLang);
  document.documentElement.lang = currentLang;
  document.title = t('page_title');

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    const isActive = btn.dataset.lang === currentLang;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
  });

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (i18n[currentLang][key] !== undefined) {
      el.textContent = i18n[currentLang][key];
    }
  });

  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const key = el.getAttribute('data-i18n-html');
    if (i18n[currentLang][key] !== undefined) {
      el.innerHTML = i18n[currentLang][key];
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (i18n[currentLang][key] !== undefined) {
      el.setAttribute('placeholder', i18n[currentLang][key]);
    }
  });

  renderOneLink();
  selectShowcaseSite(activeSiteIdx, true);

  if (showNotice) {
    showToast(t('toast_lang'));
  }
}

document.querySelectorAll('.lang-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    if (btn.dataset.lang !== currentLang) {
      applyLanguage(btn.dataset.lang, true);
    }
  });
});

// 6. Call Action Modal, Compact Quote Form & Copy Helper
const pkgModal = document.getElementById('pkg-modal');
const pkgModalBadge = document.getElementById('pkg-modal-badge');
const pkgModalClose = document.getElementById('pkg-modal-close');
const pkgQuickForm = document.getElementById('pkg-quick-form');
const pkgFormMsg = document.getElementById('pkg-form-msg');
let activeModalPkg = 'Website 500K (500.000VNĐ)';

function syncBodyScrollLock() {
  const modalOpen = pkgModal && pkgModal.classList.contains('open');
  document.body.style.overflow = modalOpen ? 'hidden' : '';
}

function openPkgModal(pkgName) {
  activeModalPkg = pkgName || 'Website 500K (500.000VNĐ)';
  if (pkgModalBadge) pkgModalBadge.textContent = activeModalPkg;
  if (pkgFormMsg) {
    pkgFormMsg.className = 'form-msg';
    pkgFormMsg.textContent = '';
  }
  const reqInput = document.getElementById('pkg-req');
  if (reqInput && !reqInput.value.trim()) {
    reqInput.placeholder = `${t('modal_req_ph')} (${activeModalPkg})`;
  }
  if (pkgModal) {
    pkgModal.classList.add('open');
    syncBodyScrollLock();
    const phoneInput = document.getElementById('pkg-phone');
    if (phoneInput) setTimeout(() => phoneInput.focus(), 60);
  }
}

function closePkgModal() {
  if (!pkgModal) return;
  pkgModal.classList.remove('open');
  syncBodyScrollLock();
}

document.querySelectorAll('.select-pkg').forEach((btn) => {
  btn.addEventListener('click', () => {
    const pkgVal = btn.dataset.pkg || 'Website 500K (500.000VNĐ)';
    openPkgModal(pkgVal);
  });
});

if (pkgModalClose) pkgModalClose.addEventListener('click', closePkgModal);
if (pkgModal) {
  pkgModal.addEventListener('click', (e) => {
    if (e.target === pkgModal) closePkgModal();
  });
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && pkgModal && pkgModal.classList.contains('open')) {
    closePkgModal();
  }
});

if (pkgQuickForm) {
  pkgQuickForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const phone = document.getElementById('pkg-phone').value.trim();
    const req = document.getElementById('pkg-req').value.trim();

    if (!phone || !req) {
      pkgFormMsg.className = 'form-msg error';
      pkgFormMsg.textContent = t('modal_err');
      return;
    }

    pkgFormMsg.className = 'form-msg success';
    pkgFormMsg.textContent = t('modal_ok')(activeModalPkg, phone, req);
    pkgQuickForm.reset();
  });
}

const form = document.getElementById('lead-form');
const formMsg = document.getElementById('form-msg');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const phone = document.getElementById('phone').value.trim();
    const note = document.getElementById('note').value.trim();

    if (!phone) {
      formMsg.className = 'form-msg error';
      formMsg.textContent = t('form_error');
      return;
    }

    formMsg.className = 'form-msg success';
    formMsg.textContent = t('form_success')(phone, note);
    form.reset();
  });
}

function showToast(text) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = text;
  toast.classList.add('show');
  clearTimeout(window._toastId);
  window._toastId = setTimeout(() => toast.classList.remove('show'), 2400);
}

document.querySelectorAll('.copy-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const val = btn.dataset.copy;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(val).then(() => showToast(t('toast_copied') + val)).catch(() => fallbackCopy(val));
    } else {
      fallbackCopy(val);
    }
  });
});

function fallbackCopy(val) {
  const ta = document.createElement('textarea');
  ta.value = val;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
    showToast(t('toast_copied') + val);
  } catch (err) {}
  document.body.removeChild(ta);
}

// 7. Scroll Reveal & 3D Headline Scroll Activation
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

const title3dEl = document.querySelector('.title-3d-extrude');
if (title3dEl) {
  const headline3dObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-3d-active');
        headline3dObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });
  headline3dObserver.observe(title3dEl);
}

// Initialize
applyLanguage(currentLang, false);