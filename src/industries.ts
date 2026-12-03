import type { Lang, ServiceSlug } from './content';

interface IndustrySummary {
  name: string;
  description: string;
}

interface IndustryDetail {
  title?: string;
  headline: string;
  focusAreas?: readonly { title: string; description: string }[];
  challenges: readonly string[];
  solutions: Record<ServiceSlug, string>;
  benefits: readonly string[];
  steps: readonly [string, string, string, string];
  consultation: string;
}

interface Industry extends Record<Lang, IndustrySummary> {
  slug: string;
  detail?: Record<Lang, IndustryDetail>;
}

export const industryText = {
  es: {
    heading: 'Industrias',
    intro: 'Aplicamos ingeniería, automatización e infraestructura a los procesos críticos de organizaciones de distintos sectores.',
    directory: 'Ver todas las industrias',
    explore: 'Explorar soluciones',
    discuss: 'Consultar sobre esta industria',
    focusAreas: 'Áreas de aplicación',
    back: 'Volver a industrias',
    challenges: 'Desafíos operativos y tecnológicos',
    solutions: 'Soluciones para tu operación',
    benefits: 'Beneficios para tu organización',
    choose: 'Seleccionar industria',
    other: 'Otra industria',
  },
  en: {
    heading: 'Industries',
    intro: 'We apply engineering, automation and infrastructure to critical operations across industries.',
    directory: 'View all industries',
    explore: 'Explore solutions',
    discuss: 'Discuss this industry',
    focusAreas: 'Areas of application',
    back: 'Back to industries',
    challenges: 'Operational and technology challenges',
    solutions: 'Solutions for your operations',
    benefits: 'Benefits for your organization',
    choose: 'Select an industry',
    other: 'Other industry',
  },
};

