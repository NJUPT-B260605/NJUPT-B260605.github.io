/* ============================================================
   B260605 班活动日历
   读取 window.CLASS_EVENTS，渲染单月月历：
   - 周一开头
   - 有活动的日期标红，可点击跳转到活动详情
   - 今天用虚线框标出
   - 默认显示离本月最近的有活动月份；没有活动时显示本月
   ============================================================ */
(function () {
  "use strict";

  var grid = document.getElementById("calendar-grid");
  var titleEl = document.getElementById("cal-title");
  var prevBtn = document.getElementById("cal-prev");
  var nextBtn = document.getElementById("cal-next");
  if (!grid || !titleEl) return;

  var events = Array.isArray(window.CLASS_EVENTS) ? window.CLASS_EVENTS : [];
  var holidays = window.CLASS_HOLIDAYS || {};
  var restDays = holidays.rest || {};
  var workDays = {};
  (holidays.work || []).forEach(function (k) { workDays[k] = true; });

  function pad(n) {
    return n < 10 ? "0" + n : String(n);
  }

  function keyOf(year, month, day) {
    return year + "-" + pad(month + 1) + "-" + pad(day);
  }

  function parseDate(str) {
    var parts = String(str).split("-");
    return new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
  }

  var today = new Date();
  today.setHours(0, 0, 0, 0);
  var todayKey = keyOf(today.getFullYear(), today.getMonth(), today.getDate());

  var byDate = {};
  events.forEach(function (ev) {
    if (!ev || typeof ev.date !== "string") return;
    var parts = ev.date.split("-");
    if (parts.length !== 3) return;
    var key = ev.date;
    if (!byDate[key]) byDate[key] = [];
    byDate[key].push(ev);
  });

  // 默认月份：离本月最近的有活动月份
  function defaultView() {
    var cy = today.getFullYear();
    var cm = today.getMonth();
    var best = null;
    Object.keys(byDate).forEach(function (k) {
      var d = parseDate(k);
      var index = d.getFullYear() * 12 + d.getMonth();
      var now = cy * 12 + cm;
      var dist = Math.abs(index - now);
      if (!best || dist < best.dist) {
        best = { year: d.getFullYear(), month: d.getMonth(), dist: dist };
      }
    });
    if (best) return { year: best.year, month: best.month };
    return { year: cy, month: cm };
  }

  var view = defaultView();

  function render() {
    titleEl.textContent = view.year + " 年 " + (view.month + 1) + " 月";
    grid.innerHTML = "";

    var firstDay = new Date(view.year, view.month, 1);
    var startOffset = (firstDay.getDay() + 6) % 7; // 周一 = 0
    var start = new Date(view.year, view.month, 1 - startOffset);

    for (var i = 0; i < 42; i++) {
      var d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
      var key = keyOf(d.getFullYear(), d.getMonth(), d.getDate());
      var inMonth = d.getMonth() === view.month && d.getFullYear() === view.year;
      var dayEvents = byDate[key] || [];
      var holidayName = inMonth ? (restDays[key] || "") : "";
      var isWorkDay = inMonth && !!workDays[key];

      var cell;
      if (dayEvents.length) {
        cell = document.createElement("a");
        cell.className = "cal-day cal-event";
        cell.href = dayEvents[0].href;
        var names = dayEvents.map(function (ev) { return ev.title; }).join("、");
        cell.title = names;
        cell.setAttribute(
          "aria-label",
          (d.getMonth() + 1) + " 月 " + d.getDate() + " 日，" + names + "，查看活动详情"
        );
      } else {
        cell = document.createElement("span");
        cell.className = "cal-day";
        if (holidayName) cell.title = holidayName;
        else if (isWorkDay) cell.title = "调休上班";
      }

      if (!inMonth) cell.classList.add("cal-outside");
      if (key === todayKey) cell.classList.add("cal-today");
      if (holidayName) cell.classList.add("cal-holiday");
      if (isWorkDay) cell.classList.add("cal-workday");

      var num = document.createElement("span");
      num.className = "cal-num";
      num.textContent = d.getDate();
      cell.appendChild(num);

      if (holidayName) {
        var prev = new Date(d.getFullYear(), d.getMonth(), d.getDate() - 1);
        var prevKey = keyOf(prev.getFullYear(), prev.getMonth(), prev.getDate());
        var tag = document.createElement("span");
        tag.className = "cal-tag cal-tag-rest";
        tag.textContent = restDays[prevKey] === holidayName ? "休" : holidayName;
        cell.appendChild(tag);
      } else if (isWorkDay) {
        var workTag = document.createElement("span");
        workTag.className = "cal-tag cal-tag-work";
        workTag.textContent = "班";
        cell.appendChild(workTag);
      }

      if (dayEvents.length) {
        var dot = document.createElement("span");
        dot.className = "cal-dot";
        dot.setAttribute("aria-hidden", "true");
        cell.appendChild(dot);
      }

      grid.appendChild(cell);
    }
  }

  function shiftMonth(delta) {
    var m = view.month + delta;
    var y = view.year;
    if (m < 0) { m = 11; y -= 1; }
    if (m > 11) { m = 0; y += 1; }
    view = { year: y, month: m };
    render();
  }

  if (prevBtn) prevBtn.addEventListener("click", function () { shiftMonth(-1); });
  if (nextBtn) nextBtn.addEventListener("click", function () { shiftMonth(1); });

  render();
})();
