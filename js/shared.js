// ============================================================
// PILATES EVOLUTION — Shared Sidebar + Header + Auth
// ============================================================

export const FB = {
  apiKey:"AIzaSyAm68BSW00xOf6x8hNjWaP1dofUwt8ReS8",
  authDomain:"pilates-evolution-2.firebaseapp.com",
  projectId:"pilates-evolution-2",
  storageBucket:"pilates-evolution-2.firebasestorage.app",
  messagingSenderId:"735527993294",
  appId:"1:735527993294:web:cb67cba726a85be16e359f"
};

export const NAV_LINKS = [
  { href:'dashboard.html',   icon:'grid_view',      label:'Painel Inicial',   key:'dashboard'    },
  { href:'progresso.html',   icon:'trending_up',    label:'Meu Progresso',    key:'progresso'    },
  { href:'treinos.html',     icon:'fitness_center', label:'Treinos',          key:'treinos'      },
  { href:'avaliacao.html',   icon:'assignment',     label:'Avaliação Mensal', key:'avaliacao'    },
  { href:'agendamento.html', icon:'calendar_month', label:'Agendamento',      key:'agendamento'  },
  { href:'financeiro.html',  icon:'payments',       label:'Financeiro',       key:'financeiro'   },
  { href:'usuarios.html',    icon:'manage_accounts',label:'Usuários',         key:'usuarios'     },
  { href:'cadastro.html',    icon:'person_add',     label:'Novo Aluno',       key:'cadastro'     },
  { href:'instrutores.html', icon:'badge',          label:'Instrutores',      key:'instrutores'  },
  { href:'relatorios.html',  icon:'analytics',      label:'Relatórios',       key:'relatorios'   },
];

export function renderSidebar(activeKey) {
  return `
  <aside class="hidden md:flex fixed left-0 top-0 h-screen w-64 bg-white border-r border-gray-100 flex-col py-6 px-5 z-50 overflow-y-auto">
    <div class="flex items-center gap-3 mb-8">
      <img alt="Logo" class="w-10 h-10 rounded-xl object-cover shadow-sm" src="fotos/fotolog.png"
           onerror="this.src='https://ui-avatars.com/api/?name=PE&background=44664a&color=fff&size=40'"/>
      <div>
        <h1 class="text-[15px] font-bold text-primary leading-tight">Pilates Evolution</h1>
        <p class="text-[9px] text-gray-400 tracking-wider uppercase font-medium">Premium Studio</p>
      </div>
    </div>
    <nav class="flex-1 space-y-0.5">
      ${NAV_LINKS.map(l => {
        const active = l.key === activeKey;
        return `<a class="flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all text-[13px] ${active ? 'text-primary font-semibold bg-primary/10' : 'text-gray-500 hover:bg-gray-50 hover:text-primary'}" href="${l.href}">
          <span class="material-symbols-outlined text-[19px]" style="font-variation-settings:'FILL' ${active ? 1 : 0};">${l.icon}</span>
          <span>${l.label}</span>
        </a>`;
      }).join('')}
    </nav>
    <div class="mt-4 pt-4 border-t border-gray-100 space-y-2">
      <a href="cadastro.html" class="w-full bg-primary text-white py-2.5 rounded-xl font-medium hover:bg-primary/90 transition-all shadow-md shadow-primary/20 flex items-center justify-center gap-2 text-[13px]">
        <span class="material-symbols-outlined text-[16px]">add_circle</span> Novo Aluno
      </a>
      <button onclick="fazerLogout()" class="w-full flex items-center justify-center gap-2 text-[12px] text-gray-400 hover:text-red-500 hover:bg-red-50 py-2 rounded-xl transition-all">
        <span class="material-symbols-outlined text-[16px]">logout</span> Sair da conta
      </button>
    </div>
  </aside>`;
}

export function renderMobileNav(activeKey) {
  const mobileLinks = NAV_LINKS.slice(0,5);
  return `
  <nav class="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-100 flex justify-around items-center py-1.5">
    ${mobileLinks.map(l => {
      const active = l.key === activeKey;
      return `<a href="${l.href}" class="flex flex-col items-center gap-0.5 px-2 py-1 ${active ? 'text-primary' : 'text-gray-400'}">
        <span class="material-symbols-outlined text-[21px]" style="font-variation-settings:'FILL' ${active ? 1 : 0};">${l.icon}</span>
        <span class="text-[9px] font-semibold">${l.label.split(' ')[0]}</span>
      </a>`;
    }).join('')}
  </nav>`;
}

export function renderHeader(title = '') {
  return `
  <header class="sticky top-0 z-40 bg-[#F8F6F2]/90 backdrop-blur-md flex justify-between items-center w-full px-6 md:px-10 py-3.5 border-b border-gray-100">
    <div class="md:hidden text-[15px] text-primary font-bold">Pilates Evolution</div>
    <h2 class="hidden md:block text-[15px] font-semibold text-on-surface">${title}</h2>
    <div class="flex items-center gap-3">
      <span class="hidden md:block text-[12px] text-gray-400" id="userEmailLabel">—</span>
      <button onclick="fazerLogout()" class="hidden md:flex items-center gap-1.5 text-[12px] text-gray-400 hover:text-red-500 hover:bg-red-50 px-3 py-1.5 rounded-full transition-all">
        <span class="material-symbols-outlined text-[15px]">logout</span> Sair
      </button>
      <img alt="Perfil" class="w-8 h-8 rounded-full object-cover border-2 border-white shadow-sm" src="fotos/perfil.png"
           onerror="this.src='https://ui-avatars.com/api/?name=P&background=44664a&color=fff'"/>
    </div>
  </header>`;
}