export const industries: readonly Industry[] = [
  {
    slug: 'banking-financial-services',
    es: {
      name: 'Banca y servicios financieros',
      description: 'Automatización de operaciones bancarias, procesamiento documental e integración de sistemas empresariales sobre infraestructura híbrida.',
    },
    en: {
      name: 'Banking & Financial Services',
      description: 'Banking automation, document processing and enterprise systems integration across hybrid infrastructure.',
    },
    detail: {
      es: {
        headline: 'Ingeniería para operaciones financieras conectadas',
        focusAreas: [
          { title: 'Automatización bancaria', description: 'Orquestación de solicitudes, aprobaciones y excepciones entre canales y áreas operativas.' },
          { title: 'Integración de sistemas biométricos', description: 'Conexión de servicios de verificación de identidad con aplicaciones y flujos autorizados.' },
          { title: 'Procesamiento documental', description: 'Captura, clasificación y validación de documentos con revisión de excepciones.' },
          { title: 'Integración de dispositivos empresariales', description: 'Conexión de periféricos y equipos de operación con aplicaciones y servicios internos.' },
          { title: 'Integración de sistemas de gestión de efectivo', description: 'Intercambio de datos operativos para seguimiento de movimientos y conciliación.' },
          { title: 'Arquitectura de software', description: 'Diseño de componentes y límites de responsabilidad para modernizar por etapas.' },
          { title: 'APIs e integraciones empresariales', description: 'Interfaces con contratos definidos para conectar plataformas, servicios y sistemas existentes.' },
          { title: 'Infraestructura híbrida', description: 'Diseño de entornos locales y en la nube con monitoreo, respaldo y recuperación.' },
        ],
        challenges: [
          'Operaciones que atraviesan sistemas con distintos ciclos de cambio y niveles de acceso.',
          'Revisión manual de documentos, conciliaciones y excepciones que dificulta su seguimiento.',
          'Dependencias entre sucursales, dispositivos y servicios que deben considerarse al modernizar.',
        ],
        solutions: {
          'software-engineering': 'Diseño de aplicaciones y APIs que conectan sistemas, dispositivos y aplicaciones existentes.',
          'business-automation': 'Flujos documentales y operativos con validaciones, responsables y seguimiento de excepciones.',
          'cloud-solutions': 'Entornos locales, cloud e híbridos diseñados según los requisitos de continuidad y operación.',
          'technology-advisory': 'Evaluación de dependencias y opciones de arquitectura para definir una ruta de modernización.',
        },
        benefits: [
          'Mayor visibilidad del estado de las operaciones y de las excepciones pendientes.',
          'Menos captura duplicada al intercambiar información entre sistemas.',
          'Cambios que pueden validarse por etapas con criterios de continuidad definidos.',
        ],
        steps: [
          'Revisamos procesos, dependencias, dispositivos y restricciones operativas con sus responsables.',
          'Definimos interfaces, permisos y criterios de aceptación y continuidad.',
          'Desarrollamos y validamos las integraciones por etapas en entornos de prueba.',
          'Revisamos la operación y usamos sus indicadores para priorizar las mejoras.',
        ],
        consultation: 'Cuéntanos qué flujo, integración o entorno necesita modernizar tu organización.',
      },
      en: {
        headline: 'Engineering for connected financial operations',
        focusAreas: [
          { title: 'Banking automation', description: 'Coordinate requests, approvals and exceptions across channels and operations teams.' },
          { title: 'Biometric systems integration', description: 'Connect identity verification services to authorized applications and workflows.' },
          { title: 'Document processing', description: 'Capture, classify and validate documents, with a review process for exceptions.' },
          { title: 'Enterprise device integration', description: 'Connect peripherals and operational equipment to internal applications and services.' },
          { title: 'Cash management systems integration', description: 'Exchange operational data to track cash movements and support reconciliation.' },
          { title: 'Software architecture', description: 'Define components and responsibilities to support phased modernization.' },
          { title: 'Enterprise APIs and integrations', description: 'Define interface contracts that connect platforms, services and existing systems.' },
          { title: 'Hybrid infrastructure', description: 'Design on-premises and cloud environments with monitoring, backup and recovery.' },
        ],
        challenges: [
          'Operations that span systems with different release cycles and access levels.',
          'Manual document review, reconciliation and exception handling that are difficult to track.',
          'Dependencies across branches, devices and services that shape modernization plans.',
        ],
        solutions: {
          'software-engineering': 'Application and API design to connect existing systems, devices and applications.',
          'business-automation': 'Document and operations workflows with validation, clear ownership and exception tracking.',
          'cloud-solutions': 'On-premises, cloud and hybrid environments designed around continuity and operational requirements.',
          'technology-advisory': 'Assess dependencies and architecture options to define a modernization roadmap.',
        },
        benefits: [
          'Clearer visibility into operational status and outstanding exceptions.',
          'Less duplicate data entry when information moves between systems.',
          'Changes that can be validated in stages against defined continuity criteria.',
        ],
        steps: [
          'Review processes, dependencies, devices and operational constraints with their owners.',
          'Define interfaces, permissions, acceptance criteria and continuity requirements.',
          'Develop and validate integrations in stages in test environments.',
          'Review operational performance and use its indicators to prioritize improvements.',
        ],
        consultation: 'Tell us which workflow, integration or environment your organization needs to modernize.',
      },
    },
  },
  {
    slug: 'education',
    es: {
      name: 'Educación',
      description: 'Integramos plataformas académicas y administrativas, automatizamos trámites y diseñamos infraestructura para instituciones educativas.',
    },
    en: {
      name: 'Education',
      description: 'We connect academic and administrative platforms, automate workflows and design infrastructure for educational institutions.',
    },
    detail: {
      es: {
        headline: 'Tecnología para la operación académica',
        challenges: [
          'Registros de estudiantes dispersos entre inscripciones, plataformas de aprendizaje y sistemas administrativos.',
          'Validación manual de documentos, seguimiento de solicitudes y conciliación de pagos.',
          'Picos de demanda en inscripciones y publicación de resultados, con necesidades de respaldo y control de acceso.',
        ],
        solutions: {
          'software-engineering': 'Portales para estudiantes y personal, con APIs que conectan el sistema escolar, la plataforma de aprendizaje y los pagos.',
          'business-automation': 'Flujos de admisión, validación de expedientes y notificaciones con seguimiento de excepciones.',
          'cloud-solutions': 'Infraestructura en la nube, local o híbrida con monitoreo, respaldos y capacidad para periodos de alta demanda.',
          'technology-advisory': 'Evaluación de plataformas, accesos y dependencias para priorizar la integración y la modernización por etapas.',
        },
        benefits: [
          'Menos recaptura de datos entre áreas académicas y administrativas.',
          'Visibilidad del estado de inscripciones y solicitudes para estudiantes y personal.',
          'Mayor capacidad de recuperación y continuidad en periodos críticos del calendario académico.',
        ],
        steps: [
          'Revisamos el calendario académico, los procesos y los sistemas con sus responsables.',
          'Definimos integraciones, permisos y criterios de continuidad para los periodos críticos.',
          'Validamos los flujos con un piloto antes de ampliarlos a otras áreas.',
          'Medimos tiempos de atención y disponibilidad para priorizar mejoras.',
        ],
        consultation: 'Cuéntanos qué trámite, plataforma o integración necesita tu institución.',
      },
      en: {
        headline: 'Technology for academic operations',
        challenges: [
          'Student records spread across enrollment, learning and administrative systems.',
          'Manual document checks, application tracking and payment reconciliation.',
          'Demand spikes during enrollment and results publication, alongside backup and access control needs.',
        ],
        solutions: {
          'software-engineering': 'Student and staff portals with APIs connecting student information systems, learning platforms and payments.',
          'business-automation': 'Admissions, document review and notification workflows with exception tracking.',
          'cloud-solutions': 'Cloud, on-premises or hybrid infrastructure with monitoring, backups and capacity for peak periods.',
          'technology-advisory': 'Platform, access and dependency assessment to prioritize integration and phased modernization.',
        },
        benefits: [
          'Less duplicate data entry across academic and administrative teams.',
          'Clearer enrollment and request status for students and staff.',
          'Better recovery and continuity during critical periods in the academic calendar.',
        ],
        steps: [
          'Review the academic calendar, workflows and systems with their owners.',
          'Define integrations, permissions and continuity criteria for critical periods.',
          'Validate workflows in a pilot before rolling them out to other teams.',
          'Measure turnaround times and availability to prioritize improvements.',
        ],
        consultation: 'Tell us which workflow, platform or integration your institution needs.',
      },
    },
  },
  {
    slug: 'accounting-professional-services',
    es: {
      name: 'Servicios profesionales',
      description: 'Conectamos expedientes, flujos de revisión y sistemas de trabajo para despachos contables y firmas de servicios profesionales.',
    },
    en: {
      name: 'Professional Services',
      description: 'We connect client records, review workflows and business systems for accounting firms and professional services practices.',
    },
    detail: {
      es: {
        title: 'Despachos contables y servicios profesionales',
        headline: 'Tecnología para la operación de tu despacho',
        challenges: [
          'Documentos y solicitudes de clientes repartidos entre correo, carpetas compartidas y sistemas contables.',
          'Seguimiento manual de entregables, aprobaciones y vencimientos en periodos de cierre.',
          'Accesos a información confidencial y respaldos difíciles de administrar entre sistemas locales y en la nube.',
        ],
        solutions: {
          'software-engineering': 'Portales de clientes y expedientes digitales con integraciones a sistemas contables, documentales y de gestión.',
          'business-automation': 'Recepción de documentos, listas de revisión y recordatorios de plazos con responsables y excepciones definidos.',
          'cloud-solutions': 'Infraestructura en la nube, local o híbrida con controles de acceso, monitoreo, respaldos y pruebas de recuperación.',
          'technology-advisory': 'Diagnóstico de herramientas, dependencias y riesgos para planear la modernización sin interrumpir los periodos de cierre.',
        },
        benefits: [
          'Menos seguimiento manual y mejor visibilidad de pendientes por cliente.',
          'Trazabilidad de entregables, revisiones y aprobaciones.',
          'Mejor control de acceso a expedientes y mayor capacidad de recuperación ante incidentes.',
        ],
        steps: [
          'Identificamos entregables, vencimientos y qué personas necesitan acceder a cada expediente.',
          'Diseñamos flujos de revisión, integraciones y controles de acceso.',
          'Probamos con un flujo acotado antes de extenderlo al resto del despacho.',
          'Medimos tiempos de revisión y verificamos los procedimientos de recuperación.',
        ],
        consultation: 'Cuéntanos qué proceso, integración o entorno de tu despacho quieres mejorar.',
      },
      en: {
        title: 'Accounting & Professional Services',
        headline: 'Technology for your firm’s operations',
        challenges: [
          'Client documents and requests scattered across email, shared folders and accounting systems.',
          'Manual tracking of deliverables, approvals and deadlines during close periods.',
          'Sensitive data access and backups that are difficult to manage across on-premises and cloud systems.',
        ],
        solutions: {
          'software-engineering': 'Client portals and digital records integrated with accounting, document and practice management systems.',
          'business-automation': 'Document intake, review checklists and deadline reminders with defined owners and exception handling.',
          'cloud-solutions': 'Cloud, on-premises or hybrid infrastructure with access controls, monitoring, backups and recovery testing.',
          'technology-advisory': 'Assessment of tools, dependencies and risks to plan modernization around critical close periods.',
        },
        benefits: [
          'Less manual follow-up and clearer visibility into outstanding work by client.',
          'Traceable deliverables, reviews and approvals.',
          'Better control over access to client records and stronger incident recovery.',
        ],
        steps: [
          'Identify deliverables, deadlines and who needs access to each client record.',
          'Design review workflows, integrations and access controls.',
          'Validate a focused workflow before rolling it out across the firm.',
          'Measure review turnaround times and verify recovery procedures.',
        ],
        consultation: 'Tell us which workflow, integration or environment you want to improve.',
      },
    },
  },
  {
    slug: 'retail-commerce',
    es: {
      name: 'Retail y comercio',
      description: 'Integración de catálogos, inventarios, pedidos y sistemas de venta para coordinar tiendas físicas y canales digitales.',
    },
    en: {
      name: 'Retail & Commerce',
      description: 'Connect catalogs, inventory, orders and sales systems across physical stores and digital channels.',
    },
  },
  {
    slug: 'hospitality-food-services',
    es: {
      name: 'Hospitalidad y servicios de alimentos',
      description: 'Conexión de reservas, pedidos, puntos de venta e inventarios para facilitar la operación diaria.',
    },
    en: {
      name: 'Hospitality & Food Services',
      description: 'Connect reservations, orders, point-of-sale systems and inventory to support day-to-day operations.',
    },
  },
  {
    slug: 'industrial-enterprise',
    es: {
      name: 'Industria y operaciones empresariales',
      description: 'Integración de sistemas corporativos, equipos y flujos operativos entre plantas, almacenes y oficinas.',
    },
    en: {
      name: 'Industrial & Enterprise',
      description: 'Connect enterprise systems, equipment and operational workflows across plants, warehouses and offices.',
    },
  },
];
