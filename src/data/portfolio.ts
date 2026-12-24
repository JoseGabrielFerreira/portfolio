import { siTypescript, siJavascript, siReact, siNextdotjs, siAstro, siTailwindcss, siGreensock, siOpenjdk, siSpringboot, siNodedotjs, siPostgresql, siMysql, siDrizzle, siAndroidstudio, siGit, siGithub, siDocker, siVercel, siIntellijidea, siClaude, siVitest } from 'simple-icons'

export const email = 'josegabrielcontatojob@gmail.com'
export const mailto = `mailto:${email}`
export const linkedin = 'https://linkedin.com/in/josegabrielcruz'
export const github = 'https://github.com/JoseGabrielFerreira'
export const curriculo = '/curriculo-jose-gabriel.pdf'

export type Projeto = {
  id: string
  nome: string
  /** sobretítulo do card */
  tag: string
  /** frase do item da lista "Como o baralho anda" */
  gancho: string
  texto: string
  /** o que o José fez no projeto */
  parte: string
  stack: string
  /** link "Ver no ar" */
  url?: string
  /** página própria em /projetos/<slug> */
  pagina?: string
  /** selo no lugar do link (projeto fora do ar) */
  status?: string
  /** cor do fundo da página e do cartão do retrato quando o projeto está na frente */
  cor: string
  /** imagem da carta e do card (public/fotos/<img>.webp) */
  img: string
  /** como a cena mostra o projeto: gravação da tela */
  tipo: 'rolar' | 'video'
  /** endereço mostrado na barra do navegador da cena */
  host: string
  alt: string
}

export const personos = {
  id: 'personos',
  nome: 'Personos',
  tag: 'Produto da 2G',
  tone: '#8DB8FF',
  texto: 'App de produtividade que nasceu de uma ideia minha e virou produto da 2G. Junta tarefas, estudos, finanças, notas, agenda, GitHub e chat da equipe numa tela só. Importa as atividades do Google Classroom e traz as issues do GitHub para junto das tarefas.',
  alt: 'Tela Hoje do Personos, com tarefas, entregas e contas a vencer',
}

// ordem do baralho e da lista de projetos
export const projetos: Projeto[] = [
  {
    id: 'branf', cor: '#1f9d6b', tipo: 'video', host: 'branf-lp.pages.dev', url: 'https://branf-lp.pages.dev', nome: 'Branf', tag: 'Destaque · produto da 2G', gancho: 'A nota se imprime', img: 'branf', status: 'Em homologação',
    texto: 'Landing da API de nota fiscal. Uma NFC-e em 3D se imprime enquanto a pessoa rola e conta a emissão em oito passos.',
    parte: 'Direção, desenho no canvas e código. A nota é WebGL puro, sem biblioteca.',
    stack: 'Astro · GSAP · WebGL · Tailwind', alt: 'Landing da Branf com a nota fiscal em 3D',
  },
  {
    id: 'frogspay', cor: '#ff8a3d', tipo: 'rolar', host: 'frogspay.com.br', nome: 'FrogsPay', tag: 'Produto da 2G', gancho: 'Pix e cartão', img: 'frogspay-desktop', url: 'https://frogspay.com.br',
    texto: 'Gateway de Pix e cartão.', parte: 'Fiz a landing e o simulador que mostra quanto o lojista recebe.',
    stack: 'Astro · Tailwind · GSAP', alt: 'Landing da FrogsPay com o simulador de taxa',
  },
  {
    id: 'fogsale', cor: '#6b46e5', tipo: 'rolar', host: 'fogsale.com.br', nome: 'FogSale', tag: 'Produto da 2G', gancho: 'Venda em 4 canais', img: 'fogsale-desktop', url: 'https://fogsale.com.br',
    texto: 'Sistema para lojas.', parte: 'Fiz a identidade visual, a landing e os primeiros posts.',
    stack: 'Astro · Tailwind · GSAP', alt: 'Landing da FogSale com a tela de pedidos',
  },
  {
    id: 'personos', cor: '#5b7099', tipo: 'rolar', host: 'personos.2gsistemas.com.br', url: 'https://personos.2gsistemas.com.br', nome: 'Personos', tag: 'Produto da 2G', gancho: 'O dia numa tela', img: 'personos-desktop', pagina: '/projetos/personos',
    texto: 'App de produtividade que nasceu de uma ideia minha. Tarefas, faculdade, contas e GitHub numa tela.',
    parte: 'Ideia do produto e desenvolvimento do app e da landing.',
    stack: 'Next.js · PostgreSQL · Drizzle', alt: personos.alt,
  },
  {
    id: 'tabby', cor: '#1f5bff', tipo: 'rolar', host: 'tabby.com.br', nome: 'Tabby', tag: 'Produto da 2G', gancho: 'Quem me deve', img: 'tabby-desktop', url: 'https://tabby.com.br',
    texto: 'Controle de recebíveis para quem empresta dinheiro.', parte: 'Fiz o visual do app e a landing.',
    stack: 'Next.js · Astro', alt: 'Landing do Tabby com o painel de recebíveis',
  },
  {
    id: '2g', cor: '#2a8de0', tipo: 'rolar', host: '2gsistemas.com.br', nome: 'Site da 2G', tag: 'Site do estúdio', gancho: 'Trabalhos girando', img: '2g-desktop', url: 'https://2gsistemas.com.br',
    texto: 'O site do estúdio, com os trabalhos girando num cilindro.', parte: 'Fiz a página inteira.',
    stack: 'Astro · GSAP · Lenis', alt: 'Site da 2G Sistemas',
  },
]

