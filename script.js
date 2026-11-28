// Portfólio — interações: tema, menu mobile, link ativo e animações de entrada
document.documentElement.classList.add('js');

const raiz = document.documentElement;
const topo = document.getElementById('topo');
const nav = document.getElementById('nav');
const menuBtn = document.getElementById('menu-btn');
const temaBtn = document.getElementById('tema-btn');

// Tema claro/escuro
temaBtn.addEventListener('click', () => {
    const novo = raiz.dataset.tema === 'claro' ? 'escuro' : 'claro';
    raiz.dataset.tema = novo;
    localStorage.setItem('tema', novo);
    document.querySelector('meta[name="theme-color"]')
        .setAttribute('content', novo === 'claro' ? '#f8fafc' : '#0b1120');
});

// Menu mobile
function fecharMenu() {
    nav.classList.remove('aberto');
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.setAttribute('aria-label', 'Abrir menu');
}
menuBtn.addEventListener('click', () => {
    const aberto = nav.classList.toggle('aberto');
    menuBtn.setAttribute('aria-expanded', String(aberto));
    menuBtn.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
});
nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', fecharMenu));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') fecharMenu(); });

// Borda no cabeçalho ao rolar
const aoRolar = () => topo.classList.toggle('rolou', window.scrollY > 8);
aoRolar();
window.addEventListener('scroll', aoRolar, { passive: true });

// Link ativo conforme a seção visível
const links = [...nav.querySelectorAll('.nav__link')];
const secoes = links
    .map((l) => document.querySelector(l.getAttribute('href')))
    .filter(Boolean);

const obsSecao = new IntersectionObserver((entradas) => {
    entradas.forEach((ent) => {
        if (!ent.isIntersecting) return;
        links.forEach((l) =>
            l.classList.toggle('ativo', l.getAttribute('href') === '#' + ent.target.id));
    });
}, { rootMargin: '-45% 0px -50% 0px' });
secoes.forEach((s) => obsSecao.observe(s));

// Animação de entrada
const obsRevelar = new IntersectionObserver((entradas, obs) => {
    entradas.forEach((ent) => {
        if (ent.isIntersecting) {
            ent.target.classList.add('visivel');
            obs.unobserve(ent.target);
        }
    });
}, { threshold: 0.12 });
document.querySelectorAll('.revelar').forEach((el, i) => {
    el.style.transitionDelay = `${(i % 4) * 70}ms`;
    obsRevelar.observe(el);
});

// Ano atual no rodapé
document.getElementById('ano').textContent = new Date().getFullYear();
