# Guía de Instalación y Despliegue en Debian (Apache + PM2) — Minb LongStorage

Esta guía explica paso a paso cómo instalar, compilar y ejecutar **Minb LongStorage** en un servidor **Debian 12 (Bookworm)** o superior usando **PM2** para gestionar Node.js y **Apache2** como proxy inverso con HTTPS.

---

## 1. Requisitos del Servidor

- VPS con **Debian 12** (o Debian 11+) y acceso `sudo`
- Dominio apuntando a la IP del servidor (registro `A`)
- Cuenta de **Mailgun** con dominio verificado y API Key privada

---

## 2. Instalar Node.js 22, PM2 y Apache2

```bash
sudo apt-get update && sudo apt-get upgrade -y
sudo apt-get install -y curl git apache2 ca-certificates gnupg

# Instalar Node.js 22 LTS (NodeSource)
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt-get install -y nodejs

# Instalar PM2 globalmente
sudo npm install -g pm2

# Verificar versiones (Node debe ser v22.18.0 o superior)
node -v
pm2 -v
apache2 -v
```

Habilitar los módulos necesarios de Apache2 para proxy inverso y cabeceras:

```bash
sudo a2enmod proxy proxy_http headers rewrite ssl
sudo systemctl reload apache2
```

---

## 3. Subir el Proyecto al Servidor

Crea la carpeta del proyecto (por ejemplo en `/var/www/minb-longstorage` o `/opt/minb-longstorage`):

```bash
sudo mkdir -p /var/www/minb-longstorage
sudo chown -R $USER:$USER /var/www/minb-longstorage
```

Ejemplo copiando desde tu equipo local con `rsync` (sin `node_modules`, `dist` ni `.env`):

```bash
rsync -avz --exclude node_modules --exclude dist --exclude .env ./ usuario@TU_IP_VPS:/var/www/minb-longstorage/
```

---

## 4. Instalar Dependencias y Compilar el Frontend

En el servidor Debian:

```bash
cd /var/www/minb-longstorage
npm ci
npm run build
```

Esto genera la carpeta `/var/www/minb-longstorage/dist` lista para producción.

---

## 5. Configurar Variables de Entorno (`.env`)

Crea el archivo `/var/www/minb-longstorage/.env`:

```bash
nano /var/www/minb-longstorage/.env
```

Completa con tus datos reales de Mailgun:

```env
NODE_ENV=production
PORT=3000

MAILGUN_API_KEY=key-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
MAILGUN_DOMAIN=mg.tudominio.com
MAILGUN_FROM_EMAIL=Minb LongStorage <noreply@mg.tudominio.com>
MAILGUN_TO_EMAIL=contacto@tudominio.com
MAILGUN_REGION=us
```

> Si usas la región europea de Mailgun, cambia `MAILGUN_REGION=eu`.

Protege el archivo `.env` para que solo el propietario pueda leerlo:

```bash
chmod 600 /var/www/minb-longstorage/.env
```

---

## 6. Iniciar y Persistir la Aplicación con PM2

El proyecto ya incluye `ecosystem.config.cjs` configurado para ejecutar `server.ts` con Node 22.

```bash
cd /var/www/minb-longstorage
pm2 start ecosystem.config.cjs
```

Verifica el estado y prueba el endpoint local de salud:

```bash
pm2 status
curl -s http://127.0.0.1:3000/api/health
```

Debe responder:

```json
{"status":"ok","service":"minb-longstorage"}
```

Configura PM2 para que arranque automáticamente si el VPS se reinicia:

```bash
pm2 save
pm2 startup
```

> Ejecuta el comando `sudo env PATH=...` que `pm2 startup` te mostrará en pantalla y luego vuelve a ejecutar `pm2 save`.

Comandos útiles de PM2:

```bash
pm2 logs minb-longstorage      # Ver logs en tiempo real
pm2 restart minb-longstorage   # Reiniciar servidor
```

---

## 7. Configurar VirtualHost en Apache2

Crea el archivo `/etc/apache2/sites-available/minb-longstorage.conf` (reemplaza `tudominio.com` por tu dominio):

```bash
sudo tee /etc/apache2/sites-available/minb-longstorage.conf > /dev/null <<'EOF'
<VirtualHost *:80>
    ServerName tudominio.com
    ServerAlias www.tudominio.com

    ProxyPreserveHost On
    ProxyRequests Off

    RequestHeader set X-Forwarded-Proto expr=%{REQUEST_SCHEME}

    ProxyPass / http://127.0.0.1:3000/
    ProxyPassReverse / http://127.0.0.1:3000/

    ErrorLog ${APACHE_LOG_DIR}/minb-longstorage-error.log
    CustomLog ${APACHE_LOG_DIR}/minb-longstorage-access.log combined
</VirtualHost>
EOF
```

Activa el sitio, verifica la sintaxis y recarga Apache2:

```bash
sudo a2ensite minb-longstorage.conf
sudo a2dissite 000-default.conf
sudo apache2ctl configtest
sudo systemctl reload apache2
```

---

## 8. Activar HTTPS con Certbot (Let's Encrypt) y Firewall

```bash
sudo apt-get install -y certbot python3-certbot-apache
sudo certbot --apache -d tudominio.com -d www.tudominio.com
```

Si usas `ufw`, permite únicamente SSH y Apache (dejando el puerto `3000` cerrado hacia el exterior):

```bash
sudo ufw allow OpenSSH
sudo ufw allow 'Apache Full'
sudo ufw enable
```

---

## 9. Actualizar la Aplicación en el Futuro

```bash
cd /var/www/minb-longstorage
npm ci
npm run build
pm2 restart minb-longstorage
```
