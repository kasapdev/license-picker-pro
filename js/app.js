/* =====================================================================
   License Picker Pro — app.js
   Compare 7 OSS licenses and generate full, correctly-templated text.
   Classic script (no modules). Depends on window.WUS (core.js) and
   window.LP (licenses.js), both loaded before this file.
   ===================================================================== */
(function () {
  'use strict';

  var WUS = window.WUS;
  var LP = window.LP;
  var STORE_KEY = 'licensepicker.state';

  /* ----------------------------- DOM refs ---------------------------- */
  var licenseCards      = document.getElementById('licenseCards');
  var fieldProject       = document.getElementById('fieldProject');
  var fieldAuthor        = document.getElementById('fieldAuthor');
  var fieldYear          = document.getElementById('fieldYear');

  var licenseOutput      = document.getElementById('licenseOutput');
  var previewLicenseName = document.getElementById('previewLicenseName');
  var previewStats       = document.getElementById('previewStats');

  var btnCopy            = document.getElementById('btnCopy');
  var btnDownload        = document.getElementById('btnDownload');

  var compareTable       = document.getElementById('compareTable');

  /* Current selection state. */
  var currentId = LP.LICENSES[0].id;
  var lastOutput = '';

  /* =================================================================
     LICENSE CARDS (segmented card-select row)
     ================================================================= */
  function buildLicenseCards() {
    var html = '';
    LP.LICENSES.forEach(function (lic) {
      html += '<button type="button" class="license-card" data-id="' + lic.id + '" ' +
        'role="tab" aria-selected="false" title="' + WUS.escapeHtml(lic.fullName) + '">' +
        '<span class="license-card-name">' + WUS.escapeHtml(lic.name) + '</span>' +
        '<span class="license-card-tagline">' + WUS.escapeHtml(lic.tagline) + '</span>' +
        '</button>';
    });
    licenseCards.innerHTML = html;

    var cards = licenseCards.querySelectorAll('.license-card');
    for (var i = 0; i < cards.length; i++) {
      cards[i].addEventListener('click', function () {
        selectLicense(this.getAttribute('data-id'));
      });
    }
  }

  function syncCardSelection() {
    var cards = licenseCards.querySelectorAll('.license-card');
    for (var i = 0; i < cards.length; i++) {
      var isActive = cards[i].getAttribute('data-id') === currentId;
      cards[i].classList.toggle('is-active', isActive);
      cards[i].setAttribute('aria-selected', isActive ? 'true' : 'false');
    }
  }

  /* =================================================================
     PREVIEW RENDERING
     ================================================================= */
  function humanBytes(n) {
    if (n < 1024) return n + ' B';
    if (n < 1024 * 1024) return (n / 1024).toFixed(1) + ' KB';
    return (n / (1024 * 1024)).toFixed(2) + ' MB';
  }

  function byteLength(str) {
    try { return new Blob([str]).size; }
    catch (e) { return new TextEncoder().encode(str).length; }
  }

  function currentFields() {
    return {
      project: fieldProject.value,
      fullname: fieldAuthor.value,
      year: fieldYear.value
    };
  }

  function renderPreview() {
    var lic = LP.byId(currentId);
    if (!lic) return;
    var text = LP.fillTemplate(lic.text, currentFields());
    lastOutput = text;

    licenseOutput.textContent = text;
    previewLicenseName.textContent = lic.name;
    previewStats.textContent = text.split('\n').length + ' lines · ' + humanBytes(byteLength(text));

    syncCardSelection();
  }

  function selectLicense(id) {
    if (!LP.byId(id)) return;
    currentId = id;
    renderPreview();
    persist();
  }

  /* =================================================================
     COMPARE GRID
     ================================================================= */
  var PERMISSION_ROWS = [
    { key: 'commercial', label: 'Commercial use permitted' },
    { key: 'modify', label: 'Modification permitted' },
    { key: 'distribute', label: 'Distribution permitted' },
    { key: 'private', label: 'Private use permitted' },
    { key: 'patent', label: 'Patent use granted' }
  ];
  var CONDITION_ROWS = [
    { key: 'notice', label: 'License &amp; copyright notice required' },
    { key: 'stateChanges', label: 'State changes made to the code' },
    { key: 'discloseSource', label: 'Disclose source' },
    { key: 'sameLicense', label: 'Same license required (copyleft)' }
  ];
  var LIMITATION_ROWS = [
    { key: 'liability', label: 'Liability' },
    { key: 'warranty', label: 'Warranty' }
  ];

  function checkIcon(yes) {
    // role="img" + aria-label (instead of aria-hidden) so screen-reader users
    // get a "Yes"/"No" announcement for each cell — the comparison grid's
    // actual content isn't otherwise conveyed by icon shape/color alone.
    if (yes) {
      return '<svg class="cmp-icon cmp-yes" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="Yes"><path d="M20 6 9 17l-5-5"/></svg>';
    }
    return '<svg class="cmp-icon cmp-no" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="No"><path d="M6 6l12 12M18 6 6 18"/></svg>';
  }

  function buildCompareTable() {
    var html = '<thead><tr><th class="cmp-row-label"></th>';
    LP.LICENSES.forEach(function (lic) {
      html += '<th class="cmp-col-head" title="' + WUS.escapeHtml(lic.fullName) + '">' + WUS.escapeHtml(lic.name) + '</th>';
    });
    html += '</tr></thead><tbody>';

    function section(title, rows, dataKey) {
      html += '<tr class="cmp-section-row"><td colspan="' + (LP.LICENSES.length + 1) + '">' + title + '</td></tr>';
      rows.forEach(function (row) {
        html += '<tr><td class="cmp-row-label">' + row.label + '</td>';
        LP.LICENSES.forEach(function (lic) {
          var val = lic[dataKey][row.key];
          // For limitations, "true" in our data model isn't used (all false = "not granted"),
          // limitations are inherent to every license here, so always show as present.
          html += '<td class="cmp-cell">' + checkIcon(dataKey === 'limitations' ? true : !!val) + '</td>';
        });
        html += '</tr>';
      });
    }

    section('Permissions', PERMISSION_ROWS, 'permissions');
    section('Conditions', CONDITION_ROWS, 'conditions');
    section('Limitations', LIMITATION_ROWS, 'limitations');

    html += '</tbody>';
    compareTable.innerHTML = html;
  }

  /* =================================================================
     COPY / DOWNLOAD
     ================================================================= */
  function copyLicense() {
    if (!lastOutput) { WUS.toast('Nothing to copy yet', 'error'); return; }
    WUS.copy(lastOutput, 'License text copied to clipboard');
  }

  function downloadLicense() {
    if (!lastOutput) { WUS.toast('Nothing to download yet', 'error'); return; }
    WUS.download('LICENSE', lastOutput, 'text/plain;charset=utf-8');
    WUS.toast('Downloaded LICENSE');
  }

  /* =================================================================
     PERSISTENCE — remember last license, author, project & year
     ================================================================= */
  function persist() {
    WUS.store.set(STORE_KEY, {
      id: currentId,
      project: fieldProject.value,
      author: fieldAuthor.value,
      year: fieldYear.value
    });
  }
  var persistDebounced = WUS.debounce(persist, 300);

  function restore() {
    var saved = WUS.store.get(STORE_KEY, null);
    fieldYear.value = new Date().getFullYear();
    if (saved) {
      if (saved.id && LP.byId(saved.id)) currentId = saved.id;
      if (typeof saved.project === 'string') fieldProject.value = saved.project;
      if (typeof saved.author === 'string') fieldAuthor.value = saved.author;
      if (saved.year) fieldYear.value = saved.year;
    }
  }

  /* =================================================================
     SHORTCUTS HELP MODAL
     ================================================================= */
  var helpBackdrop = document.getElementById('helpBackdrop');
  var helpClose    = document.getElementById('helpClose');
  var shortcutRows = document.getElementById('shortcutRows');

  var SHORTCUTS = [
    { keys: ['mod', 'C'], desc: 'Copy license text' },
    { keys: ['mod', 'S'], desc: 'Download LICENSE file' },
    { keys: ['?'], desc: 'Show this help' },
    { keys: ['Esc'], desc: 'Close dialog' }
  ];

  function buildShortcutTable() {
    var html = '';
    SHORTCUTS.forEach(function (s) {
      var kbds = s.keys.map(function (k) { return '<kbd>' + WUS.escapeHtml(k) + '</kbd>'; }).join('');
      html += '<tr><td>' + WUS.escapeHtml(s.desc) + '</td><td>' + kbds + '</td></tr>';
    });
    shortcutRows.innerHTML = html;
  }

  function openHelp() { helpBackdrop.hidden = false; helpClose.focus(); }
  function closeHelp() { helpBackdrop.hidden = true; }

  helpClose.addEventListener('click', closeHelp);
  helpBackdrop.addEventListener('click', function (e) {
    if (e.target === helpBackdrop) closeHelp();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !helpBackdrop.hidden) closeHelp();
  });

  var helpBtns = document.querySelectorAll('[data-shortcut-help]');
  for (var i = 0; i < helpBtns.length; i++) helpBtns[i].addEventListener('click', openHelp);

  /* =================================================================
     WIRING
     ================================================================= */
  btnCopy.addEventListener('click', copyLicense);
  btnDownload.addEventListener('click', downloadLicense);

  fieldProject.addEventListener('input', function () { renderPreview(); persistDebounced(); });
  fieldAuthor.addEventListener('input', function () { renderPreview(); persistDebounced(); });
  fieldYear.addEventListener('input', function () { renderPreview(); persistDebounced(); });

  WUS.registerShortcut('mod+c', function () {
    // Avoid stealing native copy when the user is selecting text elsewhere.
    var sel = window.getSelection ? window.getSelection().toString() : '';
    if (sel) return;
    copyLicense();
  }, 'Copy license text');
  WUS.registerShortcut('mod+s', function () { downloadLicense(); }, 'Download LICENSE');
  WUS.registerShortcut('?', function () { openHelp(); }, 'Show shortcuts');

  /* =================================================================
     INIT
     ================================================================= */
  buildLicenseCards();
  buildCompareTable();
  buildShortcutTable();
  restore();
  renderPreview();
})();
