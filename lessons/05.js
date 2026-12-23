// 5회차 전용 홈페이지. 예전 북마크도 같은 교재와 발표 화면으로 연결한다.
(() => {
  const q = new URLSearchParams(location.search);
  if (Number(q.get('day')) !== 5) return;
  const target = new URL('5/index.html?v=brief-1', location.href);
  target.hash = location.hash;
  location.replace(target.href);
})();
