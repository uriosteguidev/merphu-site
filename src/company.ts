import type { Lang } from './content';

interface CompanyContent {
  pageTitle: string;
  positioning: string;
  overview: string;
  purpose: { title: string; description: string };
  philosophy: { title: string; description: string };
  value: { title: string; description: string };
  collaboration: {
    title: string;
    models: readonly { name: string; description: string }[];
  };
  ecosystem: {
    title: string;
    intro: string;
    categories: Record<TechnologyCategory, string>;
  };
}

export const technologies = {
  backend: ['Python', 'Go', 'C# / .NET'],
  frontend: ['TypeScript', 'React', 'Next.js', 'Astro'],
  mobile: ['Android', 'Kotlin'],
  data: ['PostgreSQL', 'SQL Server', 'Redis'],
  cloud: ['AWS', 'Azure'],
  infrastructure: ['Linux', 'Windows Server', 'Proxmox'],
  devops: ['Docker', 'Git', 'CI/CD', 'Nginx'],
  integrations: ['REST APIs', 'Webhooks', 'TCP/IP'],
} as const;

export type TechnologyCategory = keyof typeof technologies;

export const company = {
  es: {
    pageTitle: 'Nosotros',
    positioning: 'Socio tecnológico independiente',
    overview: 'Somos un estudio tecnológico híbrido e independiente. Combinamos estrategia, ingeniería de software, automatización e infraestructura para resolver desafíos empresariales.',
    purpose: {
      title: 'Tecnología con propósito',
      description: 'Cada decisión técnica parte de una necesidad del negocio. Nuestro propósito es construir soluciones que las organizaciones puedan operar, mantener y adaptar conforme cambian sus prioridades.',
    },
    philosophy: {
      title: 'Cómo trabajamos',
      description: 'Entendemos el contexto operativo, definimos prioridades con tu equipo y validamos las decisiones mediante entregas incrementales. Documentamos la arquitectura y los criterios de operación para facilitar su evolución.',
    },
    value: {
      title: 'Un socio tecnológico con capacidad de ingeniería',
      description: 'Integramos la visión de un socio tecnológico con la capacidad técnica de un estudio de ingeniería. Acompañamos desde la definición del problema y la arquitectura hasta la implementación y la mejora continua.',
    },
    collaboration: {
      title: 'Modelos de colaboración',
      models: [
        { name: 'Entrega de proyectos', description: 'Diseñamos e implementamos una solución con alcance, entregables y criterios de aceptación acordados.' },
        { name: 'Consultoría tecnológica', description: 'Evaluamos sistemas y alternativas para orientar decisiones de arquitectura, inversión y modernización.' },
        { name: 'Colaboración de ingeniería', description: 'Integramos capacidad técnica a tu equipo para desarrollar, integrar y evolucionar productos y plataformas.' },
        { name: 'Tecnología gestionada', description: 'Acompañamos la operación de sistemas e infraestructura con mantenimiento, monitoreo y mejoras según el alcance acordado.' },
      ],
    },
    ecosystem: {
      title: 'Ecosistema tecnológico',
      intro: 'Seleccionamos herramientas según la arquitectura, el entorno operativo y las necesidades de cada proyecto.',
      categories: {
        backend: 'Backend',
        frontend: 'Frontend',
        mobile: 'Móvil',
        data: 'Datos',
        cloud: 'Nube',
        infrastructure: 'Infraestructura',
        devops: 'DevOps',
        integrations: 'Integraciones',
      },
    },
  },
  en: {
    pageTitle: 'Studio',
    positioning: 'Independent Technology Partner',
    overview: 'We are an independent hybrid technology studio. We combine strategy, software engineering, automation and infrastructure to solve business challenges.',
    purpose: {
      title: 'Technology with purpose',
      description: 'Every technical decision starts with a business need. Our purpose is to build solutions that organizations can operate, maintain and adapt as their priorities change.',
    },
    philosophy: {
      title: 'How we work',
      description: 'We learn how your organization operates, set priorities with your team and validate decisions through incremental delivery. We document architecture and operating criteria to support future changes.',
    },
    value: {
      title: 'A technology partner with engineering capability',
      description: 'We bring a technology partner’s perspective and an engineering studio’s technical capability. We work with you from problem definition and architecture through implementation and continuous improvement.',
    },
    collaboration: {
      title: 'Engagement models',
      models: [
        { name: 'Project Delivery', description: 'We design and implement a solution with an agreed scope, deliverables and acceptance criteria.' },
        { name: 'Technology Advisory', description: 'We evaluate systems and options to guide decisions about architecture, investment and modernization.' },
        { name: 'Engineering Partnership', description: 'We work alongside your team to develop, integrate and evolve products and platforms.' },
        { name: 'Managed Technology', description: 'We support the operation of systems and infrastructure through maintenance, monitoring and improvements within the agreed scope.' },
      ],
    },
    ecosystem: {
      title: 'Technology ecosystem',
      intro: 'We choose tools based on each project’s architecture, operating environment and requirements.',
      categories: {
        backend: 'Backend',
        frontend: 'Frontend',
        mobile: 'Mobile',
        data: 'Data',
        cloud: 'Cloud',
        infrastructure: 'Infrastructure',
        devops: 'DevOps',
        integrations: 'Integrations',
      },
    },
  },
} as const satisfies Record<Lang, CompanyContent>;
