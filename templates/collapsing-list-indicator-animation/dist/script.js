var navPrimary = document.querySelector('.nav--primary');
var navItems = document.querySelectorAll('.nav-item--primary');

navItems.forEach(item => {
  var secondary = item.querySelector('.nav--secondary');
  if (secondary) {
    secondary.style.height = secondary.offsetHeight + 'px';
  }
  item.classList.add('is-collapsed');

  item.onclick = function () {
    item.classList.toggle('is-collapsed');
    item.classList.toggle('is-active');
  };
});