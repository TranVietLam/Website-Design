/* =========================================================
   VECTRA® — Interactive Landing Script
   Global 3D Background + Smooth Page Load + Auto Cycle 3 Templates
   + Modern Browser/App 3-Card Fan + Zoom Problem->Solution Cards
   + GSAP + VanillaTilt + Modal + VI/EN i18n
   ========================================================= */

(function () {
  'use strict';

  const HERO_TEMPLATES = [
    {
      id: 'food',
      label: '1. Đồ ăn',
      searchText: 'Đồ ăn: Menu món nóng, đặt giao nhanh 25p',
      center: {
        badge: '✓ Đã xuất bản',
        heroImg: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80',
        topLeft: 'BẾP VECTRA',
        title: 'Bếp Ngon Mỗi Ngày',
        cta: 'Đặt món nóng ngay • 24/7',
        stats: [
          { val: '28+', sub: 'món ngon' },
          { val: '1.2K+', sub: 'đơn/tháng' },
          { val: '25p', sub: 'giao tới' }
        ],
        thumbImg: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=400&q=80',
        ratingVal: '4.9★',
        ratingSub: 'khách mê',
        floatCta: 'Làm Web Đồ ăn ngay ↗'
      },
      left: {
        brand: 'Bếp Nhà VECTRA',
        sub: 'Món ngon mỗi ngày',
        tag: 'MÓN HOT',
        title: 'MÓN ĐỒ <span>ĂN NGON</span>',
        desc: 'Menu món nóng hổi, topping đầy đặn, đặt giao ngay.',
        img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=500&q=80',
        timeBadge: '20–30 phút',
        chips: [
          { val: '28+', sub: 'món ăn' },
          { val: '39K', sub: 'từ' }
        ]
      },
      right: {
        topLeft: 'MENU / MÓN',
        topRight: 'CHI TIẾT MÓN',
        title: 'Sốt Kem <em>Tươi</em>',
        img: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=500&q=80',
        priceMain: '49K',
        priceSub: '1 phần',
        rows: [
          ['+Phô mai, xúc xích', 'Đầy đặn'],
          ['Giao nóng tận tay', '20–30 phút'],
          ['Combo nhóm 3+', 'Giảm 15%']
        ],
        btnText: 'Thêm vào giỏ đặt ngay'
      }
    },
    {
      id: 'fitness',
      label: '2. Fitness',
      searchText: 'Fitness: Lịch tập PT, đăng ký tập thử 1 chạm',
      center: {
        badge: '✓ Đã xuất bản',
        heroImg: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=600&q=80',
        topLeft: 'VECTRA GYM',
        title: 'FitStudio Pro',
        cta: 'Đăng ký tập thử miễn phí • 1:1 PT',
        stats: [
          { val: '12', sub: 'PT chuyên sâu' },
          { val: '450+', sub: 'hội viên' },
          { val: '60p', sub: 'mỗi buổi' }
        ],
        thumbImg: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=400&q=80',
        ratingVal: '4.9★',
        ratingSub: 'đánh giá',
        floatCta: 'Làm Web Fitness ngay ↗'
      },
      left: {
        brand: 'VECTRA FitClub',
        sub: 'Theo dõi buổi tập',
        tag: 'LỘ TRÌNH PT',
        title: 'SIẾT CƠ &amp; <span>TĂNG LỰC</span>',
        desc: 'Theo sát chỉ số từng tuần, chỉnh dáng chuẩn xác.',
        img: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=500&q=80',
        timeBadge: '4 buổi/tuần',
        chips: [
          { val: '-4.2kg', sub: 'sau 6 tuần' },
          { val: '99K', sub: 'tập thử' }
        ]
      },
      right: {
        topLeft: 'LỊCH TẬP / PT',
        topRight: 'ĐẶT LỊCH',
        title: 'Khung Giờ <em>Vàng</em>',
        img: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=500&q=80',
        priceMain: '99K',
        priceSub: 'Buổi thử',
        rows: [
          ['HLV Minh Anh', '07:30 • Sáng'],
          ['HLV Quốc Bảo', '17:30 • Chiều'],
          ['HLV Thanh Vy', '19:00 • Tối']
        ],
        btnText: 'Giữ lịch tập thử ngay'
      }
    },
    {
      id: 'delivery',
      label: '3. Giao hàng',
      searchText: 'Giao hàng: Tra cứu vận đơn, đặt xe giao hỏa tốc',
      center: {
        badge: '✓ Đã xuất bản',
        heroImg: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80',
        topLeft: 'VECTRA EXPRESS',
        title: 'Giao Nhanh 2H',
        cta: 'Đặt đơn giao hỏa tốc • Nội thành',
        stats: [
          { val: '2H', sub: 'nội thành' },
          { val: '99.4%', sub: 'đúng hẹn' },
          { val: '24/7', sub: 'tài xế' }
        ],
        thumbImg: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=400&q=80',
        ratingVal: '4.8★',
        ratingSub: 'shop tin dùng',
        floatCta: 'Làm Web Giao hàng ngay ↗'
      },
      left: {
        brand: 'VECTRA Express',
        sub: 'Giao hàng nội thành',
        tag: 'HỎA TỐC',
        title: 'GIAO HÀNG <span>SIÊU TỐC</span>',
        desc: 'Lấy hàng tận nơi, cập nhật trạng thái rõ ràng.',
        img: 'https://images.unsplash.com/photo-1616401784845-180882ba9ba8?auto=format&fit=crop&w=500&q=80',
        timeBadge: 'Lấy sau 15p',
        chips: [
          { val: '2H', sub: 'giao tới' },
          { val: '15K', sub: 'từ' }
        ]
      },
      right: {
        topLeft: 'VẬN ĐƠN / XE',
        topRight: 'TẠO ĐƠN',
        title: 'Giao Tận <em>Cửa</em>',
        img: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=500&q=80',
        priceMain: '15K',
        priceSub: 'Mỗi đơn',
        rows: [
          ['Xe máy nội thành', 'Dưới 10kg'],
          ['Xe tải van gọn', 'Hàng cồng kềnh'],
          ['Thu hộ COD nhanh', 'Đối soát ngày']
        ],
        btnText: 'Tạo đơn giao ngay'
      }
    }
  ];

  const ZOOM_PROBLEM_SOLUTION_ITEMS = [
    {
      num: '01',
      painIcon: 'clock',
      solIcon: 'zap',
      painTitle: 'Web tải chậm, khách rời sớm',
      painDesc: 'Mở trang lâu khiến khách thoát trước khi xem.',
      metric: '< 1s tải',
      solTitle: 'Mở mượt dưới 1 giây',
      solDesc: 'Tối ưu tốc độ ngay từ giây đầu mở trang.'
    },
    {
      num: '02',
      painIcon: 'smartphone',
      solIcon: 'check-circle-2',
      painTitle: 'Vỡ khung trên điện thoại',
      painDesc: 'Mở từ Zalo/FB dễ lệch lề, khó đọc.',
      metric: '100% Mobile',
      solTitle: 'Chuẩn chỉnh mọi màn hình',
      solDesc: 'Hiển thị rõ đẹp trên điện thoại lẫn máy tính.'
    },
    {
      num: '03',
      painIcon: 'mouse-pointer-click',
      solIcon: 'message-circle',
      painTitle: 'Khó tìm nút nhắn & mua',
      painDesc: 'Thiếu điểm chạm rõ khiến khách lướt qua.',
      metric: '1 chạm Zalo',
      solTitle: 'Chốt đơn Zalo tức thì',
      solDesc: 'Nút gọi & nhắn Zalo nổi bật, dễ chạm ngay.'
    },
    {
      num: '04',
      painIcon: 'wallet',
      solIcon: 'gift',
      painTitle: 'Ngại chi phí khởi tạo',
      painDesc: 'Lo phát sinh nhiều khoản lúc mới bắt đầu.',
      metric: '500K trọn gói',
      solTitle: 'Free Host + 1 năm tên miền',
      solDesc: 'Chi phí rõ ràng, tặng sẵn host & tên miền.'
    }
  ];

  const I18N = {
    vi: {
      page_title: 'VECTRA® — Làm Website Chỉ 500K Chuẩn Đẹp, Dễ Lên Top Google & Chốt Đơn Cao',
      nav_intro: 'Giới thiệu',
      nav_pain: 'Vấn đề',
      nav_pricing: 'Gói 500K',
      nav_consult: 'Báo giá',
      mnav_consult: 'Nhận báo giá',
      nav_contact: 'Liên hệ',
      nav_cta: 'Bắt đầu dự án',
      hero_500k_tag: 'Chỉ với 500k',
      hero_proof: '500+ website đã bàn giao',
      hero_title: 'Biến khách ghé thăm<br />thành <em class="hero-accent-nowrap">khách mua hàng</em>',
      hero_desc: 'Thiết kế đẹp mắt, dễ lên Top Google và mở trang chưa tới 1 giây — giúp thương hiệu của bạn tạo niềm tin ngay từ lần đầu khách ghé thăm.',
      hero_pill_500k: 'Chỉ với 500k',
      ol_label: 'Thực trạng & Giải pháp',
      ol_title: 'Một giải pháp trọn vẹn cho <em>mọi điểm nghẽn</em>',
      ol_cta_btn: 'Chỉ với 500k',
      sol_label: 'Gói duy nhất • Minh bạch chi phí',
      promo_pill: 'TRỌN GÓI 500K • FREE HOST & TẶNG 1 NĂM TÊN MIỀN',
      title_500k_3d: 'Làm website chỉ <span class="num-3d-pop">500K</span>',
      sub_500k_3d: 'Trọn gói chỉ 500K • Tặng Free Host & Miễn phí 1 năm tên miền.',
      pkg1_tag: 'TRỌN GÓI 500K',
      pkg1_badge: 'Ưu đãi đặc biệt',
      pkg1_name: 'Website Trọn Gói 500K',
      currency_vnd: 'VNĐ',
      chip_one_time: 'Đóng 1 lần',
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
      direct_copy_btn: 'Sao chép SĐT',
      direct_zalo_btn: 'Nhắn Zalo ngay ↗',
      f_phone: 'Số điện thoại / Zalo của bạn *',
      ph_phone: '0909 123 456',
      f_note: 'Nhu cầu làm web (tùy chọn)',
      ph_note: 'Ví dụ: Web bán hàng, quán ăn, spa, dịch vụ...',
      f_submit: 'Gửi thông tin nhận báo giá →',
      foot_short_sub: 'Thiết kế website trọn gói 500K • © 2026',
      c3_val: 'TP. HCM • Biên Hòa',
      fnav_top: 'Đầu trang ↑',
      modal_title: 'Để lại yêu cầu & số điện thoại ngay',
      modal_sub: 'Nhập yêu cầu của bạn và số điện thoại/Zalo — chúng tôi sẽ gửi phương án & báo giá nhanh nhất.',
      modal_req_label: 'Yêu cầu chi tiết *',
      modal_req_ph: 'Ví dụ: Làm website đồ ăn có menu món, combo và đặt bàn...',
      modal_submit: 'Gửi yêu cầu ngay →',
      modal_zalo_head: 'Liên hệ trực tiếp Studio VECTRA®',
      modal_zalo_label: 'SĐT & Zalo Studio:',
      modal_zalo_copy: '📋 Sao chép SĐT/Zalo',
      modal_zalo_chat: '💬 Mở Zalo ngay'
    },
    en: {
      page_title: 'VECTRA® — Complete Websites From 500K VND, SEO-Ready & Fast',
      nav_intro: 'Intro',
      nav_pain: 'Problems',
      nav_pricing: '500K Plan',
      nav_consult: 'Quote',
      mnav_consult: 'Get Quote',
      nav_contact: 'Contact',
      nav_cta: 'Start Project',
      hero_500k_tag: 'Only 500K VND',
      hero_proof: '500+ websites delivered',
      hero_title: 'Turn visitors<br />into <em class="hero-accent-nowrap">paying customers</em>',
      hero_desc: 'Clean design, Google-friendly structure, and sub-second load times so your brand builds trust on the first click.',
      hero_pill_500k: 'Only 500K',
      ol_label: 'Challenges & Solutions',
      ol_title: 'One complete solution for <em>every bottleneck</em>',
      ol_cta_btn: 'Only 500K',
      sol_label: 'Single plan • Transparent pricing',
      promo_pill: 'ALL-IN 500K • FREE HOST & 1-YEAR FREE DOMAIN',
      title_500k_3d: 'Websites from <span class="num-3d-pop">500K</span>',
      sub_500k_3d: 'All-in 500K VND • Includes Free Host & 1-year free domain.',
      pkg1_tag: 'ALL-IN 500K',
      pkg1_badge: 'Special Offer',
      pkg1_name: 'All-In Website 500K',
      currency_vnd: 'VND',
      chip_one_time: 'One-time',
      pkg1_perk: '🎁 Free Host + 1-Year Free Domain included',
      pkg1_btn: 'Lock 500K Plan & Claim Gift →',
      gift_badge: 'INCLUDED WITH 500K PLAN',
      gift_host_title: 'FREE HOST',
      gift_host_sub: 'Reliable hosting, ready to launch',
      gift_domain_title: '1-YEAR DOMAIN',
      gift_domain_sub: 'Free for your first year',
      gift_note: 'Go live fast with zero extra initial setup fees.',
      cta_label: 'Direct contact',
      cta_title: 'Get your plan & quote within 24h.',
      cta_desc: 'No spam calls. Leave your phone/Zalo or message directly on Zalo for samples and clear pricing.',
      direct_zalo_tag: 'Zalo / Studio Hotline',
      direct_copy_btn: 'Copy Phone',
      direct_zalo_btn: 'Chat on Zalo ↗',
      f_phone: 'Your Phone / Zalo *',
      ph_phone: '0909 123 456',
      f_note: 'Website requirements (optional)',
      ph_note: 'E.g. Store, restaurant, spa, service...',
      f_submit: 'Request Quote Now →',
      foot_short_sub: 'All-in Website 500K • © 2026',
      c3_val: 'Ho Chi Minh City • Bien Hoa',
      fnav_top: 'Top ↑',
      modal_title: 'Leave your request & phone number',
      modal_sub: 'Share what you need and your phone/Zalo — we will send a tailored plan & quote promptly.',
      modal_req_label: 'Detailed requirements *',
      modal_req_ph: 'E.g. Food website with menu, combos, and table booking...',
      modal_submit: 'Send Request →',
      modal_zalo_head: 'Contact VECTRA® Studio directly',
      modal_zalo_label: 'Studio Phone & Zalo:',
      modal_zalo_copy: '📋 Copy Phone/Zalo',
      modal_zalo_chat: '💬 Open Zalo'
    }
  };

  let currentSiteIdx = 0;
  let autoCycleTimer = null;
  let typeTimer = null;
  let revealCenterTimer = null;
  let revealSidesTimer = null;
  let isModalOpen = false;
  let selectedPkgName = 'Website 500K (Free Host + 1 Năm Tên Miền)';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function showToast(msg) {
    const toast = $('#toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toast.classList.remove('show'), 2400);
  }

  function refreshLucideIcons(root = document) {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons({ root });
    }
  }

  /* =========================================================
     0. GLOBAL 3D BACKGROUND (XUYÊN SUỐT TOÀN WEBSITE)
     ========================================================= */
  function initGlobal3DBackground() {
    let backdrop = $('.site-3d-backdrop');
    if (!backdrop) {
      backdrop = document.createElement('div');
      backdrop.className = 'site-3d-backdrop';
      backdrop.setAttribute('aria-hidden', 'true');
      backdrop.innerHTML = `
        <div class="bg-3d-layer bg-3d-grid-plane"></div>
        <div class="bg-3d-layer bg-3d-slab-1"></div>
        <div class="bg-3d-layer bg-3d-slab-2"></div>
        <div class="bg-3d-layer bg-3d-ring"></div>
      `;
      document.body.prepend(backdrop);
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let rafId = null;
    let targetMx = 0;
    let targetMy = 0;
    let curMx = 0;
    let curMy = 0;
    let curScroll = window.scrollY || 0;

    const render3D = () => {
      curMx += (targetMx - curMx) * 0.08;
      curMy += (targetMy - curMy) * 0.08;
      curScroll = window.scrollY || window.pageYOffset || 0;

      backdrop.style.setProperty('--bg-mx', `${curMx.toFixed(1)}px`);
      backdrop.style.setProperty('--bg-my', `${curMy.toFixed(1)}px`);
      backdrop.style.setProperty('--bg-scroll', `${curScroll.toFixed(1)}px`);

      if (Math.abs(targetMx - curMx) > 0.1 || Math.abs(targetMy - curMy) > 0.1) {
        rafId = requestAnimationFrame(render3D);
      } else {
        rafId = null;
      }
    };

    window.addEventListener('pointermove', (e) => {
      const nx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      const ny = (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1;
      targetMx = nx * 24;
      targetMy = ny * 24;
      if (!rafId) rafId = requestAnimationFrame(render3D);
    }, { passive: true });

    window.addEventListener('scroll', () => {
      backdrop.style.setProperty('--bg-scroll', `${(window.scrollY || 0).toFixed(1)}px`);
    }, { passive: true });
  }

  /* =========================================================
     1. SMOOTH PAGE LOAD
     ========================================================= */
  function initSmoothPageLoad() {
    const html = document.documentElement;
    const finishLoad = () => {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          html.classList.remove('is-page-loading');
        });
      });
    };

    if (document.readyState === 'complete') {
      finishLoad();
    } else {
      window.addEventListener('load', finishLoad, { once: true });
      setTimeout(finishLoad, 900);
    }
  }

  /* =========================================================
     2. HEADER DOCK + SCROLL PROGRESS
     ========================================================= */
  function initHeaderAndScroll() {
    const header = $('#site-header');
    const progress = $('#scroll-progress');
    const mobileToggle = $('#mobile-toggle');
    const mobileMenu = $('#mobile-menu');
    const navLinks = $$('.nav-link');

    const updateScroll = () => {
      const scrollTop = window.scrollY || window.pageYOffset || 0;
      const docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const pct = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
      if (progress) progress.style.width = `${pct}%`;

      if (header) {
        header.classList.toggle('is-compact', scrollTop > 48);
      }

      const sections = ['#gioi-thieu', '#van-de', '#goi-500k', '#nhan-bao-gia', '#lien-he'];
      let activeId = sections[0];
      for (const id of sections) {
        const el = $(id);
        if (el && el.getBoundingClientRect().top <= 160) {
          activeId = id;
        }
      }
      navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === activeId);
      });
    };

    window.addEventListener('scroll', updateScroll, { passive: true });
    updateScroll();

    if (mobileToggle && mobileMenu) {
      mobileToggle.addEventListener('click', () => {
        const isOpen = mobileMenu.classList.toggle('open');
        mobileToggle.setAttribute('aria-expanded', String(isOpen));
        header?.classList.toggle('menu-open', isOpen);
      });

      navLinks.forEach((link) => {
        link.addEventListener('click', () => {
          mobileMenu.classList.remove('open');
          mobileToggle.setAttribute('aria-expanded', 'false');
          header?.classList.remove('menu-open');
        });
      });
    }
  }

  /* =========================================================
     3. HERO 3-CARD FAN AUTO-CYCLE
     ========================================================= */
  function clearHeroTimers() {
    clearTimeout(typeTimer);
    clearTimeout(revealCenterTimer);
    clearTimeout(revealSidesTimer);
    clearTimeout(autoCycleTimer);
    clearInterval(autoCycleTimer);
  }

  function typeSearchText(text, onComplete) {
    const el = $('#hero-search-typed');
    if (!el) {
      if (typeof onComplete === 'function') onComplete();
      return;
    }
    clearTimeout(typeTimer);
    el.textContent = '';
    let i = 0;

    const step = () => {
      if (i <= text.length) {
        el.textContent = text.slice(0, i);
        i += 1;
        typeTimer = setTimeout(step, 18);
      } else if (typeof onComplete === 'function') {
        onComplete();
      }
    };
    step();
  }

  function runRevealSequence(stage) {
    if (!stage) return;
    stage.classList.remove('is-show-center', 'is-show-sides', 'is-show-left', 'is-show-right');

    revealCenterTimer = setTimeout(() => {
      stage.classList.add('is-show-center');

      revealSidesTimer = setTimeout(() => {
        stage.classList.add('is-show-sides');

        autoCycleTimer = setTimeout(() => {
          if (isModalOpen) return;
          selectHeroTemplate(currentSiteIdx + 1);
        }, 2000);
      }, 280);
    }, 120);
  }

  function renderHeroFan(idx) {
    const stage = $('#ai-fan-stage');
    if (!stage) return;

    clearHeroTimers();
    stage.classList.remove('is-show-center', 'is-show-sides', 'is-show-left', 'is-show-right');

    const tpl = HERO_TEMPLATES[idx % HERO_TEMPLATES.length];
    const domainMap = {
      food: 'bepnhavectra.vn',
      fitness: 'fitstudiopro.vn',
      delivery: 'vectraexpress.vn'
    };

    const statsHtml = tpl.center.stats
      .map((s) => `<div class="vcard-metric-item"><strong>${s.val}</strong><span>${s.sub}</span></div>`)
      .join('');

    const leftRowsHtml = tpl.left.chips
      .map((c) => `<div class="scard-list-row"><span>${c.sub}</span><strong>${c.val}</strong></div>`)
      .join('');

    const rightRowsHtml = tpl.right.rows
      .slice(0, 2)
      .map((r) => `<div class="scard-list-row"><span>${r[0]}</span><strong>${r[1]}</strong></div>`)
      .join('');

    stage.innerHTML = `
      <article class="ai-fan-card is-left" data-goto-idx="${(idx + HERO_TEMPLATES.length - 1) % HERO_TEMPLATES.length}" title="Xem giao diện trước">
        <div class="scard-head">
          <span class="scard-kicker">${tpl.left.brand}</span>
          <span class="scard-pill"><i data-lucide="sparkles" style="width:10px;height:10px;"></i>${tpl.left.tag}</span>
        </div>
        <div class="scard-title">${tpl.left.title}</div>
        <div class="scard-media">
          <img src="${tpl.left.img}" alt="${tpl.left.brand}" loading="eager" />
          <span class="scard-price-tag">${tpl.left.timeBadge}</span>
        </div>
        <div class="scard-list">${leftRowsHtml}</div>
        <div class="scard-btn">
          <span>Xem mẫu trước</span>
          <i data-lucide="arrow-left" style="width:11px;height:11px;"></i>
        </div>
      </article>

      <article class="ai-fan-card is-center" data-open-modal="true">
        <div class="vcard-browser-bar">
          <div class="vcard-dots"><span></span><span></span><span></span></div>
          <div class="vcard-url">${domainMap[tpl.id] || 'vectra.vn'}</div>
          <span class="vcard-live-dot">0.7s</span>
        </div>

        <div class="vcard-hero">
          <img src="${tpl.center.heroImg}" alt="${tpl.center.title}" loading="eager" />
          <div class="vcard-hero-overlay">
            <div class="vcard-hero-top">
              <span>${tpl.center.topLeft}</span>
              <span>${tpl.center.ratingVal}</span>
            </div>
            <div class="vcard-hero-bottom">
              <strong>${tpl.center.title}</strong>
              <span>${tpl.center.cta}</span>
            </div>
          </div>
        </div>

        <div class="vcard-metrics">${statsHtml}</div>

        <div class="vcard-footer-bar">
          <span>Trọn gói 500K</span>
          <span>${tpl.center.floatCta.replace(/\s*↗$/, '')} <i data-lucide="arrow-up-right" style="width:12px;height:12px;"></i></span>
        </div>
      </article>

      <article class="ai-fan-card is-right" data-goto-idx="${(idx + 1) % HERO_TEMPLATES.length}" title="Xem giao diện tiếp theo">
        <div class="scard-head">
          <span class="scard-kicker">${tpl.right.topLeft}</span>
          <span class="scard-pill">${tpl.right.topRight}</span>
        </div>
        <div class="scard-title">${tpl.right.title}</div>
        <div class="scard-media">
          <img src="${tpl.right.img}" alt="${tpl.right.topLeft}" loading="eager" />
          <span class="scard-price-tag">${tpl.right.priceMain} / ${tpl.right.priceSub}</span>
        </div>
        <div class="scard-list">${rightRowsHtml}</div>
        <div class="scard-btn">
          <span>${tpl.right.btnText}</span>
          <i data-lucide="arrow-right" style="width:11px;height:11px;"></i>
        </div>
      </article>
    `;

    refreshLucideIcons(stage);

    $$('.ai-fan-card[data-goto-idx]', stage).forEach((card) => {
      card.addEventListener('click', (e) => {
        e.stopPropagation();
        const targetIdx = Number(card.getAttribute('data-goto-idx'));
        selectHeroTemplate(targetIdx);
      });
    });

    const centerCard = $('.ai-fan-card.is-center', stage);
    if (centerCard) {
      centerCard.addEventListener('click', () => openPkgModal());
    }

    typeSearchText(tpl.searchText, () => {
      runRevealSequence(stage);
    });
  }

  function selectHeroTemplate(idx) {
    currentSiteIdx = ((idx % HERO_TEMPLATES.length) + HERO_TEMPLATES.length) % HERO_TEMPLATES.length;
    renderHeroFan(currentSiteIdx);
  }

  function initHero3DParallax() {
    const heroSection = $('.hero-section');
    const shapes = $$('.shape-3d', heroSection || document);
    if (!heroSection || !shapes.length) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia('(hover: none)').matches) return;

    let rafId = null;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const update = () => {
      currentX += (targetX - currentX) * 0.1;
      currentY += (targetY - currentY) * 0.1;

      shapes.forEach((shape, i) => {
        const depth = i === 0 ? 1 : i === 1 ? 0.75 : 1.25;
        shape.style.setProperty('--tilt-x', `${(currentX * 10 * depth).toFixed(2)}deg`);
        shape.style.setProperty('--tilt-y', `${(-currentY * 10 * depth).toFixed(2)}deg`);
      });

      if (Math.abs(targetX - currentX) > 0.002 || Math.abs(targetY - currentY) > 0.002) {
        rafId = requestAnimationFrame(update);
      } else {
        rafId = null;
      }
    };

    heroSection.addEventListener('pointermove', (e) => {
      const rect = heroSection.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
      const ny = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1;
      targetX = Math.max(-1, Math.min(1, nx));
      targetY = Math.max(-1, Math.min(1, ny));
      if (!rafId) rafId = requestAnimationFrame(update);
    });

    heroSection.addEventListener('pointerleave', () => {
      targetX = 0;
      targetY = 0;
      if (!rafId) rafId = requestAnimationFrame(update);
    });
  }

  function initHeroShowcase() {
    refreshLucideIcons(document);
    initHero3DParallax();
    renderHeroFan(0);

    ['#btn-500k-scroll-form', '#btn-van-de-500k-form'].forEach((selector) => {
      const btn = $(selector);
      if (!btn) return;
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const targetFormSection = $('#nhan-bao-gia');
        if (targetFormSection) {
          targetFormSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        setTimeout(() => {
          const phoneInput = $('#phone');
          if (phoneInput) phoneInput.focus({ preventScroll: true });
        }, 450);
      });
    });

    const searchTrigger = $('#hero-search-trigger');
    if (searchTrigger) {
      const openFromSearch = () => openPkgModal();
      searchTrigger.addEventListener('click', openFromSearch);
      searchTrigger.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openFromSearch();
        }
      });
    }

    const hero500kTag = $('.hero-500k-tag');
    if (hero500kTag) {
      hero500kTag.addEventListener('click', () => openPkgModal());
    }
  }

  /* =========================================================
     4. ZOOM PROBLEM -> ZOOM SOLUTION CARDS (4 COLUMNS IN 1 ROW)
     ========================================================= */
  function setCardZoomPhase(cardEl, phase) {
    if (!cardEl) return;
    const pill = $('.zoom-phase-pill', cardEl);
    const painSlide = $('.zoom-slide.is-pain', cardEl);
    const solSlide = $('.zoom-slide.is-solution', cardEl);

    cardEl.setAttribute('data-phase', phase);

    if (phase === 'pain') {
      cardEl.classList.remove('is-solution-phase');
      if (pill) pill.textContent = 'ZOOM VẤN ĐỀ';

      painSlide?.classList.remove('is-zoom-out');
      painSlide?.classList.add('is-zoom-in');

      solSlide?.classList.remove('is-zoom-in');
      solSlide?.classList.add('is-zoom-out');
    } else {
      cardEl.classList.add('is-solution-phase');
      if (pill) pill.textContent = 'ZOOM GIẢI PHÁP';

      painSlide?.classList.remove('is-zoom-in');
      painSlide?.classList.add('is-zoom-out');

      solSlide?.classList.remove('is-zoom-out');
      solSlide?.classList.add('is-zoom-in');
    }
  }

  function renderZoomProblemSolutionCards() {
    const grid = $('#smash-grid');
    if (!grid) return;

    grid.className = 'zoom-cards-grid';

    grid.innerHTML = ZOOM_PROBLEM_SOLUTION_ITEMS.map(
      (item, idx) => `
      <article class="zoom-step-card" data-index="${idx}" data-phase="pain" data-tilt data-tilt-max="3" data-tilt-speed="400" data-tilt-glare="false">
        <div class="zoom-card-top">
          <span class="zoom-card-num">${item.num}</span>
          <span class="zoom-phase-pill">ZOOM VẤN ĐỀ</span>
        </div>

        <div class="zoom-viewport">
          <div class="zoom-slide is-pain is-zoom-in">
            <div class="zoom-slide-meta">
              <span class="zoom-slide-icon">
                <i data-lucide="${item.painIcon}" style="width:15px;height:15px;"></i>
              </span>
            </div>
            <h3 class="zoom-slide-title">${item.painTitle}</h3>
            <p class="zoom-slide-desc">${item.painDesc}</p>
          </div>

          <div class="zoom-slide is-solution">
            <div class="zoom-slide-meta">
              <span class="zoom-slide-icon">
                <i data-lucide="${item.solIcon}" style="width:15px;height:15px;"></i>
              </span>
              <span class="zoom-metric-badge">${item.metric}</span>
            </div>
            <h4 class="zoom-slide-title">${item.solTitle}</h4>
            <p class="zoom-slide-desc">${item.solDesc}</p>
          </div>
        </div>

        <div class="zoom-progress-dots" aria-hidden="true">
          <div class="zoom-dot-bar" data-stage="pain"><div class="zoom-dot-fill"></div></div>
          <div class="zoom-dot-bar" data-stage="solution"><div class="zoom-dot-fill"></div></div>
        </div>
      </article>`
    ).join('');

    refreshLucideIcons(grid);

    if (window.VanillaTilt && !window.matchMedia('(hover: none)').matches) {
      window.VanillaTilt.init($$('[data-tilt]', grid));
    }

    const cards = $$('.zoom-step-card', grid);

    // Chạy vòng lặp cho từng card: Zoom Vấn đề -> Zoom Giải pháp -> lặp lại
    cards.forEach((card, idx) => {
      let currentPhase = 'pain';
      setCardZoomPhase(card, 'pain');

      const startCycle = () => {
        setInterval(() => {
          currentPhase = currentPhase === 'pain' ? 'solution' : 'pain';
          setCardZoomPhase(card, currentPhase);
        }, 2000);
      };

      setTimeout(startCycle, idx * 320);
    });
  }

  /* =========================================================
     5. MODAL + COPY + FORMS
     ========================================================= */
  function openPkgModal(pkgName) {
    const modal = $('#pkg-modal');
    const badge = $('#pkg-modal-badge');
    if (!modal) return;

    if (pkgName) selectedPkgName = pkgName;
    if (badge) badge.textContent = selectedPkgName;

    modal.classList.add('open');
    isModalOpen = true;

    const phoneInput = $('#pkg-phone');
    if (phoneInput) {
      setTimeout(() => phoneInput.focus(), 60);
    }
  }

  function closePkgModal() {
    const modal = $('#pkg-modal');
    if (!modal) return;
    modal.classList.remove('open');
    isModalOpen = false;
  }

  function initModalAndForms() {
    $$('.select-pkg').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pkg = btn.getAttribute('data-pkg') || selectedPkgName;
        openPkgModal(pkg);
      });
    });

    const closeBtn = $('#pkg-modal-close');
    const modal = $('#pkg-modal');
    if (closeBtn) closeBtn.addEventListener('click', closePkgModal);
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closePkgModal();
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isModalOpen) closePkgModal();
    });

    $$('.copy-btn').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const val = btn.getAttribute('data-copy') || '0909 888 777';
        try {
          await navigator.clipboard.writeText(val);
        } catch {
          const ta = document.createElement('textarea');
          ta.value = val;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
        }
        showToast(`Đã sao chép: ${val}`);
      });
    });

    const leadForm = $('#lead-form');
    const formMsg = $('#form-msg');
    if (leadForm && formMsg) {
      leadForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const phone = ($('#phone')?.value || '').trim();
        if (!phone || phone.length < 8) {
          formMsg.textContent = 'Vui lòng nhập số điện thoại / Zalo hợp lệ.';
          formMsg.className = 'form-msg error';
          return;
        }
        formMsg.textContent = 'Đã ghi nhận thông tin! Studio VECTRA® sẽ liên hệ qua Zalo/SĐT sớm nhất.';
        formMsg.className = 'form-msg success';
        leadForm.reset();
        showToast('Đã gửi yêu cầu báo giá!');
      });
    }

    const pkgForm = $('#pkg-quick-form');
    const pkgMsg = $('#pkg-form-msg');
    if (pkgForm && pkgMsg) {
      pkgForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const phone = ($('#pkg-phone')?.value || '').trim();
        const reqText = ($('#pkg-req')?.value || '').trim();
        if (!phone || phone.length < 8) {
          pkgMsg.textContent = 'Vui lòng nhập số điện thoại / Zalo của bạn.';
          pkgMsg.className = 'form-msg error';
          return;
        }
        if (!reqText) {
          pkgMsg.textContent = 'Vui lòng nhập ngắn gọn yêu cầu làm website.';
          pkgMsg.className = 'form-msg error';
          return;
        }
        pkgMsg.textContent = `Đã nhận yêu cầu (${selectedPkgName})! Chúng tôi sẽ phản hồi nhanh nhất.`;
        pkgMsg.className = 'form-msg success';
        pkgForm.reset();
        showToast('Đã gửi yêu cầu gói 500K!');
        setTimeout(closePkgModal, 900);
      });
    }
  }

  /* =========================================================
     6. LANGUAGE SWITCH (VI / EN)
     ========================================================= */
  function applyLang(lang) {
    const dict = I18N[lang] || I18N.vi;
    document.documentElement.lang = lang;

    $$('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key && dict[key] !== undefined) {
        const spanChild = el.querySelector('span');
        if (spanChild && el.children.length === 1) {
          spanChild.textContent = dict[key];
        } else {
          el.textContent = dict[key];
        }
      }
    });

    $$('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (key && dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });

    $$('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (key && dict[key] !== undefined) {
        el.setAttribute('placeholder', dict[key]);
      }
    });

    $$('.lang-btn').forEach((btn) => {
      const isActive = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    refreshLucideIcons(document);
  }

  function initLangSwitch() {
    $$('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const lang = btn.getAttribute('data-lang') || 'vi';
        applyLang(lang);
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initGlobal3DBackground();
    initSmoothPageLoad();
    initHeaderAndScroll();
    initHeroShowcase();
    renderZoomProblemSolutionCards();
    initModalAndForms();
    initLangSwitch();
  });
})();