import type { Lang, ServiceSlug } from './content';

interface IndustryContent {
  name: string;
  headline: string;
  description: string;
  challenges: readonly string[];
  solutions: Record<ServiceSlug, string>;
  benefits: readonly string[];
  steps: readonly [string, string, string, string];
  consultation: string;
}

interface Industry extends Record<Lang, IndustryContent> {
  slug: string;
}

export const industryText = {
  es: {
    heading: 'Industrias',
    intro: 'Ingeniería, automatización e infraestructura para los procesos que sostienen tu operación.',
    back: 'Volver a industrias',
    challenges: 'Desafíos operativos y tecnológicos',
    solutions: 'Soluciones para tu operación',
    benefits: 'Beneficios para tu organización',
    choose: 'Seleccionar industria',
    other: 'Otra industria',
  },
  en: {
    heading: 'Industries',
    intro: 'Engineering, automation and infrastructure for the processes your organization relies on.',
    back: 'Back to industries',
    challenges: 'Operational and technology challenges',
    solutions: 'Solutions for your operations',
    benefits: 'Benefits for your organization',
    choose: 'Select an industry',
    other: 'Other industry',
  },
};

export const industries = [
  {
    slug: 'education',
    es: {
      name: 'Educación',
      headline: 'Tecnología para la operación académica',
      description: 'Integramos plataformas académicas y administrativas, automatizamos trámites y diseñamos infraestructura para instituciones educativas.',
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
      name: 'Education',
      headline: 'Technology for academic operations',
      description: 'We connect academic and administrative platforms, automate workflows and design infrastructure for educational institutions.',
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
  {
    slug: 'accounting-professional-services',
    es: {
      name: 'Despachos contables y servicios profesionales',
      headline: 'Tecnología para la operación de tu despacho',
      description: 'Conectamos expedientes, flujos de revisión y sistemas de trabajo para despachos contables y firmas de servicios profesionales.',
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
      name: 'Accounting & Professional Services',
      headline: 'Technology for your firm’s operations',
      description: 'We connect client records, review workflows and business systems for accounting firms and professional services practices.',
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
] as const satisfies readonly Industry[];
