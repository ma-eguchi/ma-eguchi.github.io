const find = selector => document.querySelector(selector)
const nav = find('nav')
const menu = find('.menu')
function toggleMenu(open) {
  nav.classList.toggle('open', open)
  menu.setAttribute('aria-expanded', open)
}
menu.onclick = () => toggleMenu(!nav.classList.contains('open'))
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) toggleMenu(false)
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    toggleMenu(false)
    menu.focus()
  }
})

function selection(selector, change) {
  const buttons = [...document.querySelectorAll(selector + ' button')]
  buttons.forEach((button, index) => {
    button.onclick = () => {
      buttons.forEach(b => b.setAttribute('aria-pressed', b === button))
      change(button, index)
    }
  })
}
selection('.choices', (button, index) => {
  const photo = button.querySelector('img')
  find('.scene').classList.toggle('alt', index !== 0)
  find('#cover').src = photo.src
  find('#cover').alt = photo.alt
  find('.count b').textContent = '0' + (index + 1)
  find('.count i').style.setProperty('--left', (index * 100 / 3) + '%')
})

const slider = find('.comparison input')
function compare() {
  find('.comparison').style.setProperty('--cut', slider.value + '%')
  find('.labels span').hidden = slider.value < 16
  find('#current').hidden = slider.value > 76
}
slider.oninput = compare
selection('.samples', button => {
  const path = 'images/' + button.dataset.image
  const name = button.textContent
  find('#raw').src = path + '-raw.webp'
  find('#look').src = path + '-look.webp'
  find('#look').alt = name + 'フィルターの写真'
  find('#current').textContent = name
  slider.value = 48
  compare()
})
selection('.modes', button => {
  find('#screen').src = 'images/' + button.dataset.mode + '.webp'
  find('#screen').alt = button.firstChild.textContent + 'の撮影画面'
})
