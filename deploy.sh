#!/bin/bash
# ===========================================================
# 🚀 Script de reconstrucción y despliegue limpio de jasu-front
# Autor: Luis (adaptado automáticamente)
# Fecha: $(date +"%Y-%m-%d")
# ===========================================================

APP_NAME="jasu-front"
PORT=3000
APP_DIR="/root/jasu-app"

echo "🔧 Iniciando proceso de despliegue limpio para $APP_NAME ..."
cd "$APP_DIR" || { echo "❌ No se encontró el directorio $APP_DIR"; exit 1; }

# ===========================================================
# 1️⃣ Crear o actualizar .dockerignore
# ===========================================================
echo "🧱 Generando archivo .dockerignore ..."
cat > .dockerignore <<'EOF'
node_modules
.next
.git
.gitignore
Dockerfile
docker-compose.yml
npm-debug.log*
yarn-error.log*
EOF

# ===========================================================
# 2️⃣ Limpiar artefactos locales (sin borrar código)
# ===========================================================
echo "🧹 Limpiando artefactos locales..."
rm -rf .next node_modules

# ===========================================================
# 3️⃣ Reconstruir la imagen SIN caché
# ===========================================================
echo "📦 Construyendo imagen Docker sin caché..."
docker build --pull --no-cache -t $APP_NAME:latest .

if [ $? -ne 0 ]; then
  echo "❌ Error durante la construcción de la imagen."
  exit 1
fi

# ===========================================================
# 4️⃣ Reiniciar el contenedor con la nueva imagen
# ===========================================================
echo "🔁 Reiniciando contenedor..."
docker stop $APP_NAME 2>/dev/null || true
docker rm $APP_NAME 2>/dev/null || true

docker run -d --name $APP_NAME -p $PORT:$PORT -e NODE_ENV=production $APP_NAME:latest

if [ $? -ne 0 ]; then
  echo "❌ Error al ejecutar el contenedor."
  exit 1
fi

# ===========================================================
# 5️⃣ Verificación rápida de respuesta
# ===========================================================
echo "🔍 Verificando respuesta HTTP..."
sleep 5
curl -s "http://127.0.0.1:$PORT/?_ts=$(date +%s)" | head -n 20

if [ $? -eq 0 ]; then
  echo "✅ Despliegue completado correctamente."
  echo "🌐 La aplicación está disponible en: http://$(hostname -I | awk '{print $1}'):$PORT"
else
  echo "⚠️ No se pudo verificar la respuesta HTTP. Revisa los logs con:"
  echo "   docker logs $APP_NAME"
fi
echo "🧽 Limpiando imágenes antiguas..."
docker image prune -f >/dev/null 2>&1

