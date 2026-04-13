(function () {
  "use strict";

  var TOTAL_PAGES = 1;
  var ZOOM_MIN = 0.75;
  var ZOOM_MAX = 1.5;
  var ZOOM_STEP = 0.1;

  function $(sel, root) {
    return (root || document).querySelector(sel);
  }

  function $$(sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  }

  function setNavState(current, total) {
    var indicator = $(".page-indicator");
    var btns = $$(".nav-btn");
    if (indicator) {
      indicator.textContent = "第" + current + "页/共" + total + "页";
    }
    if (btns.length >= 4) {
      var first = current <= 1;
      var last = current >= total;
      btns[0].disabled = first;
      btns[1].disabled = first;
      btns[2].disabled = last;
      btns[3].disabled = last;
    }
  }

  function applyViewTransform(pageWrap, scale, rotationDeg) {
    pageWrap.style.transform =
      "rotate(" + rotationDeg + "deg) scale(" + scale + ")";
  }

  function init() {
    var pageWrap = $(".page-wrap");
    if (!pageWrap) return;

    var scale = 1;
    var rotation = 0;

    setNavState(1, TOTAL_PAGES);

    var printBtn = $('.toolbar-icons-left .tb-icon[title="打印"]');
    if (printBtn) {
      printBtn.addEventListener("click", function () {
        window.print();
      });
    }

    var zoomOut = $('.toolbar-icons-right .tb-icon[title="缩小"]');
    var zoomIn = $('.toolbar-icons-right .tb-icon[title="放大"]');
    if (zoomOut) {
      zoomOut.addEventListener("click", function () {
        scale = Math.max(ZOOM_MIN, Math.round((scale - ZOOM_STEP) * 100) / 100);
        applyViewTransform(pageWrap, scale, rotation);
      });
    }
    if (zoomIn) {
      zoomIn.addEventListener("click", function () {
        scale = Math.min(ZOOM_MAX, Math.round((scale + ZOOM_STEP) * 100) / 100);
        applyViewTransform(pageWrap, scale, rotation);
      });
    }

    var rotateBtn = $('.toolbar-icons-right .tb-icon[title="顺时针"]');
    if (rotateBtn) {
      rotateBtn.addEventListener("click", function () {
        rotation = (rotation + 90) % 360;
        applyViewTransform(pageWrap, scale, rotation);
      });
    }

    var pdfBtn = $(".btn-pdf");
    if (pdfBtn) {
      pdfBtn.addEventListener("click", function (e) {
        e.preventDefault();
      });
    }

    var navBtns = $$(".nav-btn");
    var currentPage = 1;
    if (navBtns.length >= 4 && TOTAL_PAGES > 1) {
      navBtns[0].addEventListener("click", function () {
        currentPage = 1;
        setNavState(currentPage, TOTAL_PAGES);
      });
      navBtns[1].addEventListener("click", function () {
        currentPage = Math.max(1, currentPage - 1);
        setNavState(currentPage, TOTAL_PAGES);
      });
      navBtns[2].addEventListener("click", function () {
        currentPage = Math.min(TOTAL_PAGES, currentPage + 1);
        setNavState(currentPage, TOTAL_PAGES);
      });
      navBtns[3].addEventListener("click", function () {
        currentPage = TOTAL_PAGES;
        setNavState(currentPage, TOTAL_PAGES);
      });
    }

    applyViewTransform(pageWrap, scale, rotation);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
