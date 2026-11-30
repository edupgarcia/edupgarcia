# 🧭 Guia de Skills SRE + AI

> Framework de competências para **Site Reliability Engineering** com apoio de **Inteligência Artificial**,
> baseado no material de referência do Google ([sre.google](https://sre.google/)) e mapeado ao meu
> perfil atual (matriz de skills EPAM onehub).

---

## 1. Por que SRE + AI?

SRE é a disciplina de engenharia que trata a **operação como um problema de software**.
A IA chegou para potencializar cada etapa do ciclo: detecção, diagnóstico, remediação e prevenção.
Quem combina **fundamentos SRE sólidos** com **uso maduro de IA** multiplica sua eficácia operacional.

```plaintext
        ┌──────────────────────────────────────────┐
        │  Monitor → Detect → Diagnose → Remediate │
        │      ▲          ▲          ▲       ▲     │
        │      └───────────── IA ────────────┘     │
        │  Postmortem → Prevent → Automate →...    │
        └──────────────────────────────────────────┘
```

---

## 2. Fundamentos SRE (sre.google)

### 2.1 SLI, SLO e Error Budgets

| Conceito                          | Definição                                                                        | Fonte                                                                    |
| --------------------------------- | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| **SLI** (Service Level Indicator) | Medida de confiabilidade (latência p99, taxa de erro, disponibilidade)           | [SRE Book cap. 4](https://sre.google/sre-book/service-level-objectives/) |
| **SLO** (Service Level Objective) | Meta para o SLI (ex.: 99,9% de sucesso em 28 dias)                               | idem                                                                     |
| **SLA** (Service Level Agreement) | Contrato com penalidades — o SLO interno deve ser mais rígido                    | idem                                                                     |
| **Error Budget**                  | 100% − SLO; o "orçamento" de indisponibilidade que guia release vs. estabilidade | idem                                                                     |

**Prática recomendada:** medir o que o usuário sente (disponibilidade, latência, corretude),
não o que o servidor faz. Error budget esgotado ⇒ congele features e invista em confiabilidade.

### 2.2 Os Quatro Golden Signals

Do capítulo *Monitoring Distributed Systems* ([SRE Book cap. 6](https://sre.google/sre-book/monitoring-distributed-systems/)):

1. **Latency** — tempo de resposta (separe sucesso de erro!)
2. **Traffic** — demanda sobre o serviço (req/s, sessões)
3. **Errors** — taxa de falhas (explícitas + implícitas + de política)
4. **Saturation** — quão "cheio" está o serviço (fila, CPU, memória, disco)

### 2.3 Toil e Automação

> **Toil** = trabalho operacional manual, repetitivo, automatizável, tático, sem valor duradouro e que escala com o serviço. ([SRE Book cap. 5](https://sre.google/sre-book/eliminating-toil/))

Meta clássica: **manter toil abaixo de 50% do tempo do SRE**. Cada hora de toil é candidata a automação.
 hierarquia: **eliminar > reduzir > automatizar** o trabalho manual.

### 2.4 Gestão de Incidentes

Protocolo do Google ([SRE Book cap. 14](https://sre.google/sre-book/managing-incidents/)):

- Papéis claros: **Incident Commander**, Operations Lead, Communications Lead, Planning Lead
- Channels dedicados, status updates periódicos
- Prioridades: **estabilizar primeiro, diagnóstico depois, prevenção por último**
- Documento vivo de incidente (timeline única)

### 2.5 Postmortems sem culpa

([SRE Book cap. 15](https://sre.google/sre-book/postmortem-culture/))

- Todo incidente significativo gera postmortem **blameless**
- Foco em **causas sistêmicas**, não em pessoas
- Itens de ação com **donos e prazos**
- Métricas: MTTR (Mean Time To Repair) e MTBF (Mean Time Between Failures)

### 2.6 Capacidade e Release Engineering

- **Capacity planning**: prever demanda e provisionar antes do pico ([cap. 18](https://sre.google/sre-book/addressing-cascading-failures/))
- **Release engineering**: builds reprodutíveis, rollouts graduais (canário/blue-green), rollback rápido ([cap. 8](https://sre.google/sre-book/release-engineering/))

### 2.7 Observabilidade

Os **three pillars** — com foco em *o que importa para o usuário*:

- **Logs** (eventos estruturados — JSON, centralizados: Kibana/Splunk)
- **Metrics** (séries temporais: Prometheus/Grafana/InfluxDB)
- **Traces** (caminho da requisição em sistemas distribuídos: OpenTelemetry)

---

## 3. IA para SRE

### 3.1 GenAI no fluxo operacional

| Uso                     | Como aplicar                                                 | Ferramentas               |
| ----------------------- | ------------------------------------------------------------ | ------------------------- |
| **Runbooks assistidos** | Gerar/atualizar runbooks a partir de postmortems e logs      | LLMs + RAG                |
| **Diagnóstico guiado**  | Alimentar logs/métricas e pedir hipóteses de causa-raiz      | Claude, Copilot, OpenCode |
| **Scripting acelerado** | Gerar automações Python/Bash/PowerShell para toil            | Copilot, Cursor, OpenCode |
| **Documentação**        | Postmortems, changelogs, documentação de serviços            | LLMs                      |
| **Revisão de código**   | Detectar riscos de confiabilidade em PRs (N+1, retry storms) | Code review assistido     |

### 3.2 AIOps — quando a IA opera

- **Detecção de anomalias** sobre métricas (vs. thresholds estáticos)
- **Correlação de alertas** para reduzir alert fatigue
- **Auto-remediação** de incidentes conhecidos (playbooks executáveis)
- **Forecasting** de capacidade com ML

### 3.3 Higiene de IA (para SREs)

- **AI Ethics / Responsible AI**: validar saídas, evitar vieses em automação
- **Prompt engineering** como skill operacional: contexto mínimo viável, iterar, verificar
- **Segurança**: nunca vazar segredos/PII em prompts; tratar saída de LLM como input não-confiável
- **Custo**: medir tokens/latência de ferramentas IA no pipeline

---

## 4. Roadmap de estudo (do meu perfil atual)

Níveis da matriz de skills: ✅⬜⬜⬜ Iniciante · ✅✅⬜⬜ Intermediário · ✅✅✅⬜ Avançado · ✅✅✅✅ Especialista

### Onde estou hoje (destaques)

- Site Reliability Engineering ✅✅✅⬜ · Application Support ✅✅✅⬜
- Python ✅✅✅⬜ · SQL ✅✅✅⬜ · Monitoring Implementation ✅✅✅⬜
- GCP ✅✅⬜⬜ · Docker ✅✅⬜⬜ · Git ✅✅⬜⬜
- Kubernetes ✅⬜⬜⬜ · IaC ✅⬜⬜⬜ · CI/CD ✅⬜⬜⬜ · DevOps ✅⬜⬜⬜

### Fase 1 — Consolidar fundamentos (0-3 meses)

- [ ] **SLI/SLO na prática**: definir 1 SLI + SLO + error budget para um serviço real ([Workbook cap. 3](https://sre.google/workbook/implementing-slos/))
- [ ] **Toil audit**: medir meu toil semanal e automatizar o top 3 (Python/Bash)
- [ ] **Observability**: instrumentar um serviço com os 4 golden signs (Grafana + InfluxDB/Prometheus)
- [ ] Certificação-alvo: **Google Cloud Professional Cloud Operations Engineer** (natural next do meu GCP 2025)

### Fase 2 — Profundidade de plataforma (3-9 meses)

- [ ] **Kubernetes**: subir ✅✅⬜⬜ — **CKA** (Certified Kubernetes Administrator)
- [ ] **IaC**: Terraform na GCP (pipelines reprodutíveis) ✅✅⬜⬜
- [ ] **CI/CD**: GitLab CI completo com canário e rollback ✅✅⬜⬜
- [ ] **Postmortems**: conduzir 2 blameless com itens de ação rastreáveis
- [ ] **Tracing**: OpenTelemetry num serviço distribuído

### Fase 3 — IA aplicada a SRE (9-18 meses)

- [ ] **LLM-assisted ops**: runbook generator com RAG sobre postmortems próprios
- [ ] **Anomaly detection**: modelo simples de detecção de anomalia em métricas (Kibana ML ou Python)
- [ ] **Agente de diagnóstico**: bot OpsGenie → LLM → hipóteses de causa-raiz com contexto de logs
- [ ] Certificação-alvo: **Salesforce AI Specialist** ou **Google Cloud Gen AI** para consolidar o lado IA
- [ ] **SRE + AI como diferencial**: apresentar talk interna/workshop (heritage de ensino!)

---

## 5. Mapeamento dos meus certificados

### Já conquistados (sustentam o roadmap)

| Certificado                                                                 | Base SRE                 | Fonte       |
| --------------------------------------------------------------------------- | ------------------------ | ----------- |
| Developing a Google SRE Culture                                             | ★★★★★                    | Certificado |
| Reliable Google Cloud Infrastructure: Design and Process                    | ★★★★★                    | Material    |
| GCP: Cloud Engineering, Kubernetes (GKE ×2), Networking, Security, Baseline | ★★★★                     | Pasta GCP   |
| ITIL Foundation V3                                                          | ★★★★ (ITSM)              | Certificado |
| Docker Foundations Professional                                             | ★★★★                     | Certificado |
| Veeam Backup & Recovery                                                     | ★★★ (resilience)         | Certificado |
| Elasticsearch Essential Training                                            | ★★★ (logs/observability) | Certificado |
| Salesforce Certified AI Associate                                           | ★★★ (IA)                 | Certificado |
| ITSM Problem Management (LinkedIn)                                          | ★★★                      | Certificado |

### Gaps identificados (o que falta para SRE pleno)

| Área                       | Hoje | Meta |
| -------------------------- | ---- | ---- |
| Kubernetes (CKA)           | ✅⬜⬜⬜ | ✅✅✅⬜ |
| Terraform / IaC            | ✅⬜⬜⬜ | ✅✅✅⬜ |
| Prometheus / OpenTelemetry | —    | ✅✅⬜⬜ |
| AWS (SAA/DevOps Pro)       | ✅⬜⬜⬜ | ✅✅⬜⬜ |
| Chaos Engineering          | —    | ✅✅⬜⬜ |
| AIOps / LLM ops pipelines  | ✅⬜⬜⬜ | ✅✅✅⬜ |

---

## 6. Referências

- 📕 **SRE Book** (Google, grátis online): <https://sre.google/books/>
- 📗 **SRE Workbook** (Google, grátis online): <https://sre.google/workbook/> — cap. [Implementing SLOs](https://sre.google/workbook/implementing-slos/)
- 🎓 **Google Cloud Skills Boost** — trilha SRE: <https://www.cloudskillsboost.google>
- 🛠️ **OpenTelemetry**: <https://opentelemetry.io>
- 🛠️ **Prometheus**: <https://prometheus.io/docs>
- 📄 **Blameless Postmortems**: <https://sre.google/sre-book/postmortem-culture/>
- 🤖 **GenAI for Ops** — AWS/Google/Azure AI operations docs

> *“Hope is not a strategy.”* — SRE Book, cap. 3
