const basicButtons = document.querySelectorAll('body nav ul:first-of-type a');

basicButtons.forEach(function(basicBtnFunc) {
  // Click events
  basicBtnFunc.addEventListener('click', function() {
    if (basicBtnFunc.getAttribute('href') === '#frontend') {
      basicBtnFunc.classList.toggle('scaled');
    }
    if (basicBtnFunc.getAttribute('href') === '#design') {
      basicBtnFunc.classList.toggle('jump');
    }
    if (basicBtnFunc.getAttribute('href') === '#and') {
      basicBtnFunc.classList.toggle('translated');
    }
    if (basicBtnFunc.getAttribute('href') === '#sprint-5') {
      basicBtnFunc.classList.toggle('colored');
    }
  });
  // Double click events
  basicBtnFunc.addEventListener('dblclick', function() {
    if (basicBtnFunc.getAttribute('href') === '#development') {
      basicBtnFunc.classList.toggle('shake');
    }
  });
  // Mouse over events
  basicBtnFunc.addEventListener('mouseover', function() {
    if (basicBtnFunc.getAttribute('href') === '#fix') {
      basicBtnFunc.textContent = 'TEST';
    }
  });
  // Mouse in events
  basicBtnFunc.addEventListener('mousein', function() {
    if (basicBtnFunc.getAttribute('href') === '#the') {
      basicBtnFunc.classList.toggle('rotating')
    }
  })
  // Mouse out events
  basicBtnFunc.addEventListener('mouseout', function() {
    if (basicBtnFunc.getAttribute('href') === '#the') {
      basicBtnFunc.classList.toggle('rotating');
    }
  });
});