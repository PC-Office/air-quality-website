# Air Quality Website Deployment

This project is a Node/Express app. The backend in `server/index.js` serves the static frontend from `public/` and proxies AQI data from `air.cnemc.cn:18007`.

## 1. Upload Files

Upload the whole `air-quality-website` directory to your server, for example:

```bash
/opt/air-quality-website
```

You do not need to upload `server/node_modules`; install dependencies on the server instead.

## 2. Install Node.js

Use Node.js 18 or newer.

```bash
node -v
npm -v
```

## 3. Install Dependencies

```bash
cd /opt/air-quality-website/server
npm ci
```

If `npm ci` fails because the lock file is out of sync, use:

```bash
npm install
```

## 4. Run Locally On The Server

Default port is `4000`:

```bash
npm start
```

Custom port:

```bash
PORT=8080 npm start
```

Open:

```text
http://YOUR_SERVER_IP:4000
```

Health check:

```text
http://YOUR_SERVER_IP:4000/api/health
```

## 5. Run With PM2

Install PM2:

```bash
npm install -g pm2
```

Start the app:

```bash
cd /opt/air-quality-website/server
pm2 start index.js --name air-quality-website
pm2 save
pm2 startup
```

If you want a custom port with PM2:

```bash
PORT=8080 pm2 start index.js --name air-quality-website
pm2 save
```

Useful PM2 commands:

```bash
pm2 status
pm2 logs air-quality-website
pm2 restart air-quality-website
pm2 stop air-quality-website
```

## 6. Optional Nginx Reverse Proxy

Example for domain `example.com` with the Node app running on port `4000`:

```nginx
server {
    listen 80;
    server_name example.com;

    location / {
        proxy_pass http://127.0.0.1:4000;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

Reload Nginx:

```bash
sudo nginx -t
sudo systemctl reload nginx
```

## 7. Firewall And Network Checks

Open the app port if you access it directly:

```bash
sudo ufw allow 4000/tcp
```

The server must be able to reach the CNEMC data source:

```bash
curl -k "https://air.cnemc.cn:18007/CityData/GetAllCityRealTimeAQIModels"
```

If this request fails, the site can still open, but AQI data will not load.

