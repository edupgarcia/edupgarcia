#!/usr/bin/env bash
# md2pdf — converte os currículos .md em PDF (Chromium headless)
#
# Uso:
#   ./scripts/md2pdf.sh         # converte cv/  -> PDFs na raiz (padrão)
#   ./scripts/md2pdf.sh cv      # idem
#   ./scripts/md2pdf.sh web     # converte web/ -> PDFs com sufixo -web.pdf na raiz
#   ./scripts/md2pdf.sh all     # cv/ + web/
#
# Requisitos (Fedora WSL): sudo dnf install chromium google-noto-emoji-color-fonts
# Primeira vez:              cd scripts/md2pdf && npm install
set -euo pipefail
cd "$(dirname "$0")/.."
exec node scripts/md2pdf/convert.js "${1:-cv}"
