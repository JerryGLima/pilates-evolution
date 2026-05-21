# 🌿 Pilates Evolution — Sistema de Gestão Premium

Sistema completo para instrutoras de Pilates acompanharem a evolução mensal dos alunos com avaliações padronizadas, gráficos dinâmicos e relatórios PDF automáticos.

---

## 📁 Estrutura do Projeto

```
pilates-evolution/
├── index.html          ← Tela 1: Login
├── dashboard.html      ← Tela 2: Painel Principal
├── cadastro.html       ← Tela 3: Cadastro de Alunos
├── avaliacao.html      ← Tela 4: Avaliação Mensal ⭐
├── progresso.html      ← Tela 5: Perfil e Histórico do Aluno
├── relatorios.html     ← Tela 6: Geração de PDF
├── treinos.html        ← Tela 7: Gestão de Protocolos de Treino
├── mapa.html           ← Tela 8: Mapa Interativo do Estúdio
├── manifest.json       ← PWA Manifest
├── sw.js               ← Service Worker (offline)
├── css/
│   └── style.css       ← Estilos globais compartilhados
└── js/
    ├── firebase-config.js  ← Configuração do Firebase
    └── nav.js              ← Componente de navegação
```

---

## 🔥 Configuração do Firebase

### 1. Criar projeto no Firebase Console

1. Acesse [console.firebase.google.com](https://console.firebase.google.com)
2. Clique em **"Adicionar projeto"**
3. Nomeie: `pilates-evolution`
4. Ative o **Google Analytics** (opcional)

### 2. Ativar serviços necessários

#### Authentication
- Menu lateral → **Authentication** → **Primeiros passos**
- Ativar provedor: **E-mail/senha**

#### Firestore Database
- Menu lateral → **Firestore Database** → **Criar banco de dados**
- Selecione **Modo de produção**
- Escolha a região mais próxima (ex: `us-east1`)

#### Storage
- Menu lateral → **Storage** → **Primeiros passos**
- Aceite as regras padrão

### 3. Obter credenciais

- Menu lateral → ⚙️ **Configurações do projeto** → **Seus apps** → **Web (</> )**
- Registre o app e copie o `firebaseConfig`

### 4. Colar no projeto

Abra `js/firebase-config.js` e substitua:

```javascript
const firebaseConfig = {
  apiKey: "SUA_API_KEY_AQUI",
  authDomain: "SEU_PROJETO.firebaseapp.com",
  projectId: "SEU_PROJETO_ID",
  storageBucket: "SEU_PROJETO.appspot.com",
  messagingSenderId: "SEU_SENDER_ID",
  appId: "SEU_APP_ID"
};
```

---

## 🏗️ Estrutura do Firestore

```
Firestore/
│
├── users/
│   └── {uid}/
│       ├── nome: string
│       ├── email: string
│       └── role: "instrutora" | "admin"
│
├── students/
│   └── {studentId}/
│       ├── nome: string
│       ├── telefone: string
│       ├── email: string
│       ├── idade: number
│       ├── dataInicio: timestamp
│       ├── nivel: "iniciante" | "intermediario" | "avancado"
│       ├── frequencia: string
│       ├── objetivo: string
│       ├── observacoes: string
│       ├── metas: string
│       ├── condicoesSaude: string[]
│       ├── fotoURL: string (Firebase Storage)
│       ├── ativo: boolean
│       └── createdAt: timestamp
│
├── assessments/
│   └── {assessmentId}/
│       ├── alunoId: string (ref → students)
│       ├── mes: string (ex: "2025-05")
│       ├── postura: number (1–5)
│       ├── equilibrio: number (1–5)
│       ├── flexibilidade: number (1–5)
│       ├── forcaCore: number (1–5)
│       ├── mobilidade: number (1–5)
│       ├── controleCorporal: number (1–5)
│       ├── respiracao: number (1–5)
│       ├── indiceGeral: number (calculado)
│       ├── observacoes: string
│       ├── notas: { [categoria]: string }
│       └── createdAt: timestamp
│
├── attendance/
│   └── {attendanceId}/
│       ├── alunoId: string
│       ├── data: timestamp
│       ├── presente: boolean
│       └── observacao: string
│
└── protocols/
    └── {protocolId}/
        ├── nome: string
        ├── equip: string
        ├── nivel: string
        ├── tempo: number
        ├── foco: string
        ├── exercicios: string[]
        ├── desc: string
        └── createdAt: timestamp
```

---

## 🔐 Regras de Segurança do Firestore

Cole em **Firestore → Regras**:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    // Apenas usuários autenticados acessam tudo
    match /{document=**} {
      allow read, write: if request.auth != null;
    }

    // Regra mais restrita (recomendado para produção):
    // match /students/{doc} {
    //   allow read, write: if request.auth != null
    //     && request.auth.token.email_verified == true;
    // }
  }
}
```

---

## 🔐 Regras do Firebase Storage

Cole em **Storage → Regras**:

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /students/{allPaths=**} {
      allow read, write: if request.auth != null
        && request.resource.size < 5 * 1024 * 1024
        && request.resource.contentType.matches('image/.*');
    }
  }
}
```

