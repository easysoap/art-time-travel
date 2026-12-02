// 그림 크게 보기
document.querySelectorAll('.zoom').forEach(function (button) {
  button.addEventListener('click', function () {
    var source = button.querySelector('img');
    var box = document.createElement('dialog');
    box.innerHTML = '<div class="scroll"><img></div><div class="tools">' +
      '<button class="btn" type="button" data-act="size" aria-pressed="false">🔍 더 크게</button>' +
      '<button class="btn" type="button" data-act="close">✖ 닫기</button></div>';
    var img = box.querySelector('img');
    img.src = source.src;
    img.alt = source.alt;
    box.addEventListener('click', function (e) {
      var act = e.target.getAttribute('data-act');
      if (act === 'size') e.target.setAttribute('aria-pressed', img.classList.toggle('bigger'));
      if (act === 'close' || e.target === box) box.close();
    });
    box.addEventListener('close', function () { box.remove(); });
    document.body.appendChild(box);
    box.showModal();
  });
});

// 추가 조사: 작품 고르기
var tabs = Array.prototype.slice.call(document.querySelectorAll('[data-show]'));
function show(work) {
  tabs.forEach(function (b) {
    var on = b.dataset.show === work;
    b.setAttribute('aria-pressed', on);
    document.getElementById(b.dataset.show).hidden = !on;
  });
}
tabs.forEach(function (b) {
  b.addEventListener('click', function () { show(b.dataset.show); });
});
if (tabs.length) show(location.hash === '#new' ? 'new' : 'old');

// 추가 조사: 내용 담기
var topics = Array.prototype.slice.call(document.querySelectorAll('.topic'));
var basket = document.getElementById('picked');

topics.forEach(function (topic) {
  var button = topic.querySelector('.pick');
  button.addEventListener('click', function () {
    var on = topic.classList.toggle('picked');
    button.setAttribute('aria-pressed', on);
    button.textContent = on ? '✔ 골랐어요 (다시 누르면 빼기)' : '이 내용 고르기';
    var names = topics.filter(function (t) { return t.classList.contains('picked'); })
      .map(function (t) {
        return (t.dataset.work === 'old' ? '장기놀이' : '놀이터') + ' - ' + t.querySelector('.name').textContent;
      });
    basket.textContent = names.length ? names.join(' / ') : '아직 고른 내용이 없어요.';
  });
});