type Icone = { path: string; hex: string }
type Item = [string, Icone?]
export type GrupoStack = { rotulo: string; nota: string; destaque?: boolean; itens: Item[] }

export const stack: GrupoStack[] = [
  {
    rotulo: 'No dia a dia',
    nota: 'O que uso nos projetos da 2G e nos meus.',
    destaque: true,
    itens: [['Astro', siAstro], ['TypeScript', siTypescript], ['Tailwind CSS', siTailwindcss], ['GSAP', siGreensock], ['Next.js', siNextdotjs], ['React', siReact]],
  },
  {
    rotulo: 'Back-end e dados',
    nota: 'Java, Spring Boot e MySQL vêm da faculdade. PostgreSQL e Drizzle uso no Personos.',
    itens: [['Java', siOpenjdk], ['Spring Boot', siSpringboot], ['MySQL', siMysql], ['PostgreSQL', siPostgresql], ['Drizzle', siDrizzle], ['APIs REST'], ['Android Studio', siAndroidstudio]],
  },
  {
    rotulo: 'Estudando agora',
    nota: 'Alura, Formação Full Stack JavaScript (em andamento).',
    itens: [['JavaScript', siJavascript], ['Node.js', siNodedotjs]],
  },
  {
    rotulo: 'Ferramentas',
    nota: 'Uso IA como ferramenta de desenvolvimento, no dia a dia.',
    itens: [['Claude Code', siClaude], ['Git', siGit], ['GitHub', siGithub], ['Docker', siDocker], ['Vercel', siVercel], ['Vitest', siVitest], ['VS Code'], ['IntelliJ IDEA', siIntellijidea]],
  },
]

