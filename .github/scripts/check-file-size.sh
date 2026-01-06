#!/bin/bash

echo "🔍 Verificando tamaños de archivo (Máx 2MB)..."

FOUND=$(find . -type f \( -name "*.jpg" -o -name "*.png" -o -name "*.webp" \) -size +2M)

if [ -n "$FOUND" ]; then
  echo "❌ Error: Se encontraron archivos que superan los 2MB:"
  echo "$FOUND"
  exit 1
else
  echo "✅ Todas las imágenes cumplen el límite de tamaño."
  exit 0
fi