(() => {
  "use strict";

  // State
  let filteredCompanies = [...COMPANIES];
  let currentIndex = 0;
  let isTransitioning = false;
  let transitionTimer;

  // DOM References
  const slidesTrack = document.getElementById("slidesTrack");
  const slidesViewport = document.getElementById("slidesViewport");
  const emptyState = document.getElementById("emptyState");
  const progressFill = document.getElementById("progressFill");
  const progressTrack = document.querySelector(".progress-track");

  const searchInput = document.getElementById("searchInput");
  const industryFilter = document.getElementById("industryFilter");
  const locationFilter = document.getElementById("locationFilter");
  const quickSelect = document.getElementById("quickSelect");
  const resetFiltersBtn = document.getElementById("resetFiltersBtn");

  // Mobile Filter DOM
  const mobileFiltersToggle = document.getElementById("mobileFiltersToggle");
  const mobileFilterSheet = document.getElementById("mobileFilterSheet");
  const closeMobileFiltersBtn = document.getElementById("closeMobileFiltersBtn");
  const mobileSearchInput = document.getElementById("mobileSearchInput");
  const mobileIndustryFilter = document.getElementById("mobileIndustryFilter");
  const mobileLocationFilter = document.getElementById("mobileLocationFilter");
  const mobileQuickSelect = document.getElementById("mobileQuickSelect");
  const mobileDirectoryBtn = document.getElementById("mobileDirectoryBtn");
  const mobileResetBtn = document.getElementById("mobileResetBtn");
  const activeFilterDot = document.getElementById("activeFilterDot");

  // Navigation Controls
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const prevEdgeBtn = document.getElementById("prevEdgeBtn");
  const nextEdgeBtn = document.getElementById("nextEdgeBtn");
  const counterCurrent = document.getElementById("counterCurrent");
  const counterTotal = document.getElementById("counterTotal");
  const counterTrigger = document.getElementById("counterTrigger");
  const dockIndustryLabel = document.getElementById("dockIndustryLabel");
  const dockVacancySummary = document.getElementById("dockVacancySummary");

  // Directory Modal
  const directoryBtn = document.getElementById("directoryBtn");
  const directoryModal = document.getElementById("directoryModal");
  const closeDirectoryBtn = document.getElementById("closeDirectoryBtn");
  const directorySearchInput = document.getElementById("directorySearchInput");
  const directoryGrid = document.getElementById("directoryGrid");
  const directoryStats = document.getElementById("directoryStats");
  const dirCount = document.getElementById("dirCount");

  // Detail Modal
  const detailModal = document.getElementById("detailModal");
  const closeDetailBtn = document.getElementById("closeDetailBtn");
  const closeDetailDoneBtn = document.getElementById("closeDetailDoneBtn");
  const copyBriefBtn = document.getElementById("copyBriefBtn");
  const detailBooth = document.getElementById("detailBooth");
  const detailTitle = document.getElementById("detailTitle");
  const detailBody = document.getElementById("detailBody");
  const emptyResetBtn = document.getElementById("emptyResetBtn");

  // Geometric SVG Logo Motifs (keeps each slide visually distinct)
  const LOGO_SVGS = [
    '<svg viewBox="0 0 80 80" fill="none"><circle cx="62" cy="18" r="22" stroke="currentColor" stroke-width="5"/><rect x="-8" y="48" width="36" height="36" rx="8" stroke="currentColor" stroke-width="5"/></svg>',
    '<svg viewBox="0 0 80 80" fill="none"><polygon points="40,4 74,24 74,56 40,76 6,56 6,24" stroke="currentColor" stroke-width="4"/></svg>',
    '<svg viewBox="0 0 80 80" fill="none"><path d="M0 60 L30 30 L50 50 L80 20" stroke="currentColor" stroke-width="6"/><circle cx="20" cy="20" r="10" stroke="currentColor" stroke-width="4"/></svg>',
    '<svg viewBox="0 0 80 80" fill="none"><rect x="10" y="10" width="60" height="60" rx="16" stroke="currentColor" stroke-width="4" transform="rotate(15 40 40)"/></svg>',
    '<svg viewBox="0 0 80 80" fill="none"><circle cx="40" cy="40" r="30" stroke="currentColor" stroke-width="4" stroke-dasharray="8 6"/></svg>'
  ];

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function formatNumber(n) {
    return Number(n).toLocaleString("en-IN");
  }

  function formatCounter(n) {
    return String(n).padStart(2, "0");
  }

  function populateFilters() {
    const industryCounts = new Map();
    const locationCounts = new Map();

    for (const c of COMPANIES) {
      industryCounts.set(c.industry, (industryCounts.get(c.industry) || 0) + 1);
      for (const loc of c.locations) {
        locationCounts.set(loc, (locationCounts.get(loc) || 0) + 1);
      }
    }

    const industries = Array.from(industryCounts.keys()).sort();
    const locations = Array.from(locationCounts.keys()).sort();

    for (const selectEl of [industryFilter, mobileIndustryFilter]) {
      selectEl.innerHTML = `<option value="ALL">All Industries (${COMPANIES.length})</option>`;
      for (const ind of industries) {
        const opt = document.createElement("option");
        opt.value = ind;
        opt.textContent = `${ind} (${industryCounts.get(ind)})`;
        selectEl.appendChild(opt);
      }
    }

    for (const selectEl of [locationFilter, mobileLocationFilter]) {
      selectEl.innerHTML = `<option value="ALL">All Locations (${locations.length})</option>`;
      for (const loc of locations) {
        const opt = document.createElement("option");
        opt.value = loc;
        opt.textContent = `${loc} (${locationCounts.get(loc)})`;
        selectEl.appendChild(opt);
      }
    }
  }

  function populateQuickSelect() {
    const list = filteredCompanies;
    for (const selectEl of [quickSelect, mobileQuickSelect]) {
      selectEl.innerHTML = `<option value="">Jump to Company (${list.length})...</option>`;
      list.forEach((company, idx) => {
        const opt = document.createElement("option");
        opt.value = String(idx);
        opt.textContent = `${formatCounter(idx + 1)}. ${company.name} (${company.totalVacancies})`;
        selectEl.appendChild(opt);
      });
      if (list.length > 0 && list[currentIndex]) {
        selectEl.value = String(currentIndex);
      }
    }
  }

  function buildSlideMarkup(company) {
    const motifIdx = company.id % LOGO_SVGS.length;

    const rolesHtml =
      company.roles.length > 0
        ? `<div class="pill-list">${company.roles
            .map((role) => `<span class="info-pill accent">${escapeHtml(role)}</span>`)
            .join("")}</div>`
        : `<p class="not-specified">Not specified</p>`;

    const qualsHtml =
      company.qualifications.length > 0
        ? `<div class="pill-list">${company.qualifications
            .map((q) => `<span class="info-pill">${escapeHtml(q)}</span>`)
            .join("")}</div>`
        : `<span class="not-specified">Not specified</span>`;

    const locationsHtml = company.locations.length
      ? company.locations.map((loc) => `<span class="info-pill">${escapeHtml(loc)}</span>`).join("")
      : `<span class="not-specified">Not specified</span>`;

    const salariesHtml = company.salaries.length
      ? company.salaries.map((sal) => `<span class="info-pill accent">₹${escapeHtml(sal)} / mo</span>`).join("")
      : `<span class="not-specified">Not specified</span>`;

    const openingsRowsHtml = company.openings
      .map(
        (op) => `
          <tr>
            <td class="sno">#${escapeHtml(op.sno)}</td>
            <td>${escapeHtml(op.jobType)}</td>
            <td>${escapeHtml(op.location)}</td>
            <td class="num">${formatNumber(op.vacancies)}</td>
            <td>₹${escapeHtml(op.salary)}</td>
          </tr>
        `
      )
      .join("");

    return `
      <section class="slide" data-industry="${escapeHtml(company.industry)}" data-motif="${motifIdx}" aria-label="${escapeHtml(company.name)}">
        <div class="slide-inner">
          <div class="slide-hero">
            <div class="hero-identity">
              <div class="company-logo" aria-hidden="true">
                ${LOGO_SVGS[motifIdx]}
                <span>${escapeHtml(company.initials)}</span>
              </div>
              <div class="hero-titles">
                <div class="hero-badges">
                  <span class="booth-badge">BOOTH ${escapeHtml(company.boothCode)}</span>
                  <span class="industry-pill">${escapeHtml(company.industry)}</span>
                </div>
                <h1 class="company-name">${escapeHtml(company.name)}</h1>
              </div>
            </div>
            <div class="hero-actions">
              <button class="btn-primary js-open-brief" type="button" data-company-id="${company.id}">
                View Company Brief
              </button>
              <button class="btn-outline js-copy-summary" type="button" data-company-id="${company.id}">
                Copy Summary
              </button>
            </div>
          </div>

          <div class="bento-grid">
            <article class="bento-card card-vacancies">
              <div class="card-label">
                <span>Number of Vacancies</span>
                <span>${company.openings.length} ${company.openings.length === 1 ? "Posting" : "Postings"}</span>
              </div>
              <div class="vacancy-figure">${formatNumber(company.totalVacancies)}</div>
              <div class="vacancy-sub">
                Across ${company.locations.length} ${company.locations.length === 1 ? "district" : "districts"} in Tamil Nadu
              </div>
            </article>

            <article class="bento-card card-roles">
              <div class="card-label">
                <span>Job Roles Available</span>
                <span>${company.roles.length > 0 ? company.roles.length + " Role(s)" : "Qualification-Based"}</span>
              </div>
              ${rolesHtml}
            </article>

            <article class="bento-card card-location-salary">
              <div class="meta-split">
                <div class="meta-item">
                  <span class="meta-key">Job Location</span>
                  <div class="pill-list">${locationsHtml}</div>
                </div>
                <div class="meta-item">
                  <span class="meta-key">Salary Details (Per Month)</span>
                  <div class="pill-list">${salariesHtml}</div>
                </div>
              </div>
            </article>

            <article class="bento-card card-qual-exp">
              <div class="meta-split">
                <div class="meta-item">
                  <span class="meta-key">Educational Qualification</span>
                  ${qualsHtml}
                </div>
                <div class="meta-item">
                  <span class="meta-key">Experience Requirement</span>
                  <span class="not-specified">${escapeHtml(company.experience)}</span>
                </div>
              </div>
            </article>

            <article class="bento-card card-contact">
              <div class="card-label">
                <span>Application / Contact Details</span>
              </div>
              <span class="not-specified">${escapeHtml(company.contact)}</span>
              <div class="vacancy-sub">
                Source: Online Job Portal.pdf (S.No ${company.openings.map((o) => o.sno).join(", ")})
              </div>
            </article>

            <article class="bento-card card-openings">
              <div class="card-label">
                <span>Grouped PDF Job Openings Breakdown</span>
                <span>Exact Source Records</span>
              </div>
              <div class="openings-scroll">
                <table class="openings-table">
                  <thead>
                    <tr>
                      <th>S.No</th>
                      <th>Job Type / Role (PDF)</th>
                      <th>Location</th>
                      <th>Vacancies</th>
                      <th>Salary (Per Month)</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${openingsRowsHtml}
                  </tbody>
                </table>
              </div>
            </article>
          </div>
        </div>
      </section>
    `;
  }

  function renderSlides() {
    clearTimeout(transitionTimer);
    isTransitioning = false;

    if (filteredCompanies.length === 0) {
      slidesTrack.innerHTML = "";
      emptyState.classList.remove("hidden");
      updateChromeState();
      populateQuickSelect();
      return;
    }

    emptyState.classList.add("hidden");
    slidesTrack.innerHTML = filteredCompanies.map((c) => buildSlideMarkup(c)).join("");
    currentIndex = Math.max(0, Math.min(currentIndex, filteredCompanies.length - 1));
    goToSlide(currentIndex, { animate: false });
    populateQuickSelect();
  }

  function updateChromeState() {
    const total = filteredCompanies.length;

    if (total === 0) {
      counterCurrent.textContent = "00";
      counterTotal.textContent = "00";
      progressFill.style.width = "0%";
      progressTrack.setAttribute("aria-valuenow", "0");
      progressTrack.setAttribute("aria-valuemax", "0");
      prevBtn.disabled = true;
      nextBtn.disabled = true;
      prevEdgeBtn.disabled = true;
      nextEdgeBtn.disabled = true;
      dockIndustryLabel.textContent = "No Matches";
      dockVacancySummary.textContent = "0 Vacancies";
      return;
    }

    const active = filteredCompanies[currentIndex];
    document.body.setAttribute("data-active-industry", active.industry);

    counterCurrent.textContent = formatCounter(currentIndex + 1);
    counterTotal.textContent = formatCounter(total);

    const pct = ((currentIndex + 1) / total) * 100;
    progressFill.style.width = `${pct}%`;
    progressTrack.setAttribute("aria-valuenow", String(currentIndex + 1));
    progressTrack.setAttribute("aria-valuemax", String(total));

    prevBtn.disabled = currentIndex === 0;
    prevEdgeBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex >= total - 1;
    nextEdgeBtn.disabled = currentIndex >= total - 1;
    if (isTransitioning) {
      prevBtn.disabled = true;
      prevEdgeBtn.disabled = true;
      nextBtn.disabled = true;
      nextEdgeBtn.disabled = true;
    }

    const totalFilteredVacancies = filteredCompanies.reduce((sum, c) => sum + c.totalVacancies, 0);
    dockIndustryLabel.textContent = active.industry;
    dockVacancySummary.textContent = `${formatNumber(totalFilteredVacancies)} Vacancies Across ${total} ${total === 1 ? "Company" : "Companies"}`;

    if (quickSelect.options.length > currentIndex + 1) {
      quickSelect.value = String(currentIndex);
    }
    if (mobileQuickSelect.options.length > currentIndex + 1) {
      mobileQuickSelect.value = String(currentIndex);
    }
  }

  function goToSlide(index, { animate = true } = {}) {
    if (filteredCompanies.length === 0 || (animate && isTransitioning)) return;
    const nextIndex = Math.max(0, Math.min(index, filteredCompanies.length - 1));
    if (animate && nextIndex === currentIndex) return;

    clearTimeout(transitionTimer);
    currentIndex = nextIndex;

    Array.from(slidesTrack.children).forEach((slide, slideIndex) => {
      const isActive = slideIndex === currentIndex;
      slide.classList.toggle("is-active", isActive);
      slide.setAttribute("aria-hidden", String(!isActive));
      slide.inert = !isActive;
    });

    if (!animate) {
      isTransitioning = false;
      slidesTrack.classList.add("is-dragging");
      slidesTrack.style.transform = `translate3d(-${currentIndex * 100}%, 0, 0)`;
      // Force layout flush before re-enabling transition
      void slidesTrack.offsetWidth;
      slidesTrack.classList.remove("is-dragging");
    } else {
      isTransitioning = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      updateChromeState();
      slidesTrack.style.transform = `translate3d(-${currentIndex * 100}%, 0, 0)`;
      if (isTransitioning) {
        transitionTimer = setTimeout(finishSlideTransition, 700);
      }
    }

    updateChromeState();
  }

  function finishSlideTransition() {
    clearTimeout(transitionTimer);
    isTransitioning = false;
    updateChromeState();
  }

  slidesTrack.addEventListener("transitionend", (event) => {
    if (event.target === slidesTrack && event.propertyName === "transform") {
      finishSlideTransition();
    }
  });

  function applyFilters(source = "desktop") {
    const query = (source === "mobile" ? mobileSearchInput.value : searchInput.value).trim().toLowerCase();
    const industry = source === "mobile" ? mobileIndustryFilter.value : industryFilter.value;
    const location = source === "mobile" ? mobileLocationFilter.value : locationFilter.value;

    // Keep desktop and mobile controls synchronized
    searchInput.value = query;
    mobileSearchInput.value = query;
    industryFilter.value = industry;
    mobileIndustryFilter.value = industry;
    locationFilter.value = location;
    mobileLocationFilter.value = location;

    const hasActiveFilters = query !== "" || industry !== "ALL" || location !== "ALL";
    resetFiltersBtn.classList.toggle("hidden", !hasActiveFilters);
    activeFilterDot.classList.toggle("hidden", !hasActiveFilters);

    filteredCompanies = COMPANIES.filter((c) => {
      if (industry !== "ALL" && c.industry !== industry) return false;
      if (location !== "ALL" && !c.locations.includes(location)) return false;
      if (query) {
        const haystack = [
          c.name,
          c.boothCode,
          c.industry,
          ...c.locations,
          ...c.jobTypes,
          ...c.roles,
          ...c.qualifications,
          ...c.salaries,
          c.experience,
          c.contact,
          ...c.openings.map((opening) => `${opening.jobType} ${opening.location}`)
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });

    currentIndex = 0;
    renderSlides();
  }

  function resetAllFilters() {
    searchInput.value = "";
    mobileSearchInput.value = "";
    industryFilter.value = "ALL";
    mobileIndustryFilter.value = "ALL";
    locationFilter.value = "ALL";
    mobileLocationFilter.value = "ALL";
    applyFilters("desktop");
  }

  // =========================================================
  // DIRECTORY MODAL
  // =========================================================
  function renderDirectory(filterText = "") {
    const q = filterText.trim().toLowerCase();
    const activeCompany = filteredCompanies[currentIndex] || null;

    const items = filteredCompanies
      .map((c, idx) => ({ company: c, filteredIdx: idx }))
      .filter(({ company }) => {
        if (!q) return true;
        return [company.name, company.industry, ...company.locations, ...company.jobTypes]
          .join(" ")
          .toLowerCase()
          .includes(q);
      });

    dirCount.textContent = String(filteredCompanies.length);
    directoryStats.textContent = `Showing ${items.length} of ${filteredCompanies.length}`;

    directoryGrid.innerHTML = items
      .map(({ company, filteredIdx }) => {
        const isCurrent = activeCompany && activeCompany.id === company.id;
        return `
          <button class="dir-item ${isCurrent ? "is-current" : ""}" type="button" data-slide-idx="${filteredIdx}">
            <div class="dir-item-top">
              <span>${escapeHtml(company.boothCode)} • ${escapeHtml(company.industry)}</span>
              <span>${formatNumber(company.totalVacancies)} jobs</span>
            </div>
            <div class="dir-item-name">${escapeHtml(company.name)}</div>
            <div class="dir-item-meta">${escapeHtml(company.locations.join(", "))}</div>
          </button>
        `;
      })
      .join("");
  }

  function openDirectory() {
    directorySearchInput.value = "";
    renderDirectory("");
    directoryModal.hidden = false;
    directorySearchInput.focus();
  }

  function closeDirectory() {
    directoryModal.hidden = true;
  }

  // =========================================================
  // COMPANY DETAIL BRIEF MODAL & COPY
  // =========================================================
  function buildPlainSummary(company) {
    const openingsLines = company.openings
      .map((o) => `  - [S.No ${o.sno}] ${o.jobType} | ${o.location} | ${o.vacancies} vacancies | Rs. ${o.salary}/mo`)
      .join("\n");

    return [
      `CAREERVERSE — Tamil Nadu Mega Job Exhibition 2026`,
      `Booth: ${company.boothCode}`,
      `Company: ${company.name}`,
      `Industry: ${company.industry}`,
      `Total Vacancies: ${company.totalVacancies}`,
      `Locations: ${company.locations.length ? company.locations.join(", ") : "Not specified"}`,
      `Salary Range(s): ${company.salaries.length ? company.salaries.join(", ") : "Not specified"}`,
      `Roles: ${company.roles.length ? company.roles.join(", ") : "Not specified"}`,
      `Educational Qualification: ${company.qualifications.length ? company.qualifications.join(", ") : "Not specified"}`,
      `Experience Requirement: ${company.experience}`,
      `Application / Contact Details: ${company.contact}`,
      `Openings:`,
      openingsLines
    ].join("\n");
  }

  function openDetailModal(companyId) {
    const company = COMPANIES.find((c) => c.id === companyId);
    if (!company) return;

    detailBooth.textContent = `BOOTH ${company.boothCode} • ${company.industry.toUpperCase()}`;
    detailTitle.textContent = company.name;
    copyBriefBtn.dataset.companyId = String(company.id);
    copyBriefBtn.textContent = "Copy Company Brief";

    detailBody.innerHTML = `
      <div class="detail-section">
        <h3>Overview</h3>
        <p><strong>Total Vacancies:</strong> ${formatNumber(company.totalVacancies)} across ${company.openings.length} PDF posting(s)</p>
        <p><strong>Job Location(s):</strong> ${company.locations.length ? escapeHtml(company.locations.join(", ")) : "Not specified"}</p>
        <p><strong>Monthly Salary:</strong> ${company.salaries.length ? `₹${escapeHtml(company.salaries.join(" | ₹"))}` : "Not specified"}</p>
      </div>
      <div class="detail-section">
        <h3>Eligibility & Contact (From Source PDF)</h3>
        <p><strong>Job Roles Available:</strong> ${company.roles.length ? escapeHtml(company.roles.join(", ")) : "Not specified"}</p>
        <p><strong>Educational Qualification:</strong> ${company.qualifications.length ? escapeHtml(company.qualifications.join(", ")) : "Not specified"}</p>
        <p><strong>Experience Requirement:</strong> ${escapeHtml(company.experience)}</p>
        <p><strong>Application / Contact Details:</strong> ${escapeHtml(company.contact)}</p>
      </div>
      <div class="detail-section">
        <h3>All Source Rows (${company.openings.length})</h3>
        <div class="openings-scroll">
          <table class="openings-table">
            <thead>
              <tr>
                <th>S.No</th>
                <th>Job Type (PDF)</th>
                <th>Location</th>
                <th>Vacancies</th>
                <th>Salary</th>
              </tr>
            </thead>
            <tbody>
              ${company.openings
                .map(
                  (o) => `
                  <tr>
                    <td class="sno">#${escapeHtml(o.sno)}</td>
                    <td>${escapeHtml(o.jobType)}</td>
                    <td>${escapeHtml(o.location)}</td>
                    <td class="num">${formatNumber(o.vacancies)}</td>
                    <td>₹${escapeHtml(o.salary)}</td>
                  </tr>
                `
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;

    detailModal.hidden = false;
  }

  function closeDetailModal() {
    detailModal.hidden = true;
  }

  async function copyCompanyText(companyId, triggerBtn) {
    const company = COMPANIES.find((c) => c.id === companyId);
    if (!company) return;
    const text = buildPlainSummary(company);
    try {
      await navigator.clipboard.writeText(text);
      const original = triggerBtn.textContent;
      triggerBtn.textContent = "Copied!";
      setTimeout(() => {
        triggerBtn.textContent = original;
      }, 1500);
    } catch {
      triggerBtn.textContent = "Clipboard Unavailable";
    }
  }

  // =========================================================
  // TOUCH SWIPE SUPPORT
  // =========================================================
  let touchStartX = 0;
  let touchStartY = 0;
  let touchDeltaX = 0;
  let isSwiping = false;

  slidesViewport.addEventListener(
    "touchstart",
    (e) => {
      if (isTransitioning || e.touches.length !== 1 || filteredCompanies.length <= 1) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
      touchDeltaX = 0;
      isSwiping = false;
    },
    { passive: true }
  );

  slidesViewport.addEventListener(
    "touchmove",
    (e) => {
      if (isTransitioning || e.touches.length !== 1 || filteredCompanies.length <= 1) return;
      const dx = e.touches[0].clientX - touchStartX;
      const dy = e.touches[0].clientY - touchStartY;

      if (!isSwiping && Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        isSwiping = true;
        slidesTrack.classList.add("is-dragging");
      }

      if (isSwiping) {
        touchDeltaX = dx;
        const baseOffset = -currentIndex * slidesViewport.clientWidth;
        slidesTrack.style.transform = `translate3d(${baseOffset + dx}px, 0, 0)`;
      }
    },
    { passive: true }
  );

  slidesViewport.addEventListener("touchend", () => {
    if (!isSwiping) return;
    slidesTrack.classList.remove("is-dragging");
    const threshold = Math.min(80, slidesViewport.clientWidth * 0.2);

    if (touchDeltaX < -threshold && currentIndex < filteredCompanies.length - 1) {
      goToSlide(currentIndex + 1);
    } else if (touchDeltaX > threshold && currentIndex > 0) {
      goToSlide(currentIndex - 1);
    } else {
      goToSlide(currentIndex);
    }
    isSwiping = false;
  });
  slidesViewport.addEventListener("touchcancel", () => {
    if (!isSwiping) return;
    isSwiping = false;
    slidesTrack.classList.remove("is-dragging");
    goToSlide(currentIndex);
  });

  // =========================================================
  // EVENT LISTENERS
  // =========================================================
  prevBtn.addEventListener("click", () => goToSlide(currentIndex - 1));
  nextBtn.addEventListener("click", () => goToSlide(currentIndex + 1));
  prevEdgeBtn.addEventListener("click", () => goToSlide(currentIndex - 1));
  nextEdgeBtn.addEventListener("click", () => goToSlide(currentIndex + 1));

  searchInput.addEventListener("input", () => applyFilters("desktop"));
  industryFilter.addEventListener("change", () => applyFilters("desktop"));
  locationFilter.addEventListener("change", () => applyFilters("desktop"));
  quickSelect.addEventListener("change", (e) => {
    if (e.target.value !== "") goToSlide(Number(e.target.value));
  });

  mobileSearchInput.addEventListener("input", () => applyFilters("mobile"));
  mobileIndustryFilter.addEventListener("change", () => applyFilters("mobile"));
  mobileLocationFilter.addEventListener("change", () => applyFilters("mobile"));
  mobileQuickSelect.addEventListener("change", (e) => {
    if (e.target.value !== "") {
      goToSlide(Number(e.target.value));
      mobileFilterSheet.hidden = true;
      mobileFiltersToggle.setAttribute("aria-expanded", "false");
    }
  });

  resetFiltersBtn.addEventListener("click", resetAllFilters);
  mobileResetBtn.addEventListener("click", resetAllFilters);
  emptyResetBtn.addEventListener("click", resetAllFilters);

  mobileFiltersToggle.addEventListener("click", () => {
    const willOpen = mobileFilterSheet.hidden;
    mobileFilterSheet.hidden = !willOpen;
    mobileFiltersToggle.setAttribute("aria-expanded", String(willOpen));
  });
  closeMobileFiltersBtn.addEventListener("click", () => {
    mobileFilterSheet.hidden = true;
    mobileFiltersToggle.setAttribute("aria-expanded", "false");
  });

  directoryBtn.addEventListener("click", openDirectory);
  mobileDirectoryBtn.addEventListener("click", () => {
    mobileFilterSheet.hidden = true;
    mobileFiltersToggle.setAttribute("aria-expanded", "false");
    openDirectory();
  });
  counterTrigger.addEventListener("click", openDirectory);
  closeDirectoryBtn.addEventListener("click", closeDirectory);
  directorySearchInput.addEventListener("input", (e) => renderDirectory(e.target.value));

  directoryGrid.addEventListener("click", (e) => {
    const item = e.target.closest(".dir-item");
    if (!item) return;
    goToSlide(Number(item.dataset.slideIdx));
    closeDirectory();
  });

  directoryModal.addEventListener("click", (e) => {
    if (e.target === directoryModal) closeDirectory();
  });

  slidesTrack.addEventListener("click", (e) => {
    const briefBtn = e.target.closest(".js-open-brief");
    if (briefBtn) {
      openDetailModal(Number(briefBtn.dataset.companyId));
      return;
    }
    const copyBtn = e.target.closest(".js-copy-summary");
    if (copyBtn) {
      copyCompanyText(Number(copyBtn.dataset.companyId), copyBtn);
    }
  });

  closeDetailBtn.addEventListener("click", closeDetailModal);
  closeDetailDoneBtn.addEventListener("click", closeDetailModal);
  detailModal.addEventListener("click", (e) => {
    if (e.target === detailModal) closeDetailModal();
  });
  copyBriefBtn.addEventListener("click", () => {
    copyCompanyText(Number(copyBriefBtn.dataset.companyId), copyBriefBtn);
  });

  // Keyboard Navigation
  document.addEventListener("keydown", (e) => {
    const activeTag = document.activeElement?.tagName;
    const isTyping = activeTag === "INPUT" || activeTag === "TEXTAREA" || activeTag === "SELECT";

    if (e.key === "Escape") {
      if (!detailModal.hidden) closeDetailModal();
      else if (!directoryModal.hidden) closeDirectory();
      else if (!mobileFilterSheet.hidden) {
        mobileFilterSheet.hidden = true;
        mobileFiltersToggle.setAttribute("aria-expanded", "false");
      }
      return;
    }

    if (e.key === "/" && !isTyping) {
      e.preventDefault();
      searchInput.focus();
      return;
    }

    if (isTyping || !directoryModal.hidden || !detailModal.hidden) return;

    if (e.key === "ArrowRight") {
      e.preventDefault();
      goToSlide(currentIndex + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goToSlide(currentIndex - 1);
    } else if (e.key === "Home") {
      e.preventDefault();
      goToSlide(0);
    } else if (e.key === "End") {
      e.preventDefault();
      goToSlide(filteredCompanies.length - 1);
    }
  });

  // Init
  populateFilters();
  emptyResetBtn.textContent = `Show All ${COMPANIES.length} Companies`;
  renderSlides();
})();
