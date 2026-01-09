const sun = document.getElementById('sunMode')
const dark = document.getElementById('darkMode')
sun.addEventListener('click', () => {
  document.body.classList.add('darkMode')
  sun.style.display = 'none'
  dark.style.display = 'block'
});
dark.addEventListener('click', () => {
  document.body.classList.remove('darkMode')
  sun.style.display = 'block'
  dark.style.display = 'none'
});
const callNumber = document.getElementById('callNumber')
const callCenter = document.getElementById('callCenter')
const cancel = document.getElementById('cancel')
callCenter.addEventListener('click', () => {
  callNumber.style.display = 'block'
})
cancel.addEventListener('click', () => {
  callNumber.style.display = 'none'
})
const wrapper1 = document.getElementById('wrapper1')
const cancelH1 = document.getElementById('cancelH1')
const wrapper1Big = document.getElementById('wrapper1Big')
wrapper1.addEventListener('click', () => {
  wrapper1Big.style.display = 'block'
})
cancelH1.addEventListener('click', () => {
  wrapper1Big.style.display = 'none'
})
const wrapper5 = document.getElementById('wrapper5')
const cancelH5 = document.getElementById('cancelH5')
const wrapper5Big = document.getElementById('wrapper5Big')
wrapper5.addEventListener('click', () => {
  wrapper5Big.style.display = 'block'
})
cancelH5.addEventListener('click', () => {
  wrapper5Big.style.display = 'none'
})
const wrapper3 = document.getElementById('wrapper3')
const cancelH3 = document.getElementById('cancelH3')
const wrapper3Big = document.getElementById('wrapper3Big')
wrapper3.addEventListener('click', () => {
  wrapper3Big.style.display = 'block'
})
cancelH3.addEventListener('click', () => {
  wrapper3Big.style.display = 'none'
})
const wrapper4 = document.getElementById('wrapper4')
const cancelH4 = document.getElementById('cancelH4')
const wrapper4Big = document.getElementById('wrapper4Big')
wrapper4.addEventListener('click', () => {
  wrapper4Big.style.display = 'block'
})
cancelH4.addEventListener('click', () => {
  wrapper4Big.style.display = 'none'
})
const wrapper6 = document.getElementById('wrapper6')
const cancelH6 = document.getElementById('cancelH6')
const wrapper6Big = document.getElementById('wrapper6Big')
wrapper6.addEventListener('click', () => {
  wrapper6Big.style.display = 'block'
})
cancelH6.addEventListener('click', () => {
  wrapper6Big.style.display = 'none'
})
const wrapper2 = document.getElementById('wrapper2')
const cancelH2 = document.getElementById('cancelH2')
const wrapper2Big = document.getElementById('wrapper2Big')
wrapper2.addEventListener('click', () => {
  wrapper2Big.style.display = 'block'
})
cancelH2.addEventListener('click', () => {
  wrapper2Big.style.display = 'none'
})
const footProfileImg = document.getElementById('footProfileImg')
const footProfileBig = document.getElementById('footProfileBig')
const footProfileBigCancel = document.getElementById('footProfileBigCancel')
footProfileImg.addEventListener('click', () => {
  footProfileBig.style.display = 'block'
})
footProfileBigCancel.addEventListener('click', () => {
  footProfileBig.style.display = 'none'
})
const footProfileImg2 = document.getElementById('footProfileImg2')
const footProfileBig2 = document.getElementById('footProfileBig2')
const footProfileBigCancel2 = document.getElementById('footProfileBigCancel2')
footProfileImg2.addEventListener('click', () => {
  footProfileBig2.style.display = 'block'
})
footProfileBigCancel2.addEventListener('click', () => {
  footProfileBig2.style.display = 'none'
})
const footProfileText = document.getElementById('footProfileText')
const footProfileBigText = document.getElementById('footProfileBigText')
const footProfileBigTextCancel = document.getElementById('footProfileBigTextCancel')
footProfileText.addEventListener('click', () => {
  footProfileBigText.style.display = 'block'
})
footProfileBigTextCancel.addEventListener('click', () => {
  footProfileBigText.style.display = 'none'
})
const footProfileText2 = document.getElementById('footProfileText2')
const footProfileBigText2 = document.getElementById('footProfileBigText2')
const footProfileBigTextCancel2 = document.getElementById('footProfileBigTextCancel2')
footProfileText2.addEventListener('click', () => {
  footProfileBigText2.style.display = 'block'
})
footProfileBigTextCancel2.addEventListener('click', () => {
  footProfileBigText2.style.display = 'none'
})





