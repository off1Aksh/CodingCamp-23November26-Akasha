// Expense & Budget Visualizer — vanilla JS + Local Storage
(function () {
  "use strict";

  var STORAGE_KEY = "aurum.transactions";
  var DEFAULT_CATEGORIES = [
    { name: "Food", color: "#d9b26f" },
    { name: "Transport", color: "#8fb3a6" },
    { name: "Fun", color: "#c98c7b" }
  ];
  var categories = loadCategories();

  var form = document.getElementById("form");
  var nameInput = document.getElementById("name");
  var amountInput = document.getElementById("amount");
  var errorEl = document.getElementById("error");
  var listEl = document.getElementById("list");
  var listEmpty = document.getElementById("listEmpty");
  var totalEl = document.getElementById("total");
  var countEl = document.getElementById("count");
  var legendEl = document.getElementById("legend");
  var chartEmpty = document.getElementById("chartEmpty");
  var canvas = document.getElementById("chart");
  var sortSelect = document.getElementById("sortSelect");
  var themeToggle = document.getElementById("themeToggle");
  var themeIcon = themeToggle.querySelector(".theme-icon");
  var budgetLimitInput = document.getElementById("budgetLimit");
  var warningText = document.getElementById("warningText");
  var categoryChips = document.getElementById("categoryChips");
  var newCategoryInput = document.getElementById("newCategoryName");
  var addCategoryBtn = document.getElementById("addCategoryBtn");
  var monthFilter = document.getElementById("monthFilter");

  var transactions = load();
  var chart = null;
  var currentSort = "newest"; // newest | oldest | amountHigh | amountLow | category
  var isDarkMode = loadTheme();
  var budgetLimit = loadBudgetLimit();
  var EXPENSIVE_THRESHOLD = 100000; // Items above 100k marked as expensive
  var currentMonthFilter = "all";

  // ----- Storage -----
  function load() {
    try {
      var data = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (!Array.isArray(data)) return [];
      // Backward compat: add timestamp to old transactions
      data.forEach(function (t) {
        if (!t.timestamp) t.timestamp = Date.now() - Math.random() * 86400000 * 30; // random last 30 days
      });
      return data;
    } catch (e) {
      return [];
    }
  }
  function save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  }
  function loadTheme() {
    var saved = localStorage.getItem("aurum.theme");
    var isDark = saved === null ? true : saved === "dark";
    applyTheme(isDark);
    return isDark;
  }
  function saveTheme(isDark) {
    localStorage.setItem("aurum.theme", isDark ? "dark" : "light");
  }
  function applyTheme(isDark) {
    document.body.classList.toggle("light-mode", !isDark);
    themeIcon.textContent = isDark ? "☀️" : "🌙";
  }
  function loadBudgetLimit() {
    var saved = localStorage.getItem("aurum.budgetLimit");
    var limit = saved ? parseFloat(saved) : 0;
    if (limit > 0) budgetLimitInput.value = limit;
    return limit;
  }
  function saveBudgetLimit(limit) {
    localStorage.setItem("aurum.budgetLimit", limit.toString());
  }
  function loadCategories() {
    try {
      var saved = localStorage.getItem("aurum.categories");
      return saved ? JSON.parse(saved) : DEFAULT_CATEGORIES.slice();
    } catch (e) {
      return DEFAULT_CATEGORIES.slice();
    }
  }
  function saveCategories() {
    localStorage.setItem("aurum.categories", JSON.stringify(categories));
  }
  function generateColor() {
    var hues = [30, 45, 160, 180, 200, 280, 320, 15, 350];
    var hue = hues[Math.floor(Math.random() * hues.length)];
    var sat = 35 + Math.floor(Math.random() * 25);
    var light = 60 + Math.floor(Math.random() * 15);
    return "hsl(" + hue + ", " + sat + "%, " + light + "%)";
  }
  function getMonthKey(timestamp) {
    var d = new Date(timestamp);
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0");
  }
  function getMonthLabel(monthKey) {
    var months = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
    var parts = monthKey.split("-");
    return months[parseInt(parts[1]) - 1] + " " + parts[0];
  }
  function filterTransactions() {
    if (currentMonthFilter === "all") return transactions;
    return transactions.filter(function (t) {
      return getMonthKey(t.timestamp) === currentMonthFilter;
    });
  }
  function buildMonthOptions() {
    var months = {};
    transactions.forEach(function (t) {
      var key = getMonthKey(t.timestamp);
      months[key] = true;
    });
    var sorted = Object.keys(months).sort().reverse();
    monthFilter.innerHTML = '<option value="all">Semua Waktu</option>' +
      sorted.map(function (m) {
        return '<option value="' + m + '">' + getMonthLabel(m) + '</option>';
      }).join("");
  }

  // ----- Helpers -----
  function formatRp(n) {
    return "Rp " + Math.round(n).toLocaleString("id-ID");
  }
  function totalsByCategory() {
    var filtered = filterTransactions();
    var totals = {};
    categories.forEach(function (c) { totals[c.name] = 0; });
    filtered.forEach(function (t) { 
      if (totals[t.category] !== undefined) totals[t.category] += t.amount; 
    });
    return totals;
  }
  function escapeHtml(s) {
    var d = document.createElement("div");
    d.textContent = s;
    return d.innerHTML;
  }
  function sortTransactions(arr) {
    var sorted = arr.slice();
    if (currentSort === "newest") sorted.reverse();
    else if (currentSort === "oldest") ; // already oldest first (by id/timestamp)
    else if (currentSort === "amountHigh") sorted.sort(function (a, b) { return b.amount - a.amount; });
    else if (currentSort === "amountLow") sorted.sort(function (a, b) { return a.amount - b.amount; });
    else if (currentSort === "category") sorted.sort(function (a, b) { return a.category.localeCompare(b.category); });
    return sorted;
  }

  // ----- Render -----
  function renderCategories() {
    categoryChips.innerHTML = categories.map(function (cat) {
      return (
        '<label class="chip" style="--c:' + cat.color + '">' +
          '<input type="radio" name="category" value="' + cat.name + '" />' +
          '<b>' + cat.name + '</b>' +
        '</label>'
      );
    }).join("");
  }
  
  function renderList() {
    var filtered = filterTransactions();
    listEl.innerHTML = sortTransactions(filtered).map(function (t) {
      var cat = categories.find(function (c) { return c.name === t.category; });
      var color = cat ? cat.color : "#9c9184";
      var isExpensive = t.amount >= EXPENSIVE_THRESHOLD ? " expensive" : "";
      return (
        '<li class="item' + isExpensive + '" data-id="' + t.id + '" style="--c:' + color + '">' +
          '<div class="item__dot">' + t.category.charAt(0) + "</div>" +
          '<div class="item__body">' +
            '<p class="item__name">' + escapeHtml(t.name) + "</p>" +
            '<p class="item__cat">' + t.category + "</p>" +
          "</div>" +
          '<span class="item__amount">' + formatRp(t.amount) + "</span>" +
          '<button class="item__del" aria-label="Hapus ' + escapeHtml(t.name) + '">&times;</button>' +
        "</li>"
      );
    }).join("");
    listEmpty.classList.toggle("hidden", filtered.length > 0);
  }

  function renderTotal() {
    var filtered = filterTransactions();
    var total = filtered.reduce(function (sum, t) { return sum + t.amount; }, 0);
    totalEl.textContent = formatRp(total);
    countEl.textContent = filtered.length;
    
    // Check budget limit
    var isOverLimit = budgetLimit > 0 && total > budgetLimit;
    totalEl.classList.toggle("over-limit", isOverLimit);
    
    if (isOverLimit) {
      var excess = total - budgetLimit;
      warningText.textContent = "Melebihi budget " + formatRp(excess);
    } else {
      warningText.textContent = "";
    }
    
    totalEl.classList.add("bump");
    setTimeout(function () { totalEl.classList.remove("bump"); }, 250);
  }

  function renderChart() {
    var totals = totalsByCategory();
    var catNames = categories.map(function (c) { return c.name; });
    var values = catNames.map(function (c) { return totals[c]; });
    var hasData = values.some(function (v) { return v > 0; });

    chartEmpty.classList.toggle("hidden", hasData);
    canvas.classList.toggle("hidden", !hasData);

    legendEl.innerHTML = categories.map(function (cat) {
      return '<li style="--c:' + cat.color + '"><i></i>' + cat.name + "<span>" + formatRp(totals[cat.name]) + "</span></li>";
    }).join("");

    if (typeof Chart === "undefined") return;

    if (!chart) {
      chart = new Chart(canvas, {
        type: "pie",
        data: {
          labels: catNames,
          datasets: [{
            data: values,
            backgroundColor: categories.map(function (c) { return c.color; }),
            borderColor: "#0b0a09",
            borderWidth: 3,
            hoverOffset: 10
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: {
              backgroundColor: "#16130f",
              borderColor: "rgba(222,190,130,0.3)",
              borderWidth: 1,
              titleColor: "#f3dcaa",
              bodyColor: "#f4ede1",
              padding: 12,
              callbacks: { label: function (ctx) { return " " + formatRp(ctx.parsed); } }
            }
          }
        }
      });
    } else {
      chart.data.labels = catNames;
      chart.data.datasets[0].data = values;
      chart.data.datasets[0].backgroundColor = categories.map(function (c) { return c.color; });
      chart.update();
    }
  }

  function render() {
    buildMonthOptions();
    renderCategories();
    renderList();
    renderTotal();
    renderChart();
  }

  // ----- Events -----
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = nameInput.value.trim();
    var amount = parseFloat(amountInput.value);
    var checked = form.querySelector('input[name="category"]:checked');

    var amountWrapper = document.getElementById("amountWrapper");

    nameInput.classList.toggle("invalid", !name);
    amountInput.classList.toggle("invalid", !(amount > 0));
    if (amountWrapper) amountWrapper.classList.toggle("invalid", !(amount > 0));

    if (!name || !(amount > 0) || !checked) {
      errorEl.textContent = "Mohon lengkapi nama, jumlah (lebih dari 0), dan kategori.";
      return;
    }

    errorEl.textContent = "";
    transactions.push({ 
      id: Date.now().toString(36), 
      name: name, 
      amount: amount, 
      category: checked.value,
      timestamp: Date.now()
    });
    save();
    render();
    form.reset();
    nameInput.focus();
  });

  listEl.addEventListener("click", function (e) {
    var btn = e.target.closest(".item__del");
    if (!btn) return;
    var item = btn.closest(".item");
    var id = item.getAttribute("data-id");
    item.classList.add("leaving");
    setTimeout(function () {
      transactions = transactions.filter(function (t) { return t.id !== id; });
      save();
      render();
    }, 220);
  });

  sortSelect.addEventListener("change", function () {
    currentSort = sortSelect.value;
    renderList();
  });

  themeToggle.addEventListener("click", function () {
    isDarkMode = !isDarkMode;
    applyTheme(isDarkMode);
    saveTheme(isDarkMode);
  });

  budgetLimitInput.addEventListener("change", function () {
    budgetLimit = parseFloat(budgetLimitInput.value) || 0;
    saveBudgetLimit(budgetLimit);
    renderTotal();
  });

  addCategoryBtn.addEventListener("click", function () {
    var name = newCategoryInput.value.trim();
    if (!name) return;
    
    var exists = categories.some(function (c) { return c.name.toLowerCase() === name.toLowerCase(); });
    if (exists) {
      errorEl.textContent = "Kategori sudah ada.";
      setTimeout(function () { errorEl.textContent = ""; }, 2000);
      return;
    }
    
    categories.push({ name: name, color: generateColor() });
    saveCategories();
    renderCategories();
    renderChart();
    newCategoryInput.value = "";
  });

  monthFilter.addEventListener("change", function () {
    currentMonthFilter = monthFilter.value;
    render();
  });

  // ----- Custom Dropdown -----
  function initCustomSelect(boxId, nativeSelectId, onChange) {
    var box = document.getElementById(boxId);
    var native = document.getElementById(nativeSelectId);
    if (!box || !native) return;

    var trigger = box.querySelector(".custom-select__trigger");
    var label = box.querySelector(".custom-select__label");
    var dropdown = box.querySelector(".custom-select__dropdown");

    function open() {
      box.classList.add("open");
      trigger.setAttribute("aria-expanded", "true");
    }
    function close() {
      box.classList.remove("open");
      trigger.setAttribute("aria-expanded", "false");
    }
    function toggle() {
      box.classList.contains("open") ? close() : open();
    }

    trigger.addEventListener("click", toggle);
    trigger.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); }
      if (e.key === "Escape") close();
    });

    dropdown.addEventListener("click", function (e) {
      var opt = e.target.closest(".custom-select__option");
      if (!opt) return;
      var val = opt.getAttribute("data-value");
      // update selected state
      dropdown.querySelectorAll(".custom-select__option").forEach(function (o) {
        o.classList.toggle("selected", o === opt);
      });
      label.textContent = opt.textContent;
      // sync native select
      native.value = val;
      close();
      if (onChange) onChange(val);
    });

    // close on outside click
    document.addEventListener("click", function (e) {
      if (!box.contains(e.target)) close();
    });

    return {
      // rebuild options from native select (used for monthFilter)
      sync: function () {
        var currentVal = native.value;
        dropdown.innerHTML = Array.from(native.options).map(function (o) {
          var sel = o.value === currentVal ? " selected" : "";
          return '<div class="custom-select__option' + sel + '" data-value="' + o.value + '">' + o.text + '</div>';
        }).join("");
        // update label
        var selectedOpt = native.options[native.selectedIndex];
        if (selectedOpt) label.textContent = selectedOpt.text;
      }
    };
  }

  var monthDropdown = initCustomSelect("monthSelectBox", "monthFilter", function (val) {
    currentMonthFilter = val;
    render();
  });

  initCustomSelect("sortSelectBox", "sortSelect", function (val) {
    currentSort = val;
    renderList();
  });

  // patch buildMonthOptions to also sync custom dropdown
  var _origBuildMonthOptions = buildMonthOptions;
  buildMonthOptions = function () {
    _origBuildMonthOptions();
    if (monthDropdown) monthDropdown.sync();
  };

  // ----- Number Input Stepper -----
  function initNumberStepper(inputId, decBtnId, incBtnId, step) {
    var input = document.getElementById(inputId);
    var decBtn = document.getElementById(decBtnId);
    var incBtn = document.getElementById(incBtnId);
    var wrapper = document.getElementById(inputId + "Wrapper");
    if (!input || !decBtn || !incBtn) return;

    var holdInterval = null;
    var holdTimeout = null;

    function ripple(btn) {
      btn.classList.add("ripple");
      setTimeout(function () { btn.classList.remove("ripple"); }, 300);
    }

    function changeValue(delta) {
      var current = parseFloat(input.value) || 0;
      var newVal = Math.max(0, current + delta);
      input.value = newVal || "";
      // remove invalid state if was invalid
      if (wrapper) wrapper.classList.remove("invalid");
      amountInput.classList.remove("invalid");
    }

    function startHold(btn, delta) {
      changeValue(delta);
      ripple(btn);
      holdTimeout = setTimeout(function () {
        holdInterval = setInterval(function () {
          changeValue(delta);
        }, 100);
      }, 400);
    }

    function stopHold() {
      clearTimeout(holdTimeout);
      clearInterval(holdInterval);
    }

    decBtn.addEventListener("mousedown", function () { startHold(decBtn, -step); });
    decBtn.addEventListener("mouseup", stopHold);
    decBtn.addEventListener("mouseleave", stopHold);
    decBtn.addEventListener("touchstart", function (e) { e.preventDefault(); startHold(decBtn, -step); });
    decBtn.addEventListener("touchend", stopHold);

    incBtn.addEventListener("mousedown", function () { startHold(incBtn, step); });
    incBtn.addEventListener("mouseup", stopHold);
    incBtn.addEventListener("mouseleave", stopHold);
    incBtn.addEventListener("touchstart", function (e) { e.preventDefault(); startHold(incBtn, step); });
    incBtn.addEventListener("touchend", stopHold);
  }

  initNumberStepper("amount", "amountDec", "amountInc", 1000);

  render();
})();
