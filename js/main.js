/* Kai Thorne — page behaviour: package preselect, wallet slot, form guard. */
(function () {
  "use strict";

  var cfg = window.KAITHORNE_CONFIG || {};
  var cfgWallet = cfg.wallet || {};

  /* ---------- package buttons preselect the form ---------- */

  document.querySelectorAll("[data-package]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var select = document.getElementById("f-package");
      var wanted = btn.getAttribute("data-package");
      if (!select || !wanted) return;
      Array.prototype.forEach.call(select.options, function (opt) {
        if (opt.value === wanted) select.value = wanted;
      });
    });
  });

  /* ---------- payment network default follows the live wallet ---------- */

  var networkSelect = document.getElementById("f-network");
  if (networkSelect) {
    var hasTron = String(cfgWallet.tronUsdt || "").trim().length > 0;
    var hasSol = String(cfgWallet.solanaUsdc || "").trim().length > 0;
    /* When exactly one network has a live address, that is the honest default.
       With both empty or both filled, the markup's own default stands. */
    if (hasTron !== hasSol) {
      networkSelect.value = hasTron ? "USDT (TRC-20)" : "USDC (Solana)";
    }
  }

  /* ---------- wallet slot ---------- */

  var slot = document.getElementById("wallet-slot");
  var wallets = [
    { label: "USDC · Solana", short: "USDC (Solana)", addr: String(cfgWallet.solanaUsdc || "").trim() },
    { label: "USDT · TRC-20", short: "USDT (TRC-20)", addr: String(cfgWallet.tronUsdt || "").trim() }
  ].filter(function (w) { return w.addr.length > 0; });

  var invoiceUrl = String(cfg.nowpaymentsUrl || "").trim();

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      try {
        var ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        resolve();
      } catch (err) {
        reject(err);
      }
    });
  }

  function renderWallet() {
    if (!slot) return;
    if (wallets.length === 0 && !invoiceUrl) {
      /* Keep the honest default: the address ships with the invoice. */
      return;
    }

    slot.setAttribute("data-state", "ready");
    slot.textContent = "";

    var note = document.createElement("p");
    note.className = "wallet-title";
    note.textContent = "Pay directly";
    slot.appendChild(note);

    if (cfg.depositNote) {
      var sub = document.createElement("p");
      sub.className = "wallet-note";
      sub.style.marginBottom = "12px";
      sub.textContent = cfg.depositNote;
      slot.appendChild(sub);
    }

    wallets.forEach(function (w, index) {
      var box = document.createElement("div");
      box.className = "wallet-addr";

      var lab = document.createElement("span");
      lab.className = "wa-label";
      lab.textContent = w.label;
      box.appendChild(lab);

      var val = document.createElement("code");
      val.className = "wa-value";
      val.textContent = w.addr;
      box.appendChild(val);

      var copy = document.createElement("button");
      copy.type = "button";
      copy.className = "wallet-copy";
      copy.textContent = "Copy address";
      copy.addEventListener("click", function () {
        copyText(w.addr).then(function () {
          copy.textContent = "Copied";
          window.setTimeout(function () { copy.textContent = "Copy address"; }, 1800);
        }).catch(function () {
          copy.textContent = "Select the address above";
        });
      });
      box.appendChild(copy);
      slot.appendChild(box);

      if (index === 0) {
        var qrWrap = document.createElement("div");
        qrWrap.className = "wallet-qr";
        qrWrap.setAttribute("aria-label", "QR code for " + w.label);
        slot.appendChild(qrWrap);
        drawQr(qrWrap, w.addr);
      }
    });

    if (invoiceUrl) {
      var pay = document.createElement("a");
      pay.className = "btn btn-ghost btn-block";
      pay.href = invoiceUrl;
      pay.rel = "noopener";
      pay.target = "_blank";
      pay.style.marginTop = "12px";
      pay.textContent = "Pay with a checkout link";
      slot.appendChild(pay);
    }

    var warn = document.createElement("p");
    warn.className = "wallet-note";
    warn.style.marginTop = "10px";
    warn.textContent = "Check the network before sending. A TRC-20 transfer sent to a Solana address cannot be recovered.";
    slot.appendChild(warn);
  }

  function drawQr(container, text) {
    function draw() {
      if (!window.QRCode) return;
      container.textContent = "";
      new window.QRCode(container, {
        text: text,
        width: 156,
        height: 156,
        colorDark: "#0a0f1a",
        colorLight: "#ffffff",
        correctLevel: window.QRCode.CorrectLevel.M
      });
    }
    if (window.QRCode) {
      draw();
      return;
    }
    var script = document.createElement("script");
    script.src = "js/qrcode.min.js";
    script.onload = draw;
    document.head.appendChild(script);
  }

  renderWallet();

  /* ---------- order form ---------- */

  var form = document.getElementById("order-form");
  if (!form) return;

  var errorBox = document.getElementById("form-error");
  var submitBtn = document.getElementById("submit-btn");

  form.addEventListener("submit", function (event) {
    var required = ["f-name", "f-contact", "f-brief"];
    var firstBad = null;

    required.forEach(function (id) {
      var field = document.getElementById(id);
      if (field && !field.value.trim()) {
        if (!firstBad) firstBad = field;
      }
    });

    if (firstBad) {
      event.preventDefault();
      if (errorBox) errorBox.hidden = false;
      firstBad.focus();
      firstBad.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    if (errorBox) errorBox.hidden = true;
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Sending…";
    }
    /* Netlify Forms takes it from here and lands on /thanks.html. */
  });

  ["f-name", "f-contact", "f-brief"].forEach(function (id) {
    var field = document.getElementById(id);
    if (!field) return;
    field.addEventListener("input", function () {
      if (errorBox && !errorBox.hidden) errorBox.hidden = true;
    });
  });
})();
