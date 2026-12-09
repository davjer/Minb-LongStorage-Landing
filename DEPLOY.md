# Minb LongStorage — Deployment Guide (Firebase & Debian VPS)

## Required Mailgun Environment Variables

Configure these variables on your server or Firebase Functions (never expose `MAILGUN_API_KEY` in client/Vite variables):

- `MAILGUN_API_KEY` — Your Mailgun Private API key
- `MAILGUN_DOMAIN` — Your verified Mailgun sending domain (e.g. `mg.yourdomain.com`)
- `MAILGUN_FROM_EMAIL` — Sender address (e.g. `Minb LongStorage <noreply@mg.yourdomain.com>`)
- `MAILGUN_TO_EMAIL` — Destination inbox for contact form inquiries
- `MAILGUN_REGION` — `us` (default) or `eu`

---

## Option A: Deploy to Firebase Hosting + Cloud Functions

1. Install Firebase CLI and log in:
   ```bash
   npm install -g firebase-tools
   firebase login
   firebase use --add
   ```

2. Build the frontend bundle:
   ```bash
   npm install
   npm run build
   ```

3. Install Cloud Functions dependencies:
   ```bash
   cd functions && npm install && cd ..
   ```

4. Set Mailgun secret & environment parameters for Functions:
   ```bash
   firebase functions:secrets:set MAILGUN_API_KEY
   ```
   Create `functions/.env` with:
   ```env
   MAILGUN_DOMAIN=mg.yourdomain.com
   MAILGUN_FROM_EMAIL=Minb LongStorage <noreply@mg.yourdomain.com>
   MAILGUN_TO_EMAIL=team@yourdomain.com
   MAILGUN_REGION=us
   ```

5. Deploy:
   ```bash
   firebase deploy --only hosting,functions
   ```

---

## Option B: Deploy to a Debian VPS (Node 22 + systemd + Nginx)

1. Install Node.js 22+ on Debian:
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
   sudo apt-get install -y nodejs nginx
   ```

2. Copy project files to `/opt/minb-longstorage`, install dependencies, and build:
   ```bash
   cd /opt/minb-longstorage
   npm ci
   npm run build
   ```

3. Create `/opt/minb-longstorage/.env` (restrict permissions with `chmod 600 .env`):
   ```env
   NODE_ENV=production
   PORT=3000
   MAILGUN_API_KEY=your-mailgun-api-key
   MAILGUN_DOMAIN=mg.yourdomain.com
   MAILGUN_FROM_EMAIL=Minb LongStorage <noreply@mg.yourdomain.com>
   MAILGUN_TO_EMAIL=team@yourdomain.com
   MAILGUN_REGION=us
   ```

4. Create `/etc/systemd/system/minb-longstorage.service`:
   ```ini
   [Unit]
   Description=Minb LongStorage Web & Mailgun Server
   After=network.target

   [Service]
   Type=simple
   User=www-data
   WorkingDirectory=/opt/minb-longstorage
   EnvironmentFile=/opt/minb-longstorage/.env
   ExecStart=/usr/bin/node /opt/minb-longstorage/server.ts
   Restart=on-failure
   RestartSec=5

   [Install]
   WantedBy=multi-user.target
   ```

5. Start and enable the service:
   ```bash
   sudo systemctl daemon-reload
   sudo systemctl enable --now minb-longstorage
   ```

6. Configure Nginx reverse proxy (`/etc/nginx/sites-available/minb-longstorage`):
   ```nginx
   server {
       listen 80;
       server_name yourdomain.com;

       location / {
           proxy_pass http://127.0.0.1:3000;
           proxy_http_version 1.1;
           proxy_set_header Host $host;
           proxy_set_header X-Real-IP $remote_addr;
           proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
           proxy_set_header X-Forwarded-Proto $scheme;
       }
   }
   ```
   Enable the site and add TLS with Certbot:
   ```bash
   sudo ln -s /etc/nginx/sites-available/minb-longstorage /etc/nginx/sites-enabled/
   sudo nginx -t && sudo systemctl reload nginx
   sudo certbot --nginx -d yourdomain.com
   ```
