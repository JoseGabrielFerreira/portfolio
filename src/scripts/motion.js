import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const $ = (s) => document.querySelector(s)
const $$ = (s) => gsap.utils.toArray(s)

// ---- menu do celular (transição menu-dropdown) ----
const btn = $('#menu-btn'), menu = $('#menu')
const closeMs = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--dropdown-close-dur')) || 150
const abre = () => { menu.classList.remove('is-closing'); menu.classList.add('is-open'); menu.style.pointerEvents = ''; btn.setAttribute('aria-expanded', 'true') }
const fecha = () => {
  if (!menu.classList.contains('is-open')) return
  menu.classList.remove('is-open'); menu.classList.add('is-closing'); btn.setAttribute('aria-expanded', 'false')
  setTimeout(() => menu.classList.remove('is-closing'), closeMs)
}
btn.addEventListener('click', (e) => { e.stopPropagation(); if (menu.classList.contains('is-open')) fecha(); else abre() })
menu.addEventListener('click', fecha)
document.addEventListener('click', fecha)
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { fecha(); btn.focus() } })
matchMedia('(min-width: 768px)').addEventListener('change', fecha)

// ---- tema claro/escuro (escolha salva no navegador; o escuro é o padrão) ----
const temaBtn = $('#theme-btn')
const aplicaTema = (t) => {
  document.documentElement.dataset.theme = t
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', t === 'light' ? '#F2F2F0' : '#0B0C0E')
  temaBtn.setAttribute('aria-label', t === 'light' ? 'Ativar tema escuro' : 'Ativar tema claro')
}
aplicaTema(document.documentElement.dataset.theme === 'light' ? 'light' : 'dark')
temaBtn.addEventListener('click', () => {
  const novo = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light'
  aplicaTema(novo)
  try { localStorage.setItem('tema', novo) } catch {}
})

// ---- copiar e-mail (transição text-states-swap) ----
const copiar = $('#copiar'), txt = $('#copiar-txt')
const dur = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--text-swap-dur')) || 150
const troca = (novo) => {
  txt.classList.add('is-exit')
  setTimeout(() => {
    txt.textContent = novo
    txt.classList.remove('is-exit'); txt.classList.add('is-enter-start')
    void txt.offsetHeight
    txt.classList.remove('is-enter-start')
  }, dur)
}
let volta
copiar?.addEventListener('click', async () => {
  let ok = true
  try { await navigator.clipboard.writeText(copiar.dataset.email) } catch { ok = false }
  troca(ok ? 'E-mail copiado' : 'Copie abaixo ↓')
  clearTimeout(volta)
  volta = setTimeout(() => troca('Copiar e-mail'), 2000)
})

