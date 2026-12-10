/* 대창 전용 체험 빌드(dist-daechang) 전용 — 페이지마다 <head> 맨 앞에서 실행된다.
   A(White Top · Green Top) · AS-IS / TO-BE · Mobile App / Web 은 그대로, B · C(내부 검토용 · lab=1 로 다시 보기) · 1차 변형(A2 · A3) · 연구 설정은 화면에서 숨긴다.
   ※ 숨김은 화면 정리일 뿐 접근 제한이 아니다. 고객사 자료 보호는 빌드 분리(dist-daechang 비공개)로 한다. */
(function () {
  var q = new URLSearchParams(location.search), ch = false, lab = q.get('lab') === '1';   // lab=1 : B · C 내부 검토용 다시 보기
  try { if (lab) sessionStorage.setItem('dc-lab', '1'); lab = lab || sessionStorage.getItem('dc-lab') === '1'; } catch (e) {}
  ['k', 'v', 'd'].forEach(function (k) { if (new RegExp(lab ? '^(a2|a3)$' : '^(a2|a3|b|c)$').test(q.get(k) || '')) { q.set(k, 'a'); ch = true; } });
  if (q.get('present') === '0') { q.delete('present'); ch = true; }
  if (ch) { location.replace(location.pathname + '?' + q.toString()); return; }
  try { sessionStorage.setItem('dc-present', '1'); } catch (e) {}   // 직접 열어도 체험(프레젠테이션) 화면
  var css = (lab ? '' : '[data-set$=":b"],[data-set$=":c"],[data-proxy$=":b"],[data-proxy$=":c"],') + '[data-set="v:a2"],[data-set="v:a3"],#rs,[data-pr="off"],#tPresent,:has(> .m-themes),.ml-foot,#g-xcss,#g-map,#g-lim,a[href="#g-xcss"]'
    + '{display:none!important}';
  document.write('<style id="dc-css">' + css + '</style>');
  addEventListener('keydown', function (e) {   // 연구용 숫자 단축키 끔 (A2 · A3 등)
    if (/^[0-9]$/.test(e.key) && !(e.target.closest && e.target.closest('input,textarea,select,[contenteditable]'))) e.stopImmediatePropagation();
  }, true);
})();
