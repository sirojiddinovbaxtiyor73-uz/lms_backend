// Login: parol ko'rsatish/yashirish va xato xabarlarini ko'rsatish
let form = document.getElementById('loginForm')
if (form) {
  let pass = document.getElementById('pass')
  document.getElementById('eye').onclick = () => {
    pass.type = pass.type === 'password' ? 'text' : 'password'
  }
  form.onsubmit = e => {
    e.preventDefault()
    let ok = document.getElementById('phone').value.length > 4 && pass.value.length > 0
    document.getElementById('e1').classList.toggle('show', !ok)
    document.getElementById('e2').classList.toggle('show', !ok)
    if (ok) location.href = 'dashboard.html'
  }
}
// Dashboard: statistika kartochkalari
let stats = document.getElementById('stats')
if (stats) {
  let data = [[3, 'Jami Administratorlar'], [12, 'Jami Mentorlar'], [24, 'Jami Assistentlarr'], [400, "Jami O'quvchilar"], [12, 'Jami Kurslar']]
  stats.innerHTML = data.map(([n, t]) => `<div class="stat"><b>${n}</b><span>${t}</span></div>`).join('')
}