// ---- baralho do hero ----
// PC (≥1024, sem movimento reduzido): o trilho é alto, o palco fica preso e a rolagem gira as cartas (ScrollTrigger).
// Celular ou movimento reduzido: só arrasta, usa as setas ou a lista. A posição "pos" (0 a 6, fracionária) manda em tudo.
const deck = $('[data-deck]')
if (deck) {
  const cards = [...deck.querySelectorAll('.deck-card')], n = cards.length
  const itens = $$('[data-lista] button')
  const label = $('#deck-label'), trilho = $('[data-trilho]')
  const big = matchMedia('(min-width: 1024px)'), calmo = matchMedia('(prefers-reduced-motion: reduce)')
  const nomes = itens.map((b) => b.querySelector('b').textContent)
  const estado = { pos: 0 }
  let ativo = -1
  const OP = [1, 0.8, 0.55, 0.35, 0]
  const at = (arr, d) => { const i = Math.min(Math.floor(d), arr.length - 2), f = d - i; return arr[i] + (arr[i + 1] - arr[i]) * f }
  const render = () => {
    cards.forEach((c, k) => {
      const d = k - estado.pos
      if (d <= -1 || d >= 4) { c.style.visibility = 'hidden'; c.style.opacity = 0; return }
      c.style.visibility = 'visible'
      c.style.zIndex = 20 - Math.round(d * 2 + 4)
      if (d < 0) { // a da frente gira para fora
        const u = -d
        c.style.opacity = 1 - u
        c.style.transform = 'translate3d(' + -22 * u + '%,0,0) rotateY(' + -70 * u + 'deg)'
      } else {
        c.style.opacity = at(OP, d)
        c.style.transform = 'translate3d(' + 4.4 * d + '%,' + -5.4 * d + '%,0) scale(' + (1 - 0.04 * d) + ') rotate(' + 2 * d + 'deg)'
      }
    })
    const i = Math.max(0, Math.min(n - 1, Math.round(estado.pos)))
    if (i !== ativo) {
      ativo = i
      label.innerHTML = '<b>' + nomes[i] + '</b> · ' + (i + 1) + ' de ' + n
      itens.forEach((b, k) => b.setAttribute('aria-current', k === i ? 'true' : 'false'))
      document.querySelector('.k-card')?.style.setProperty('--k-cor', itens[i].dataset.cor)
      document.documentElement.style.setProperty('--tint', itens[i].dataset.cor)
    }
  }
  render()
  const sticky = () => big.matches && !calmo.matches
  const vaiPara = (i) => {
    i = Math.max(0, Math.min(n - 1, i))
    if (sticky()) {
      const r = trilho.offsetHeight - innerHeight
      scrollTo({ top: trilho.offsetTop + ((i + 0.5) / n) * r, behavior: 'smooth' })
    } else if (calmo.matches) { estado.pos = i; render() }
    else gsap.to(estado, { pos: i, duration: 0.7, ease: 'power3.inOut', onUpdate: render, overwrite: true })
  }
  const atual = () => Math.round(estado.pos)
  $('#deck-next').addEventListener('click', () => vaiPara(atual() + 1))
  $('#deck-prev').addEventListener('click', () => vaiPara(atual() - 1))
  itens.forEach((b) => b.addEventListener('click', () => vaiPara(+b.dataset.i)))
  deck.tabIndex = 0
  deck.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') vaiPara(atual() + 1)
    if (e.key === 'ArrowLeft') vaiPara(atual() - 1)
  })

  // arrastar: a carta da frente acompanha o dedo; solto com mais de 60 px troca; um toque leva ao card do projeto
  let d = null
  deck.addEventListener('pointerdown', (e) => {
    const card = e.target.closest('.deck-card')
    if (card && !d) { d = { card, x: e.clientX, dx: 0, moved: false }; deck.setPointerCapture(e.pointerId) }
  })
  deck.addEventListener('pointermove', (e) => {
    if (!d) return
    d.dx = e.clientX - d.x
    if (Math.abs(d.dx) > 6) { d.moved = true; deck.classList.add('dragging') }
    if (d.moved) cards[atual()].style.transform = 'translate3d(' + d.dx + 'px,0,0) rotateZ(' + d.dx * 0.03 + 'deg)'
  })
  const solta = (e) => {
    if (!d) return
    const { card, dx, moved } = d
    d = null
    deck.classList.toggle('dragging', false)
    const k = cards.indexOf(card)
    if (moved && Math.abs(dx) > 60) vaiPara(atual() + (dx < 0 ? 1 : -1))
    else if (moved || e.type === 'pointercancel') render()
    else if (k === atual()) document.getElementById('p-' + card.dataset.id)?.scrollIntoView({ behavior: calmo.matches ? 'auto' : 'smooth', block: 'start' })
    else vaiPara(k)
  }
  deck.addEventListener('pointerup', solta)
  deck.addEventListener('pointercancel', solta)

  big.addEventListener('change', render)
  gsap.matchMedia().add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
    const q = gsap.quickTo(estado, 'pos', { duration: 0.35, ease: 'power2.out', onUpdate: render })
    const st = ScrollTrigger.create({ trigger: trilho, start: 'top top', end: 'bottom bottom', onUpdate: (s) => q(Math.max(0, Math.min(n - 1, s.progress * n - 0.5))) })
    return () => { st.kill(); estado.pos = Math.round(estado.pos); render() }
  })
}

