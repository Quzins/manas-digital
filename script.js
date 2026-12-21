// Фильтр проектов
(function () {
  var chips = document.querySelectorAll('.chip');
  var cards = document.querySelectorAll('#grid .card');
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var f = chip.getAttribute('data-f');
      chips.forEach(function (c) { c.classList.toggle('active', c === chip); });
      cards.forEach(function (card) {
        card.hidden = !(f === 'all' || card.getAttribute('data-c') === f);
      });
    });
  });
})();

// Переключатель «Возможности / Риски»
(function () {
  var tabs = document.querySelectorAll('.tab');
  var panels = document.querySelectorAll('.panel');
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var id = tab.getAttribute('data-t');
      tabs.forEach(function (t) { t.classList.toggle('active', t === tab); });
      panels.forEach(function (p) { p.classList.toggle('show', p.id === id); });
    });
  });
})();
