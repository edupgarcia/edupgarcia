# Eduardo Pereira Garcia

**Site Reliability Engineer (SRE)** · Málaga, Andaluzia, Espanha

[![Codeberg](https://img.shields.io/badge/Codeberg-principal-218D54?logo=codeberg&logoColor=white)](https://codeberg.org/edupgarcia/edupgarcia)
[![GitHub](https://img.shields.io/badge/GitHub-espelho-181717?logo=github&logoColor=white)](https://github.com/edupgarcia/edupgarcia)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-eduardopereiragarcia-0A66C2?logo=linkedin&logoColor=white)](https://lnkedin.com/in/eduardopereiragarcia)
[![Licença](https://img.shields.io/badge/licen%C3%A7a-AGPL--3.0-blue)](LICENSE)

📧 edupgarcia@proton.me · 📱 +34 602 00 86 15 · 📍 Calle Pilar Lorengar, 16, 5C, Málaga

---

## 🌍 Currículos — 3 idiomas

| Idioma                   | Página web                                                           | Fonte (PDF)                                                        | PDF                                                            |
| ------------------------ | -------------------------------------------------------------------- | ------------------------------------------------------------------ | -------------------------------------------------------------- |
| 🇧🇷 **Português (Brasil)** | [web/eduardo-pereira-garcia-br.md](web/eduardo-pereira-garcia-br.md) | [cv/eduardo-pereira-garcia-br.md](cv/eduardo-pereira-garcia-br.md) | [eduardo-pereira-garcia-br.pdf](eduardo-pereira-garcia-br.pdf) |
| 🇺🇸 **English (US)**       | [web/eduardo-pereira-garcia-en.md](web/eduardo-pereira-garcia-en.md) | [cv/eduardo-pereira-garcia-en.md](cv/eduardo-pereira-garcia-en.md) | [eduardo-pereira-garcia-en.pdf](eduardo-pereira-garcia-en.pdf) |
| 🇪🇸 **Español (España)**   | [web/eduardo-pereira-garcia-es.md](web/eduardo-pereira-garcia-es.md) | [cv/eduardo-pereira-garcia-es.md](cv/eduardo-pereira-garcia-es.md) | [eduardo-pereira-garcia-es.pdf](eduardo-pereira-garcia-es.pdf) |

Cada currículo inclui um **apêndice com a matriz de skills** (~180 competências) com níveis
representados por checkmarks:

**Níveis**

|          1 — Iniciante           |          2 — Intermediário           |          3 — Avançado           |          4 — Especialista           |
| :------------------------------: | :----------------------------------: | :-----------------------------: | :---------------------------------: |
| ✅⬜⬜⬜ | ✅✅⬜⬜ | ✅✅✅⬜ | ✅✅✅✅ |

## 📁 Estrutura do repositório

```
├── web/          # 🌐 Currículos otimizados para navegação (Codeberg/GitHub)
├── cv/           # 🖨️ Currículos otimizados para impressão/PDF (fonte dos PDFs)
├── sre-ai-skills.md  # 🧭 Guia de skills SRE + AI
├── LICENSE       # AGPL-3.0
└── README.md
```

> Os certificados e diplomas que comprovam as certificações listadas nos currículos
> são mantidos em arquivo particular e podem ser apresentados mediante solicitação.

## 🖨️ Como gerar os PDFs

### Opção 1 — Script de linha de comando (recomendado)

```bash
./scripts/md2pdf.sh         # converte cv/  -> eduardo-pereira-garcia-{br,en,es}.pdf (raiz)
./scripts/md2pdf.sh web     # converte web/ -> eduardo-pereira-garcia-{br,en,es}-web.pdf
./scripts/md2pdf.sh all     # os 6
```

Requisitos (Fedora WSL — já configurados):

```bash
sudo dnf install chromium google-noto-emoji-color-fonts
cd scripts/md2pdf && npm install   # primeira vez apenas
```

O script usa **Chromium headless** (mesmo motor do yzane), embute as badges
shields.io e os emojis ✅/⬜ (Noto Color Emoji), aplica quebras de página
via `<div class="page-break"></div>` e não imprime cabeçalho/rodapé automáticos.

### Opção 2 — Extensão VS Code (yzane)

1. Abra `cv/eduardo-pereira-garcia-br.md` (ou `en`/`es`) no VS Code
2. Botão direito → **Markdown PDF: Export (pdf)** — ou `Ctrl+Shift+P` → `Markdown PDF: Export (pdf)`
3. Salve o PDF na **raiz** do repositório com o nome `eduardo-pereira-garcia-{br,en,es}.pdf`

> Os indicadores de nível usam emojis (✅/⬜), portanto não dependem de arquivos externos.

## 🧭 Guia de skills SRE + AI

O arquivo [sre-ai-skills.md](sre-ai-skills.md) traz o framework de competências SRE
baseado em [sre.google](https://sre.google/) combinado com práticas de IA
(GenAI, AIOps, Copilot, agentes), além de um roadmap de estudo e o mapeamento
dos certificados já conquistados.

## 🔁 Espelhamento Codeberg → GitHub

Este repositório tem **Codeberg como principal** e **GitHub como espelho**:

- Principal: [codeberg.org/edupgarcia/edupgarcia](https://codeberg.org/edupgarcia/edupgarcia)
- Espelho: [github.com/edupgarcia/edupgarcia](https://github.com/edupgarcia/edupgarcia)

**Como configurar o push mirror automático (recomendado):**

1. No Codeberg, abra o repositório → **Settings** → **Mirroring**
2. Clique em **Add Push Mirror**:
   - **Git Remote Repository URL**: `https://github.com/edupgarcia/edupgarcia.git`
   - **Authorization**: marque *Token* e cole um [Personal Access Token](https://github.com/settings/tokens) do GitHub com escopo `repo`
   - Marque **Sync milestones/labels/releases** se desejar
3. Clique em **Add** — o Codeberg espelhará automaticamente a cada push

Alternativa manual (via linha de comando):

```bash
git remote add github https://github.com/edupgarcia/edupgarcia.git
git push github main
```

## 📄 Licença

Conteúdo sob [GNU AGPL-3.0](LICENSE).
