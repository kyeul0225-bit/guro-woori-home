(function () {
  "use strict";

  const config = window.SITE_CONFIG || {};

  // DOM References
  const siteHeader = document.getElementById("siteHeader");
  const menuToggle = document.getElementById("menuToggle");
  const mobileNav = document.getElementById("mobileNav");
  const navLinks = document.querySelectorAll(".nav-link");
  const mobileNavLinks = document.querySelectorAll(".mobile-nav-link");

  const newsGrid = document.getElementById("newsGrid");
  const naverMapBtn = document.getElementById("naverMapBtn");
  const mapStatusNote = document.getElementById("mapStatusNote");
  const copyAddressBtn = document.getElementById("copyAddressBtn");
  const extraChannelLinks = document.getElementById("extraChannelLinks");

  const consultForm = document.getElementById("consultForm");
  const consultSubmitBtn = document.getElementById("consultSubmitBtn");
  const consultResult = document.getElementById("consultResult");
  const consultResultTitle = document.getElementById("consultResultTitle");
  const consultResultDesc = document.getElementById("consultResultDesc");
  const copyInquiryBtn = document.getElementById("copyInquiryBtn");

  const modalBackdrop = document.getElementById("modalBackdrop");
  const modalCategory = document.getElementById("modalCategory");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const modalConfirmBtn = document.getElementById("modalConfirmBtn");

  const openPrivacyBtn = document.getElementById("openPrivacyBtn");
  const footerPrivacyBtn = document.getElementById("footerPrivacyBtn");
  const toastEl = document.getElementById("toast");

  let toastTimer = null;
  let lastSubmittedSummary = "";

  /* ------------------------------------------------------------------
     Toast Helper
     ------------------------------------------------------------------ */
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 2600);
  }

  async function copyText(text, successMsg) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      showToast(successMsg);
    } catch {
      showToast("복사가 지원되지 않는 환경입니다. 직접 선택해 복사해 주세요.");
    }
  }

  /* ------------------------------------------------------------------
     Hydrate Config Links & Center News
     ------------------------------------------------------------------ */
  function hydrateConfig() {
    if (naverMapBtn && config.naverMapUrl) {
      naverMapBtn.href = config.naverMapUrl;
      if (config.naverMapRegistered) {
        naverMapBtn.textContent = "네이버 플레이스 보기";
        if (mapStatusNote) mapStatusNote.textContent = "네이버 지도에서 상세 길찾기 가능";
      }
    }

    if (extraChannelLinks) {
      const links = [];
      if (config.kakaoChannelUrl) {
        links.push(
          `<a href="${escapeAttr(config.kakaoChannelUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">카카오톡 상담</a>`
        );
      }
      if (config.naverBlogUrl) {
        links.push(
          `<a href="${escapeAttr(config.naverBlogUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">네이버 블로그</a>`
        );
      }
      extraChannelLinks.innerHTML = links.join("");
    }

    const yearEl = document.getElementById("currentYear");
    if (yearEl) {
      const nowYear = new Date().getFullYear();
      yearEl.textContent = String(Math.max(2027, nowYear));
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function escapeAttr(str) {
    return escapeHtml(str).replace(/'/g, "&#39;");
  }

  function renderNotices() {
    if (!newsGrid || !Array.isArray(config.notices)) return;
    newsGrid.innerHTML = config.notices
      .map(
        (item, idx) => `
        <button type="button" class="news-card" data-notice-index="${idx}">
          <div class="news-meta">
            <span class="news-category">${escapeHtml(item.category)}</span>
            <span class="news-date">${escapeHtml(item.date)}</span>
          </div>
          <h3 class="news-title">${escapeHtml(item.title)}</h3>
          <p class="news-summary">${escapeHtml(item.summary)}</p>
          <span class="news-more">자세히 보기 &rarr;</span>
        </button>
      `
      )
      .join("");

    newsGrid.querySelectorAll(".news-card").forEach((card) => {
      card.addEventListener("click", () => {
        const idx = Number(card.getAttribute("data-notice-index"));
        const notice = config.notices[idx];
        if (!notice) return;
        openModal({
          category: `${notice.category} · ${notice.date}`,
          title: notice.title,
          paragraphs: notice.body || [notice.summary],
        });
      });
    });
  }

  /* ------------------------------------------------------------------
     Modal Control
     ------------------------------------------------------------------ */
  function openModal({ category, title, paragraphs }) {
    if (!modalBackdrop) return;
    modalCategory.textContent = category;
    modalTitle.textContent = title;
    modalBody.innerHTML = paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("");
    modalBackdrop.classList.add("is-open");
    document.body.style.overflow = "hidden";
    modalCloseBtn.focus();
  }

  function closeModal() {
    if (!modalBackdrop) return;
    modalBackdrop.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  function openPrivacyModal() {
    openModal({
      category: "개인정보처리방침",
      title: "상담 신청 개인정보 수집·이용 안내",
      paragraphs: [
        "구로우리재가복지센터는 방문요양 및 장기요양등급 상담 안내를 위해 최소한의 개인정보를 수집합니다.",
        "1. 수집 항목: 신청인 성함, 연락처, 어르신 장기요양등급 여부, 문의 내용",
        "2. 이용 목적: 방문요양 서비스 및 장기요양등급 무료 신청 대행 상담 회신",
        "3. 보유 및 이용 기간: 상담 완료 후 6개월 이내 파기 (법령에 따른 보관 의무가 있는 경우 해당 기간 준수)",
        "4. 동의 거부 권리: 개인정보 수집·이용에 동의하지 않으실 수 있으며, 이 경우 전화(02-858-5658)를 통해 바로 상담받으실 수 있습니다.",
      ],
    });
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeModal);
  if (modalConfirmBtn) modalConfirmBtn.addEventListener("click", closeModal);
  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", (e) => {
      if (e.target === modalBackdrop) closeModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalBackdrop && modalBackdrop.classList.contains("is-open")) {
      closeModal();
    }
  });

  if (openPrivacyBtn) openPrivacyBtn.addEventListener("click", openPrivacyModal);
  if (footerPrivacyBtn) footerPrivacyBtn.addEventListener("click", openPrivacyModal);

  /* ------------------------------------------------------------------
     Header Scroll & Mobile Drawer
     ------------------------------------------------------------------ */
  function toggleMobileMenu(forceState) {
    if (!mobileNav || !menuToggle) return;
    const shouldOpen =
      typeof forceState === "boolean" ? forceState : !mobileNav.classList.contains("is-open");
    mobileNav.classList.toggle("is-open", shouldOpen);
    menuToggle.setAttribute("aria-expanded", String(shouldOpen));
    menuToggle.setAttribute("aria-label", shouldOpen ? "메뉴 닫기" : "메뉴 열기");
  }

  if (menuToggle) {
    menuToggle.addEventListener("click", () => toggleMobileMenu());
  }

  mobileNavLinks.forEach((link) => {
    link.addEventListener("click", () => toggleMobileMenu(false));
  });

  window.addEventListener(
    "scroll",
    () => {
      if (siteHeader) {
        siteHeader.classList.toggle("is-scrolled", window.scrollY > 12);
      }
      updateActiveNav();
    },
    { passive: true }
  );

  function updateActiveNav() {
    const sections = ["about", "services", "guide", "news", "location", "consult"];
    const scrollPos = window.scrollY + 140;
    let currentId = "";

    for (const id of sections) {
      const el = document.getElementById(id);
      if (el && el.offsetTop <= scrollPos) {
        currentId = id;
      }
    }

    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      link.classList.toggle("is-active", href === `#${currentId}`);
    });
  }

  /* ------------------------------------------------------------------
     Address Copy
     ------------------------------------------------------------------ */
  if (copyAddressBtn) {
    copyAddressBtn.addEventListener("click", () => {
      const addr = config.address || "(08374) 서울 구로구 디지털로27라길 5, 1층";
      copyText(addr, "센터 주소가 복사되었습니다.");
    });
  }

  /* ------------------------------------------------------------------
     Consultation Form
     ------------------------------------------------------------------ */
  if (consultForm) {
    consultForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      const name = document.getElementById("applicantName").value.trim();
      const phone = document.getElementById("applicantPhone").value.trim();
      const gradeStatus = document.getElementById("gradeStatus").value;
      const message = document.getElementById("inquiryMessage").value.trim();
      const consent = document.getElementById("privacyConsent").checked;

      if (!name) {
        showToast("신청인 성함을 입력해 주세요.");
        document.getElementById("applicantName").focus();
        return;
      }
      if (!phone) {
        showToast("연락처를 입력해 주세요.");
        document.getElementById("applicantPhone").focus();
        return;
      }
      if (!consent) {
        showToast("개인정보 수집·이용에 동의해 주세요.");
        document.getElementById("privacyConsent").focus();
        return;
      }

      lastSubmittedSummary = [
        "[구로우리재가복지센터 상담 문의]",
        `성함: ${name}`,
        `연락처: ${phone}`,
        `등급 여부: ${gradeStatus}`,
        `문의 내용: ${message || "상담 요청"}`,
      ].join("\n");

      // Optional live endpoint (Formspree / Web3Forms)
      if (config.formEndpoint) {
        consultSubmitBtn.disabled = true;
        consultSubmitBtn.textContent = "신청 내용을 전송 중입니다...";
        try {
          const resp = await fetch(config.formEndpoint, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            body: JSON.stringify({ name, phone, gradeStatus, message }),
          });
          if (!resp.ok) throw new Error("Form submit failed");
          consultResultTitle.textContent = `${name}님, 무료 상담 신청이 접수되었습니다`;
          consultResultDesc.textContent =
            "운영시간(평일 09:00 ~ 17:00, 점심 12:00 ~ 13:00 제외) 내에 순차적으로 연락드리겠습니다. 급하신 경우 02-858-5658로 바로 전화 주세요.";
          consultResult.classList.add("is-visible");
          consultForm.reset();
          showToast("상담 신청이 정상적으로 접수되었습니다.");
        } catch {
          consultResultTitle.textContent = "전화(02-858-5658)로 바로 연결해 주세요";
          consultResultDesc.textContent =
            "일시적인 전송 오류가 발생했습니다. 아래 버튼으로 내용을 복사하시거나 02-858-5658로 편하게 연락 주세요.";
          consultResult.classList.add("is-visible");
        } finally {
          consultSubmitBtn.disabled = false;
          consultSubmitBtn.textContent = "무료 상담 신청하기";
        }
        return;
      }

      // Default static mode (no backend yet): friendly confirmation + direct phone & copy helper
      consultResultTitle.textContent = `${name}님, 상담 메모가 준비되었습니다`;
      consultResultDesc.textContent =
        "현재 빠른 상담을 위해 전화 상담(02-858-5658)으로 바로 안내해 드리고 있습니다. 평일 09:00~17:00(점심 12:00~13:00 제외) 사이에 전화 주시면 등급 신청부터 서비스 이용까지 친절히 도와드리겠습니다.";
      consultResult.classList.add("is-visible");
      showToast("상담 내용이 정리되었습니다. 02-858-5658로 편하게 연락 주세요.");
    });
  }

  if (copyInquiryBtn) {
    copyInquiryBtn.addEventListener("click", () => {
      if (!lastSubmittedSummary) return;
      copyText(lastSubmittedSummary, "작성하신 상담 내용이 복사되었습니다.");
    });
  }

  /* ------------------------------------------------------------------
     Gentle Scroll Reveal
     ------------------------------------------------------------------ */
  function initReveal() {
    const items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.04, rootMargin: "0px 0px -20px 0px" }
    );

    items.forEach((el) => observer.observe(el));
  }

  hydrateConfig();
  renderNotices();
  initReveal();
})();
