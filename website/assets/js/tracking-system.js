/**
 * SLS Tracking System - Enhanced Edition
 * Full-featured tracking interface with smart map integration
 */
(function (root) {
  'use strict';

  /* ── Configuration ─────────────────────────────────────────────────── */
  const config = {
    mapTiles: {
      sat: {
        url: 'https://{s}.google.com/vt/lyrs=s&x={x}&y={y}&z={z}',
        subdomains: ['mt0', 'mt1', 'mt2', 'mt3'],
        attribution: 'Google Satellite'
      },
      dark: {
        url: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
        subdomains: 'abcd',
        attribution: 'CartoDB'
      },
      atlas: {
        url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
        subdomains: 'ab',
        attribution: 'OpenStreetMap'
      }
    },
    animationSpeed: 50, // ms per frame for vessel movement
    autoPlayInterval: 8000 // ms between auto demo cycles
  };

  /* ── State ───────────────────────────────────────────────────────────── */
  const state = {
    currentShipment: null,
    currentTab: 'map',
    activeLayer: 'sat',
    activeFilter: 'all',
    autoPlay: true,
    map: null,
    vessels: [],
    routes: [],
    isArabic: false
  };

  /* ── Utility Functions ───────────────────────────────────────────────── */
  function _(key) {
    const el = document.querySelector(`[data-${state.isArabic ? 'ar' : 'en'}]`);
    return el ? el.getAttribute(`data-${state.isArabic ? 'ar' : 'en'}`) : key;
  }

  function setText(el, enText, arText) {
    if (!el) return;
    el.textContent = state.isArabic ? arText : enText;
  }

  function formatDate(date) {
    return new Intl.DateTimeFormat(state.isArabic ? 'ar-EG' : 'en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  }

  /* ── TMS Interface Builder ───────────────────────────────────────────── */
  function buildTMSInterface() {
    if (!state.currentShipment) return;

    const s = state.currentShipment;
    const isAr = state.isArabic;

    // Update header
    document.getElementById('tmsCode').textContent = `${s.mode} · ${s.id}`;
    document.getElementById('tmsRouteTag').textContent = s.tag;
    setText(
      document.getElementById('tmsStatusTxt'),
      s.stEn,
      s.stAr
    );

    // Build main card based on tab
    const mainCard = document.getElementById('tmsMainCard');
    const rail = document.getElementById('tmsRail');

    if (state.currentTab === 'map') {
      mainCard.innerHTML = buildMapView(s, isAr);
    } else if (state.currentTab === 'routing') {
      mainCard.innerHTML = buildRoutingView(s, isAr);
    } else if (state.currentTab === 'events') {
      mainCard.innerHTML = buildEventsView(s, isAr);
    } else if (state.currentTab === 'docs') {
      mainCard.innerHTML = buildDocsView(s, isAr);
    }

    // Build route rail (always visible)
    rail.innerHTML = buildRouteRail(s, isAr);
  }

  function buildMapView(s, isAr) {
    const steps = isAr ? s.stepsAr : s.stepsEn;
    const eta = isAr ? s.etaAr : s.etaEn;
    
    return `
      <div class="tms-map-box">
        <svg viewBox="0 0 400 220" style="background: linear-gradient(135deg, #0a2847 0%, #05182d 100%)">
          <defs>
            <linearGradient id="seaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#0d4068"/>
              <stop offset="100%" stop-color="#061a2d"/>
            </linearGradient>
          </defs>
          <!-- Stylized route line -->
          <path d="M 40 180 Q 120 100, 200 110 T 360 90" 
                stroke="#18cfff" stroke-width="2" fill="none" 
                stroke-dasharray="6 4" opacity="0.5"/>
          <!-- Origin port -->
          <circle cx="40" cy="180" r="8" fill="#ff7900"/>
          <text x="40" y="200" fill="#fff" font-size="11" text-anchor="middle">${steps[0][1].split('·')[0]}</text>
          <!-- Transit point -->
          <circle cx="200" cy="110" r="6" fill="#18cfff" opacity="0.7"/>
          <!-- Destination port -->
          <circle cx="360" cy="90" r="8" fill="#16d38a"/>
          <text x="360" y="110" fill="#fff" font-size="11" text-anchor="middle">${steps[steps.length - 1][1].split('·')[0]}</text>
          <!-- Moving vessel -->
          <circle cx="200" cy="110" r="5" fill="#ff7900">
            <animateTransform attributeName="transform" type="translate" 
                              values="0 0; 160 -20; 0 0" dur="4s" repeatCount="indefinite"/>
          </circle>
        </svg>
        <div class="tms-map-top">${isAr ? 'معاينة توضيحية' : 'Demo Preview'}</div>
        <div class="tms-map-cap">
          <span>${eta}</span>
          <span>${s.inc}</span>
        </div>
      </div>
    `;
  }

  function buildRoutingView(s, isAr) {
    const cargo = isAr ? s.cAr : s.cEn;
    return `
      <div class="info-grid">
        <div class="info-cell">
          <small>${isAr ? 'العميل' : 'CLIENT'}</small>
          <strong>${s.cli}</strong>
        </div>
        <div class="info-cell">
          <small>${isAr ? 'النوع' : 'MODE'}</small>
          <strong>${s.mode}</strong>
        </div>
        <div class="info-cell">
          <small>${isAr ? 'الشروط' : 'INCOTERM'}</small>
          <strong>${s.inc}</strong>
        </div>
        <div class="info-cell">
          <small>${isAr ? 'المسار' : 'ROUTE'}</small>
          <strong>${s.tag}</strong>
        </div>
      </div>
      <div style="margin-top: 10px; padding: 10px; background: #f7fafe; border: 1px solid #e3ecf5; border-radius: 7px;">
        <strong style="display: block; font-size: 10px; color: #526980; margin-bottom: 4px;">
          ${isAr ? 'البضاعة' : 'CARGO'}
        </strong>
        <span style="font-size: 11px; color: #2b4259;">${cargo}</span>
      </div>
    `;
  }

  function buildEventsView(s, isAr) {
    const events = isAr ? s.evAr : s.evEn;
    return events.map(([label, desc, status]) => `
      <div class="ev-row">
        <span>
          <span class="ev-dot ${status === 2 ? 'wait' : ''}"></span>
          ${label}
        </span>
        <small style="color: var(--muted);">${desc}</small>
      </div>
    `).join('');
  }

  function buildDocsView(s, isAr) {
    const docs = [
      ['Commercial Invoice', 'الفاتورة التجارية', true],
      ['Packing List', 'قائمة العبوة', true],
      ['Bill of Lading', 'بوليصة الشحن', true],
      ['ACID Format', 'تنسيق ACID', false]
    ];

    return docs.map(([enName, arName, ok]) => `
      <div class="doc-row">
        <span>${isAr ? arName : enName}</span>
        <span class="doc-ok">${ok ? '✓' : '⏳'}</span>
      </div>
    `).join('');
  }

  function buildRouteRail(s, isAr) {
    const steps = isAr ? s.stepsAr : s.stepsEn;
    return `
      <h5>${isAr ? 'مراحل الشحنة' : 'SHIPMENT MILESTONES'}</h5>
      ${steps.map(([label, loc, status]) => `
        <div class="r-step ${status === 1 ? 'done' : status === 2 ? 'now' : ''}">
          <b>${label}</b>
          <small>${loc}</small>
        </div>
      `).join('')}
    `;
  }

  /* ── Accordion Builder ───────────────────────────────────────────────── */
  function buildAccordion() {
    const accList = document.getElementById('accList');
    if (!accList) return;

    const items = [
      {
        qEn: 'What does the demo show?',
        qAr: 'ماذا يعرض هذا النظام؟',
        aEn: 'Local sample shipments with preview milestones. Not connected to live carrier APIs.',
        aAr: 'شحنات تجريبية محلية مع مراحل افتراضية. غير متصل بأنظمة الشركات الفعلية.'
      },
      {
        qEn: 'Can I track my real shipment?',
        qAr: 'هل يمكن تتبع شحنتي الحقيقية؟',
        aEn: 'The portal is coming soon. Contact us to register your shipment.',
        aAr: 'البوابة قيد الإنشاء. تواصل معنا لتسجيل شحنتك.'
      },
      {
        qEn: 'Which systems will integrate?',
        qAr: 'ما الأنظمة التي ستتكامل؟',
        aEn: 'Nafeza, CargoX, carrier APIs and local warehouse systems as available.',
        aAr: 'نافذة وCargoX وأنظمة الشركات والمخازن حسب التوافر.'
      }
    ];

    accList.innerHTML = items.map((item, idx) => `
      <div class="acc-item" data-idx="${idx}">
        <button type="button" class="acc-btn">
          <span data-en="${item.qEn}" data-ar="${item.qAr}">${item.qEn}</span>
          <span class="acc-chev">▼</span>
        </button>
        <div class="acc-body">
          <p data-en="${item.aEn}" data-ar="${item.aAr}">${item.aEn}</p>
        </div>
      </div>
    `).join('');

    // Accordion toggle
    accList.addEventListener('click', (e) => {
      const btn = e.target.closest('.acc-btn');
      if (!btn) return;
      const item = btn.closest('.acc-item');
      const wasOpen = item.classList.contains('open');
      
      // Close all
      accList.querySelectorAll('.acc-item').forEach(i => i.classList.remove('open'));
      
      // Toggle current
      if (!wasOpen) item.classList.add('open');
    });
  }

  /* ── Map Initialization ───────────────────────────────────────────────── */
  function initMap() {
    const container = document.getElementById('real-world-map');
    if (!container || typeof L === 'undefined') {
      console.warn('Leaflet not loaded or container missing');
      document.getElementById('mapStatus').textContent = 
        state.isArabic ? 'مكتبة الخريطة قيد التحميل...' : 'Loading map library...';
      return;
    }

    state.map = L.map('real-world-map', {
      zoomControl: false,
      attributionControl: true,
      scrollWheelZoom: true
    }).setView([30, 20], 3);

    // Initial tile layer
    updateMapLayer('sat');

    // Add sample markers
    addSampleMarkers();

    document.getElementById('mapStatus').textContent = '';
  }

  function updateMapLayer(layerName) {
    if (!state.map) return;
    
    // Remove existing layers
    state.map.eachLayer(layer => {
      if (layer instanceof L.TileLayer) {
        state.map.removeLayer(layer);
      }
    });

    // Add new layer
    const layerConfig = config.mapTiles[layerName];
    L.tileLayer(layerConfig.url, {
      subdomains: layerConfig.subdomains,
      attribution: layerConfig.attribution,
      maxZoom: 18
    }).addTo(state.map);

    state.activeLayer = layerName;
  }

  function addSampleMarkers() {
    if (!state.map) return;

    const ports = [
      { name: 'Alexandria', coords: [31.2, 29.9], type: 'sea' },
      { name: 'Rotterdam', coords: [51.9, 4.5], type: 'sea' },
      { name: 'Shanghai', coords: [31.2, 121.5], type: 'sea' },
      { name: 'Dubai', coords: [25.3, 55.4], type: 'air' },
      { name: 'Cairo', coords: [30.0, 31.2], type: 'air' }
    ];

    ports.forEach(port => {
      const color = port.type === 'sea' ? '#ff7900' : '#18cfff';
      const icon = L.divIcon({
        html: `<div style="width: 12px; height: 12px; background: ${color}; border: 2px solid #fff; border-radius: 50%; box-shadow: 0 0 8px ${color}66;"></div>`,
        className: 'hub-pin',
        iconSize: [12, 12]
      });

      L.marker(port.coords, { icon }).addTo(state.map)
        .bindPopup(`<strong>${port.name}</strong><br><small>${port.type === 'sea' ? 'Sea Port' : 'Airport'}</small>`);
    });
  }

  /* ── Event Handlers ───────────────────────────────────────────────────── */
  function setupEventHandlers() {
    // Tab switching
    document.querySelectorAll('.tms-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.tms-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        state.currentTab = tab.getAttribute('data-tab');
        buildTMSInterface();
      });
    });

    // Auto demo toggle
    const autoToggle = document.getElementById('autoToggle');
    if (autoToggle) {
      autoToggle.addEventListener('click', () => {
        state.autoPlay = !state.autoPlay;
        autoToggle.textContent = state.autoPlay ? '▶ Auto Demo ON' : '⏸ Auto Demo OFF';
        autoToggle.classList.toggle('paused', !state.autoPlay);
        if (state.autoPlay) startAutoDemo();
      });
    }

    // Search tracking
    const searchBtn = document.getElementById('tmsSearchBtn');
    const searchInput = document.getElementById('tmsSearch');
    if (searchBtn && searchInput) {
      const performSearch = async () => {
        const query = searchInput.value.trim();
        const msg = document.getElementById('tmsSearchMessage');
        
        if (!query) {
          msg.textContent = state.isArabic ? 'أدخل رقم الشحنة' : 'Enter tracking ID';
          msg.className = 'tms-search-message';
          return;
        }

        const shipment = await root.SLSTrackingProvider.getById(query);
        if (shipment) {
          state.currentShipment = shipment;
          buildTMSInterface();
          msg.textContent = state.isArabic ? '✓ تم العثور' : '✓ Found';
          msg.className = 'tms-search-message success';
        } else {
          msg.textContent = state.isArabic ? '✗ لم يتم العثور' : '✗ Not found';
          msg.className = 'tms-search-message';
        }
      };

      searchBtn.addEventListener('click', performSearch);
      searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') performSearch();
      });
    }

    // Map layer switcher
    document.querySelectorAll('[data-layer]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-layer]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        updateMapLayer(btn.getAttribute('data-layer'));
      });
    });

    // Map filters
    document.querySelectorAll('[data-filter]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-filter]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.activeFilter = btn.getAttribute('data-filter');
        // Filter logic would go here
      });
    });
  }

  /* ── Auto Demo ────────────────────────────────────────────────────────── */
  function startAutoDemo() {
    if (!state.autoPlay) return;

    const shipments = root.SLSTrackingProvider.list();
    let currentIndex = 0;

    setInterval(() => {
      if (!state.autoPlay) return;
      
      state.currentShipment = shipments[currentIndex];
      buildTMSInterface();
      
      currentIndex = (currentIndex + 1) % shipments.length;
    }, config.autoPlayInterval);
  }

  /* ── Language Toggle ───────────────────────────────────────────────────── */
  function setupLanguageSync() {
    // Listen for language changes from main site script
    document.addEventListener('sls:lang:change', (e) => {
      state.isArabic = e.detail.lang === 'ar';
      buildTMSInterface();
      buildAccordion();
    });
  }

  /* ── Initialization ────────────────────────────────────────────────────── */
  function init() {
    // Check if we have tracking data
    if (!root.SLSTrackingProvider) {
      console.error('SLSTrackingProvider not found');
      return;
    }

    // Load first shipment
    const shipments = root.SLSTrackingProvider.list();
    if (shipments.length > 0) {
      state.currentShipment = shipments[0];
    }

    // Build interface
    buildTMSInterface();
    buildAccordion();
    
    // Setup event handlers
    setupEventHandlers();
    setupLanguageSync();

    // Load map when Leaflet is ready
    if (typeof L !== 'undefined') {
      setTimeout(initMap, 500);
    } else {
      // Load Leaflet dynamically
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      document.head.appendChild(link);

      const script = document.createElement('script');
      script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
      script.onload = () => setTimeout(initMap, 500);
      document.body.appendChild(script);
    }

    // Start auto demo
    if (state.autoPlay) {
      startAutoDemo();
    }
  }

  // Run when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Export to window
  root.SLSTrackingSystem = Object.freeze({
    getState: () => ({ ...state }),
    loadShipment: (id) => {
      root.SLSTrackingProvider.getById(id).then(s => {
        if (s) {
          state.currentShipment = s;
          buildTMSInterface();
        }
      });
    }
  });

})(window);
