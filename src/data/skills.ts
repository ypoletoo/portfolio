import {
  Atom,
  Layers,
  Code2,
  FileCode2,
  Server,
  Boxes,
  Code,
  Palette,
  GitBranch,
  Database,
  FlaskConical,
  Workflow,
  Globe,
  TestTube,
} from "lucide-react";

export const skills = [
  // Frontend
  {
    name: "JavaScript",
    icon: FileCode2,
    level: 5,
    description: "Desenvolvimento de funcionalidades e aplicações web.",
  },
  {
    name: "TypeScript",
    icon: Code2,
    level: 5,
    description: "Tipagem estática e desenvolvimento de aplicações.",
  },
  {
    name: "React.js",
    icon: Atom,
    level: 4,
    description: "Desenvolvimento de interfaces e componentes reutilizáveis.",
  },
  {
    name: "Next.js",
    icon: Layers,
    level: 4,
    description: "Desenvolvimento de aplicações web com React.",
  },
  {
    name: "Vue.js",
    icon: Code,
    level: 4,
    description: "Desenvolvimento e manutenção de interfaces web.",
  },
  {
    name: "Nuxt.js",
    icon: Boxes,
    level: 4,
    description: "Desenvolvimento de aplicações utilizando Vue.js.",
  },
  {
    name: "HTML5 & CSS3",
    icon: Palette,
    level: 5,
    description: "Estruturação e estilização de interfaces responsivas.",
  },

  // Backend
  {
    name: "Node.js",
    icon: Server,
    level: 4,
    description: "Desenvolvimento de aplicações e serviços backend.",
  },
  {
    name: "NestJS",
    icon: Boxes,
    level: 4,
    description: "Construção de APIs utilizando arquitetura modular.",
  },
  {
    name: "PHP",
    icon: Code2,
    level: 3,
    description: "Desenvolvimento e manutenção de aplicações e sistemas.",
  },
  {
    name: "Python",
    icon: FlaskConical,
    level: 3,
    description: "Conhecimentos em desenvolvimento utilizando Python.",
  },
  {
    name: "APIs REST",
    icon: Workflow,
    level: 4,
    description: "Criação, integração e consumo de APIs.",
  },

  // Ferramentas e testes
  {
    name: "Git",
    icon: GitBranch,
    level: 4,
    description: "Versionamento de código e colaboração em equipe.",
  },
  {
    name: "Axios",
    icon: Globe,
    level: 4,
    description: "Consumo e integração com APIs HTTP.",
  },
  {
    name: "Jest",
    icon: TestTube,
    level: 3,
    description: "Testes automatizados de aplicações JavaScript.",
  },
];