---

## 🔗 Ativar Firebase nos arquivos HTML

Cada página `HTML` tem comentários `// TODO: Firebase` marcando onde integrar.

**Exemplo em `avaliacao.html`** — substituir o `setTimeout` simulado por:

```javascript
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getFirestore, addDoc, collection, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { firebaseConfig } from './js/firebase-config.js';

const app = initializeApp(firebaseConfig);
const db  = getFirestore(app);

// Salvar avaliação
await addDoc(collection(db, 'assessments'), {
  alunoId: alunoSelecionadoId,
  mes: '2025-05',
  postura: scores.postura,
  equilibrio: scores.equilibrio,
  flexibilidade: scores.flexibilidade,
  forcaCore: scores.forcaCore,
  mobilidade: scores.mobilidade,
  controleCorporal: scores.controleCorporal,
  respiracao: scores.respiracao,
  indiceGeral: parseFloat(avg.toFixed(2)),
  observacoes: document.getElementById('observacoes').value,
  createdAt: serverTimestamp(),
});
```

---

## 🌐 Hospedagem no GitHub Pages

### 1. Criar repositório

```bash
git init
git add .
git commit -m "🌿 Pilates Evolution - Sistema completo"
git remote add origin https://github.com/SEU_USUARIO/pilates-evolution.git
git push -u origin main
```

### 2. Ativar GitHub Pages

- Repositório → **Settings** → **Pages**
- Source: **Deploy from a branch**
- Branch: `main` / folder: `/ (root)`
- Salve. URL será: `https://SEU_USUARIO.github.io/pilates-evolution`

### 3. Adicionar domínio no Firebase

- Firebase Console → **Authentication** → **Settings** → **Authorized domains**
- Adicionar: `SEU_USUARIO.github.io`

---

## 🔑 Criar primeira instrutora

No **Firebase Console → Authentication → Users → Adicionar usuário**:
- E-mail: `instrutora@pilates.com`
- Senha: escolha uma segura

Ou via código (apenas uma vez):
```javascript
import { createUserWithEmailAndPassword } from "firebase/auth";
await createUserWithEmailAndPassword(auth, "email@studio.com", "senha123");
```

---

## 📱 PWA — Instalar como App

O sistema está pronto para ser instalado como app no celular:

1. Acesse a URL no **Chrome Mobile**
2. Toque no menu → **"Adicionar à tela inicial"**
3. O sistema funciona offline com os dados em cache

---

## 🧩 Tecnologias Utilizadas

| Tecnologia | Uso |
|---|---|
| **HTML5 + Tailwind CSS** | Interface e layout responsivo |
| **Poppins (Google Fonts)** | Tipografia premium |
| **Material Symbols** | Ícones |
| **Chart.js 4** | Gráficos (linha, barra, radar) |
| **Firebase Auth** | Autenticação segura |
| **Cloud Firestore** | Banco de dados em tempo real |
| **Firebase Storage** | Upload de fotos dos alunos |
| **html2canvas + jsPDF** | Geração de relatórios PDF |
| **Service Worker** | PWA e suporte offline |

---

## 🎨 Design System

**Paleta de cores:**
- Primary: `#44664a` (verde floresta)
- Secondary: `#6c5c44` (terra)
- Tertiary: `#79573a` (madeira)
- Background: `#F8F6F2` (creme)

**Fonte:** Poppins (400, 500, 600, 700)

**Border Radius padrão:** `20px` nos cards

---

## 📞 Suporte

Sistema desenvolvido para **Pilates Evolution Studio**.  
Para dúvidas sobre configuração do Firebase, consulte a [documentação oficial](https://firebase.google.com/docs).

---

*Pilates Evolution © 2025 — Sistema Premium de Gestão Wellness*
