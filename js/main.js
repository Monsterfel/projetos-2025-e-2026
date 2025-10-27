
/* main.js - small helpers: input masks for CPF, phone, CEP and simple nav highlight */
document.addEventListener('DOMContentLoaded', ()=>{
  // Simple nav active link highlight
  document.querySelectorAll('nav a').forEach(a=>{
    if(a.href === location.href || location.pathname.endsWith(a.getAttribute('data-href'))){
      a.classList.add('active')
    }
  })

  // Masks
  function setMask(el, maskFn){
    el.addEventListener('input', ()=>{
      const start = el.selectionStart
      el.value = maskFn(el.value)
      el.setSelectionRange(start, start)
    })
  }

  const cpf = document.querySelector('input[name="cpf"]')
  const phone = document.querySelector('input[name="telefone"]')
  const cep = document.querySelector('input[name="cep"]')

  const onlyDigits = v => v.replace(/\D/g,'')

  if(cpf) setMask(cpf, v => {
    v = onlyDigits(v).slice(0,11)
    if(v.length<=3) return v
    if(v.length<=6) return v.replace(/(\d{3})(\d+)/,'$1.$2')
    if(v.length<=9) return v.replace(/(\d{3})(\d{3})(\d+)/,'$1.$2.$3')
    return v.replace(/(\d{3})(\d{3})(\d{3})(\d{1,2})/,'$1.$2.$3-$4')
  })

  if(phone) setMask(phone, v => {
    v = onlyDigits(v).slice(0,11)
    if(v.length<=2) return v
    if(v.length<=6) return v.replace(/(\d{2})(\d+)/,'($1) $2')
    if(v.length<=10) return v.replace(/(\d{2})(\d{4})(\d+)/,'($1) $2-$3')
    return v.replace(/(\d{2})(\d{5})(\d{4})/,'($1) $2-$3')
  })

  if(cep) setMask(cep, v => {
    v = onlyDigits(v).slice(0,8)
    if(v.length<=5) return v
    return v.replace(/(\d{5})(\d+)/,'$1-$2')
  })

  // Simple donation progress visual: attribute data-progress on .progress
  document.querySelectorAll('.progress[data-progress]').forEach(p=>{
    const val = Number(p.getAttribute('data-progress')) || 0
    const bar = p.querySelector('i')
    if(bar) bar.style.width = Math.min(100, Math.max(0,val)) + '%'
  })
})