export type Passo = { cargo: string; lugar: string; periodo: string; texto: string; pontos: string[] }
export const trajetoria: Passo[] = [
  {
    cargo: 'Logística e operações', lugar: 'antes do código', periodo: 'Shopee e ponto de coleta',
    texto: 'Foi aqui que aprendi como um pedido anda de verdade.',
    pontos: ['Pedidos de e-commerce, estoque, expedição e cadastro de produtos.', 'Recebimento, conferência e fluxo até a distribuição.'],
  },
  {
    cargo: 'Cursos', lugar: 'além da faculdade', periodo: 'Alura em andamento',
    texto: 'O que estudo por fora:',
    pontos: ['Alura: Formação Full Stack JavaScript.', 'Python 3, Curso em Vídeo.', 'Escola Via Brasil: desenvolvimento de sistemas e banco de dados, com foco em modelagem.'],
  },
  {
    cargo: 'Ciência da Computação', lugar: 'UniFAJ', periodo: '5º semestre em 2027 · noturno · até 2028',
    texto: 'Projetos da faculdade:',
    pontos: ['Tragoff: app Android com API REST em Spring Boot e MySQL.', 'Cidade Inteligente: Arduino, sensores e IoT, apresentado no Tech Day.', 'RaSTrO: requisitos, UML e banco de dados.'],
  },
  {
    cargo: 'Desenvolvedor', lugar: '2G Sistemas', periodo: 'out 2026 – atual',
    texto: 'Seis projetos em dois meses, num time com mais dois devs.',
    pontos: ['Branf, site da 2G, FogSale e FrogsPay: landing e código, do layout ao deploy.', 'Visual do app e landing do Tabby.', 'Personos: ideia minha, hoje produto da 2G.', 'Astro, TypeScript, Tailwind, GSAP, Git e GitHub no dia a dia.'],
  },
]
export const extrasTrajetoria = ['Inglês intermediário (B1)', 'CNH AB', 'Pedreira-SP']

/** Página do Personos: tudo abaixo vem do README do repositório (módulos e integrações realmente implementados). */
export const personosPagina = {
  problema: 'Quem estuda e trabalha ao mesmo tempo espalha a rotina por vários lugares: tarefas num app, atividades no Google Classroom, issues no GitHub, contas numa planilha, conversa em outro canto. O Personos junta isso numa tela só.',
  modulos: [
    ['Hoje', 'Painéis que você personaliza: tarefas, entregas, contas a vencer, agenda e GitHub, com indicadores e a manchete do dia.'],
    ['Tarefas', 'Quadros com colunas que você controla. Mostra junto as issues do GitHub atribuídas a você e abre os projetos do GitHub como quadros.'],
    ['Estudos', 'Importa do Google Classroom as disciplinas, atividades e materiais, e permite entregar a atividade pelo app.'],
    ['Financeiro e Notas', 'Contas do mês e notas com pastas, favoritas e notas privadas protegidas por senha própria.'],
    ['Agenda e Meet', 'Ver, criar, editar e excluir eventos do Google Agenda, com link do Meet e histórico de reuniões.'],
    ['Chat da equipe', 'Canais, grupos e conversas diretas em tempo real, com arquivos, voz e chamadas de voz, vídeo e tela para até 4 pessoas.'],
    ['Reuniões com IA', 'Transcrição pelo navegador durante a chamada, com aceite de todos, e relatório com resumo, decisões e tarefas.'],
    ['Idiomas e PWA', 'Português e inglês, e instalável como PWA.'],
  ] as [string, string][],
  minhaParte: [
    'Criei a ideia do produto e defini o que ele precisava ter.',
    'Desenvolvi grande parte do app: tela Hoje, cobrança com 7 dias de teste e plano de estudante, idiomas (português e inglês) e a landing page.',
    'Outro desenvolvedor trabalhou comigo no módulo de Tarefas (quadros).',
    'Construí com IA como ferramenta de desenvolvimento, e o projeto tem testes automatizados com Vitest.',
  ],
  tecnologias: [['Next.js', siNextdotjs], ['React', siReact], ['TypeScript', siTypescript], ['Tailwind CSS', siTailwindcss], ['PostgreSQL', siPostgresql], ['Drizzle', siDrizzle], ['Docker', siDocker], ['Vitest', siVitest], ['WebRTC']] as Item[],
  telas: [
    { arquivo: 'personos-quadro', w: 1490, h: 930, titulo: 'Quadro de tarefas', alt: 'Quadro de tarefas do Personos, com colunas A fazer, Fazendo e Feito' },
    { arquivo: 'personos-estudos', w: 1663, h: 972, titulo: 'Estudos e Google Classroom', alt: 'Tela de Estudos do Personos com as disciplinas e atividades' },
    { arquivo: 'personos-agenda', w: 1663, h: 988, titulo: 'Agenda', alt: 'Tela de Agenda do Personos com os eventos do Google Agenda' },
    { arquivo: 'personos-chat', w: 1180, h: 820, titulo: 'Chat da equipe', alt: 'Chat da equipe do Personos com canais e mensagens' },
  ],
}
