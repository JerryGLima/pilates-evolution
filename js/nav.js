// ============================================================
// PILATES EVOLUTION — Shared Navigation Component
// ============================================================

export function renderNav(activePage) {
  const links = [
    { href: 'dashboard.html', icon: 'grid_view',     label: 'Painel Inicial',  key: 'dashboard' },
    { href: 'progresso.html', icon: 'trending_up',   label: 'Meu Progresso',   key: 'progresso' },
    { href: 'treinos.html',   icon: 'fitness_center', label: 'Treinos',        key: 'treinos' },
    { href: 'avaliacao.html', icon: 'assignment',    label: 'Avaliação',       key: 'avaliacao' },
    { href: 'cadastro.html',  icon: 'person_add',    label: 'Novo Aluno',      key: 'cadastro' },
    { href: 'mapa.html',      icon: 'map',           label: 'Mapa do Estúdio', key: 'mapa' },
    { href: 'relatorios.html',icon: 'analytics',     label: 'Relatórios',      key: 'relatorios' },
  ];

  const navItems = links.map(link => {
    const isActive = link.key === activePage;
    const activeClass = isActive
      ? 'text-primary font-semibold bg-primary/10 border-r-4 border-primary'
      : 'text-on-surface-variant hover:bg-surface-container-low hover:text-primary';
    const fill = isActive ? "'FILL' 1" : "'FILL' 0";
    return `
      <a class="flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeClass}" href="${link.href}">
        <span class="material-symbols-outlined text-[20px]" style="font-variation-settings: ${fill};">${link.icon}</span>
        <span class="text-[14px]">${link.label}</span>
      </a>`;
  }).join('');

  return `
    <aside class="hidden md:flex fixed left-0 top-0 h-screen w-64 bg-surface-container-lowest border-r border-outline-variant/20 flex-col py-8 px-6 z-50">
      <div class="flex items-center gap-3 mb-10">
        <img alt="Pilates Evolution" class="w-10 h-10 rounded-xl object-cover shadow-sm" src="fotos/fotolog.png"/>
        <div>
          <h1 class="text-[16px] font-bold text-primary leading-tight">Pilates Evolution</h1>
          <p class="text-[10px] font-medium text-on-surface/50 tracking-wider uppercase">Premium Studio</p>
        </div>
      </div>
      <nav class="flex-1 space-y-1">${navItems}</nav>
      <a href="cadastro.html" class="w-full bg-primary text-white py-3 rounded-xl font-medium hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2 mt-4">
        <span class="material-symbols-outlined text-[18px]">add_circle</span>
        Nova Sessão
      </a>
    </aside>

    <!-- Mobile Bottom Nav -->
    <nav class="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-surface-container-lowest border-t border-outline-variant/20 flex justify-around items-center py-2 px-2">
      ${links.slice(0,5).map(link => {
        const isActive = link.key === activePage;
        return `
        <a href="${link.href}" class="flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl transition-all ${isActive ? 'text-primary' : 'text-on-surface-variant'}">
          <span class="material-symbols-outlined text-[24px]" style="font-variation-settings: '${isActive ? 'FILL' : 'FILL'} ${isActive ? 1 : 0};">${link.icon}</span>
          <span class="text-[9px] font-semibold">${link.label.split(' ')[0]}</span>
        </a>`;
      }).join('')}
    </nav>`;
}

export function renderHeader(title = '') {
  return `
    <header class="sticky top-0 z-40 bg-[#F8F6F2]/90 backdrop-blur-md flex justify-between items-center w-full px-6 md:px-10 py-4 border-b border-outline-variant/10">
      <div class="md:hidden flex items-center gap-3">
        <img alt="Pilates" class="w-8 h-8 rounded-lg object-cover" src="fotos/fotolog.png"/>
        <span class="text-[16px] text-primary font-bold">Pilates Evolution</span>
      </div>
      <div class="hidden md:block">
        <h2 class="text-[18px] font-semibold text-on-surface">${title}</h2>
      </div>
      <div class="flex items-center gap-4">
        <button id="darkToggle" class="text-on-surface-variant hover:text-primary transition-colors" title="Alternar tema">
          <span class="material-symbols-outlined">dark_mode</span>
        </button>
        <button class="relative text-on-surface-variant hover:text-primary transition-colors">
          <span class="material-symbols-outlined">notifications</span>
        </button>
        <div class="w-9 h-9 rounded-full overflow-hidden border-2 border-white shadow-sm cursor-pointer">
          <img alt="Perfil" class="w-full h-full object-cover" src="fotos/perfil.png"/>
        </div>
      </div>
    </header>`;
}

// Dark mode toggle
export function initDarkMode() {
  const toggle = document.getElementById('darkToggle');
  if (!toggle) return;
  const html = document.documentElement;
  const saved = localStorage.getItem('theme');
  if (saved === 'dark') html.classList.add('dark');

  toggle.addEventListener('click', () => {
    html.classList.toggle('dark');
    localStorage.setItem('theme', html.classList.contains('dark') ? 'dark' : 'light');
    const icon = toggle.querySelector('span');
    icon.textContent = html.classList.contains('dark') ? 'light_mode' : 'dark_mode';
  });
}
