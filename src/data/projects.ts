import conversa from "../assets/images/imagensBackend/conversa.png";
import SwaggerAI from "../assets/images/imagensBackend/SwaggerAi.png"
import incident from "../assets/images/imagensBackend/incident.png";

export interface Project {
  title: string;
  date: string;
  description: string;
  technologies: string;
  image: string;
  viewProjectLink?: string;
  viewCodeLink: string;
}

export const backendProjects: Project[] = [
  {
    title: "AI-Data-Copilot",
    date: "Maio 2026 – Junho 2026",
    description:
      "Copiloto corporativo de dados que democratiza o acesso às informações da empresa através de linguagem natural, eliminando a necessidade de conhecimento em SQL.",
    technologies: "FastAPI, Python, SQLAlchemy, Alembic, PostgreSQL, Docker, Docker Compose, Ollama e GitHub Actions",
    image: conversa,
    viewCodeLink: "https://github.com/gMoraes1/AI-Data-Copilot",
  },
  {
    title: "AI-Wellness-Recommendation-API",
    date: "Fevereiro 2026 – Março 2026",
    description:
      "Assistente de recomendação de bem-estar baseado em IA generativa. A aplicação expõe uma API REST que integra um modelo de linguagem (LLM) para gerar atividades personalizadas com base no perfil, objetivos e restrições do usuário.",
    technologies: "FastAPI, Python, SQLAlchemy, PostgreSQL, Docker, Docker Compose e Ollama Local",
    image: SwaggerAI,
    viewCodeLink: "https://github.com/gMoraes1/AI-Wellness-Recommendation-API",
  },
  {
    title: "AI-Incident-Investigator",
    date: "Julho 2026 – Setembro 2026",
    description:
      "Plataforma de observabilidade com IA que automatiza a investigação de incidentes em aplicações distribuídas. Ingere e normaliza logs, agrupa e correlaciona eventos entre serviços e usa um LLM (Llama 3 via Ollama), com um motor de regras determinístico como fallback, para apontar a causa raiz provável, a severidade e ações corretivas, reduzindo o MTTR. Os incidentes aparecem em um dashboard React com métricas.",
    technologies: "Python, FastAPI, SQLAlchemy (async), Alembic, PostgreSQL, Redis, OpenSearch, Ollama (Llama 3), JWT, React, TypeScript, Vite, TanStack Query, Docker Compose, Pytest e GitHub Actions",
    image: incident,
    viewCodeLink: "https://github.com/gMoraes1/AI-Incident-Investigator",
  },
];
