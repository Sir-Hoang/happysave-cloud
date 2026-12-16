const buttons=document.querySelectorAll('[data-slide]')
const image=document.querySelector('#screen')
for (const button of buttons) {
  button.addEventListener('click',()=>{
    for (const other of buttons) {
      other.setAttribute('aria-pressed',String(button===other))
      document.querySelector('#topic-'+other.dataset.slide).hidden=button!==other
    }
    image.alt=button.textContent+' trong sổ mẫu'
    image.src='./ios-shot-'+button.dataset.slide+'.png'
  })
}
