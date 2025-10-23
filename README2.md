# 🚀 Guía de Recuperación y Despliegue - jasu-front

## 📋 Información del Proyecto
- **Aplicación**: jasu-front (Next.js)
- **Versión actual**: 1.0.26
- **Puerto**: 3000
- **Host actual**: http://138.68.234.110:32641/

## ⚠️ Problemas Comunes y Soluciones

### Problema: Disco lleno al 100%
**Síntomas**: 
- `docker system prune` ejecutado
- Imágenes Docker eliminadas
- Error: `No such image: jasu-front:v1.0.26`

**Solución**: Reconstruir y redesplegar

## 🔧 Pasos de Recuperación

### 1. Verificar Estado Actual
```bash
# Verificar imágenes Docker disponibles
docker images

# Verificar contenedores
docker ps -a

# Verificar estado de Kubernetes
kubectl get pods
kubectl get deployments
kubectl get services
```

### 2. Reconstruir la Imagen Docker
```bash
# Navegar al directorio del proyecto
cd /root/jasu-app

# Construir la imagen
docker build -t jasu-front .

# Verificar que se construyó correctamente
docker images | grep jasu-front
```

### 3. Crear Versión Específica
```bash
# Crear tag de versión específica desde latest
docker tag jasu-front:latest jasu-front:v1.0.26

# Verificar que se creó
docker images | grep jasu-front
```

### 4. Preparar para Registry
```bash
# Taggear para DigitalOcean registry
docker image tag jasu-front:v1.0.26 registry.digitalocean.com/bluepixel/jasu-front:v1.0.26

# Verificar tags
docker images | grep registry.digitalocean.com
```

### 5. Subir al Registry
```bash
# Subir imagen al registry
docker image push registry.digitalocean.com/bluepixel/jasu-front:v1.0.26
```

### 6. Redesplegar en Kubernetes
```bash
# Aplicar deployment
kubectl apply -f deploy.yaml

# Verificar que el pod se está creando
kubectl get pods -w

# Verificar deployment
kubectl get deployments
```

### 7. Exponer el Servicio
```bash
# Exponer servicio NodePort
kubectl expose deployment/jasu-front --type="NodePort" --port 3000

# Verificar servicio
kubectl get services
```

### 8. Verificar Acceso
```bash
# Obtener IP del nodo
kubectl get nodes -o wide

# Obtener puerto NodePort
kubectl get service jasu-front -o yaml

# Probar acceso
curl <NODE_IP>:<NodePort>
```

## 🚨 Soluciones Alternativas Rápidas

### Opción A: Despliegue Directo con Docker
```bash
# Ejecutar directamente sin Kubernetes
docker run -d --name jasu-front -p 3000:3000 jasu-front:v1.0.26

# Verificar que funciona
docker ps
curl http://localhost:3000
```

### Opción B: Usar PM2 (Más Simple)
```bash
# Instalar dependencias
npm install

# Construir aplicación
npm run build

# Desplegar con PM2
pm2 start ecosystem.config.js

# Verificar estado
pm2 status
pm2 logs jasu-app
```

### Opción C: Modificar deploy.yaml para Imagen Local
```bash
# Editar deploy.yaml
# Cambiar la línea:
# image: registry.digitalocean.com/bluepixel/jasu-front:v1.0.26
# Por:
# image: jasu-front:v1.0.26

# Aplicar cambios
kubectl apply -f deploy.yaml
```

## 🛠️ Comandos de Mantenimiento

### Limpieza de Docker
```bash
# Limpiar contenedores no utilizados
docker container prune

# Limpiar imágenes no utilizadas
docker image prune

# Limpiar todo (¡CUIDADO!)
docker system prune

# Limpiar solo volúmenes
docker volume prune
```

### Monitoreo de Disco
```bash
# Verificar uso de disco
df -h

# Verificar uso de Docker
docker system df

# Limpiar logs antiguos
journalctl --vacuum-time=7d
```

### Configuración de Logs de Docker
```bash
# Editar configuración de Docker
sudo nano /etc/docker/daemon.json

# Agregar configuración de rotación de logs:
{
  "log-driver": "json-file",
  "log-opts": {
    "max-size": "10m",
    "max-file": "3"
  }
}

# Reiniciar Docker
sudo systemctl restart docker
```

## 🔍 Troubleshooting

### Error: "No such image"
```bash
# Solución: Reconstruir imagen
docker build -t jasu-front .
docker tag jasu-front:latest jasu-front:v1.0.26
```

### Error: "ImagePullBackOff"
```bash
# Verificar credenciales del registry
docker login registry.digitalocean.com

# Verificar que la imagen existe en el registry
docker pull registry.digitalocean.com/bluepixel/jasu-front:v1.0.26
```

### Error: "CrashLoopBackOff"
```bash
# Verificar logs del pod
kubectl logs <pod-name>

# Verificar descripción del pod
kubectl describe pod <pod-name>
```

### Error: "Port already in use"
```bash
# Verificar qué está usando el puerto
netstat -tulpn | grep :3000

# Detener proceso conflictivo
docker stop <container-name>
# o
kill -9 <process-id>
```

## 📊 Monitoreo y Logs

### Ver Logs de la Aplicación
```bash
# Logs de Docker
docker logs jasu-front

# Logs de Kubernetes
kubectl logs deployment/jasu-front

# Logs de PM2
pm2 logs jasu-app
```

### Verificar Estado de la Aplicación
```bash
# Health check
curl http://localhost:3000/api/health

# Verificar respuesta HTTP
curl -I http://localhost:3000
```

## 🔄 Script de Recuperación Automática

Crear archivo `recover.sh`:
```bash
#!/bin/bash
echo "🔄 Iniciando recuperación de jasu-front..."

# Verificar si estamos en el directorio correcto
if [ ! -f "package.json" ]; then
    echo "❌ No se encontró package.json. Navega al directorio del proyecto."
    exit 1
fi

# Reconstruir imagen
echo "📦 Reconstruyendo imagen Docker..."
docker build -t jasu-front .

# Crear versión específica
echo "🏷️ Creando versión específica..."
docker tag jasu-front:latest jasu-front:v1.0.26

# Desplegar con Docker (opción rápida)
echo "🚀 Desplegando con Docker..."
docker stop jasu-front 2>/dev/null || true
docker rm jasu-front 2>/dev/null || true
docker run -d --name jasu-front -p 3000:3000 jasu-front:v1.0.26

# Verificar que funciona
echo "✅ Verificando despliegue..."
sleep 5
if curl -s http://localhost:3000 > /dev/null; then
    echo "🎉 ¡Aplicación recuperada exitosamente!"
    echo "🌐 Accede en: http://localhost:3000"
else
    echo "❌ Error al verificar la aplicación"
    docker logs jasu-front
fi
```

### Usar el Script
```bash
# Hacer ejecutable
chmod +x recover.sh

# Ejecutar recuperación
./recover.sh
```

## 📞 Contacto y Soporte

Si encuentras problemas:
1. Verificar logs con los comandos de troubleshooting
2. Revisar uso de disco: `df -h`
3. Verificar estado de servicios: `systemctl status docker`
4. Consultar documentación original en README.md

---
**Última actualización**: $(date)
**Versión del documento**: 1.0