// ---- projetos: cena com abas; troca sozinha quando o vídeo termina ----
const pj = $('[data-pj]')
if (pj) {
  const tabs = $$('[data-pj-i]'), medias = $$('[data-pj-m]'), infos = $$('[data-pj-info]'), url = $('[data-pj-url]')
  const calmoPj = matchMedia('(prefers-reduced-motion: reduce)').matches
  let atual = 0, parado = 0
  const mostra = (i) => {
    atual = i
    tabs.forEach((t, k) => t.setAttribute('aria-selected', k === i ? 'true' : 'false'))
    medias.forEach((el, k) => { el.classList.toggle('on', k === i); const v = el.querySelector('video'); if (v) { if (k === i && !calmoPj) { v.currentTime = 0; v.play().catch(() => {}) } else v.pause() } })
    infos.forEach((el, k) => el.classList.toggle('on', k === i))
    if (url) { url.style.opacity = 0; setTimeout(() => { url.textContent = tabs[i].dataset.host; url.style.opacity = 1 }, 160) }
  }
  tabs.forEach((t, i) => t.addEventListener('click', () => { parado = Date.now() + 25000; mostra(i) }))
  pj.addEventListener('pointerenter', () => { parado = Infinity })
  pj.addEventListener('pointerleave', () => { parado = Date.now() + 4000 })
  let visivel = false
  new IntersectionObserver((e) => { visivel = e[0].isIntersecting; const v = medias[atual].querySelector('video'); if (v && !calmoPj) visivel ? v.play().catch(() => {}) : v.pause() }, { threshold: 0.35 }).observe(pj)
  // com o mouse em cima (ou logo após um clique) o vídeo recomeça em vez de trocar
  medias.forEach((el) => el.querySelector('video')?.addEventListener('ended', (e) => {
    if (Date.now() > parado) mostra((atual + 1) % tabs.length)
    else e.target.play().catch(() => {})
  }))
}

// ---- stack: abas por grupo ----
const stAbas = $$('[data-st-i]'), stPs = $$('[data-st-p]'), stNota = $('[data-st-nota]')
stAbas.forEach((b, i) => b.addEventListener('click', () => {
  stAbas.forEach((x, k) => x.setAttribute('aria-selected', k === i ? 'true' : 'false'))
  stPs.forEach((p, k) => p.classList.toggle('on', k === i))
  if (stNota) stNota.textContent = stPs[i].dataset.nota
}))

document.fonts?.ready.then(() => ScrollTrigger.refresh())

// ---- motion ----
gsap.matchMedia().add(
  { motion: '(prefers-reduced-motion: no-preference)', wide: '(min-width: 768px)', big: '(min-width: 1024px)' },
  ({ conditions: { motion, wide, big } }) => {
    if (!motion) return

    // títulos sobem da máscara
    $$('[data-reveal]').forEach((h) =>
      gsap.from(h.querySelectorAll('.line > span'), { yPercent: 105, duration: 0.7, ease: 'power3.out', stagger: 0.08, scrollTrigger: { trigger: h, start: 'top 95%', once: true } }),
    )
    // textos: fade + subida de 16px
    $$('[data-up]').forEach((el) => gsap.from(el, { y: 16, opacity: 0, duration: 0.7, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 92%', once: true } }))

    // trajetória: a linha se desenha e cada passo acende quando chega
    const tj = $('[data-tj]')
    if (tj) {
      tj.classList.add('tj-anim')
      const vertical = !big
      ScrollTrigger.create({ trigger: tj, start: 'top 80%', end: 'bottom 55%', scrub: true, onUpdate: (st) => tj.style.setProperty('--p', st.progress) })
      tj.style.setProperty('--p', 0)
      $$('[data-tj-i]').forEach((li) => ScrollTrigger.create({ trigger: li, start: vertical ? 'top 75%' : 'top 85%', onEnter: () => li.classList.add('on') }))
    }

    // "os painéis se assentam": cada card entra levemente inclinado e assenta a 0°; no celular, só fade + subida
    $$('[data-card]').forEach((el) =>
      gsap.from(el, wide
        ? { rotation: -2, y: 40, opacity: 0, duration: 0.9, ease: 'power3.out', transformOrigin: '50% 100%', clearProps: 'transform', scrollTrigger: { trigger: el, start: 'top 90%', once: true } }
        : { y: 16, opacity: 0, duration: 0.7, ease: 'power2.out', clearProps: 'transform', scrollTrigger: { trigger: el, start: 'top 92%', once: true } }),
    )
  },
)
