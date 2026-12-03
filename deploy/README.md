# Deploying on Ubuntu with PM2 + Nginx

## One-time server setup

```bash
# Node 22 LTS (Next 16 needs >= 20.9), git, nginx
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt-get install -y nodejs git nginx
sudo npm install -g pm2

# Code
sudo mkdir -p /var/www && sudo chown $USER:$USER /var/www
cd /var/www
git clone <repo-url> aripra-revamp
cd aripra-revamp

# Env vars — .env* is gitignored, so create it on the server from the sample
cp .env.example .env.production   # then edit: nano .env.production

# First build + start
bash scripts/deploy.sh

# Start PM2 on boot: run the sudo command this prints
pm2 startup systemd
pm2 save

# Nginx + HTTPS
sudo cp deploy/nginx.conf.example /etc/nginx/sites-available/aripra
sudo sed -i 's/example.com/yourdomain.com/g' /etc/nginx/sites-available/aripra
sudo ln -s /etc/nginx/sites-available/aripra /etc/nginx/sites-enabled/
sudo rm -f /etc/nginx/sites-enabled/default
sudo nginx -t && sudo systemctl reload nginx
sudo apt-get install -y certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
```

## Deploying an update

```bash
cd /var/www/aripra-revamp
bash scripts/deploy.sh
```

## Staging (same server)

A second copy of the site at `staging.yourdomain.com`, for checking changes before they go live. It has its own folder, PM2 process (`aripra-staging`) and port (3001), so it never touches production. Nginx puts it behind a password and marks it `noindex`.

**Production is untouched by this.** `bash scripts/deploy.sh` with no variables still deploys production exactly as before. The script refuses to run if `APP` and `CONFIG` don't match, or if the PM2 process already runs from a different folder.

### One-time setup

```bash
# 1. DNS: add an A record for staging.yourdomain.com pointing to this server's IP.

# 2. Code: a separate clone
cd /var/www
git clone <repo-url> aripra-staging
cd aripra-staging
git checkout main               # or the branch you want to test

# 3. Env vars
cp .env.example .env.production && nano .env.production
#   NEXT_PUBLIC_SITE_URL=https://staging.yourdomain.com
#   NEXT_PUBLIC_GTM_ID=          ← keep EMPTY so test visits stay out of analytics

# 4. First build + start
APP=aripra-staging CONFIG=ecosystem.staging.config.cjs bash scripts/deploy.sh

# 5. Nginx, password and HTTPS (details at the top of the file)
sudo apt-get install -y apache2-utils
sudo htpasswd -c /etc/nginx/.htpasswd-staging aripra
sudo cp deploy/nginx.staging.conf.example /etc/nginx/sites-available/aripra-staging
sudo sed -i 's/staging.example.com/staging.yourdomain.com/g' /etc/nginx/sites-available/aripra-staging
sudo ln -s /etc/nginx/sites-available/aripra-staging /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
sudo certbot --nginx -d staging.yourdomain.com
```

### Deploying an update to staging

```bash
cd /var/www/aripra-staging
git checkout <branch>           # only if switching branches
APP=aripra-staging CONFIG=ecosystem.staging.config.cjs bash scripts/deploy.sh
```

### Notes

- Two apps use about twice the memory. On a 1 GB server add the swap file below, and don't build staging and production at the same time.
- Staging's `robots.txt` (`User-agent: *` / `Disallow: /`) comes from Nginx, not the app, and has no password, so crawlers can read it. If staging's Nginx site was set up before this was added, copy the `location = /robots.txt` block from `deploy/nginx.staging.conf.example` into `/etc/nginx/sites-available/aripra-staging`, then run `sudo nginx -t && sudo systemctl reload nginx`. Check it with `curl https://staging.yourdomain.com/robots.txt`.
- `pm2 status` should list both `aripra-revamp` (3000) and `aripra-staging` (3001). Logs: `pm2 logs aripra-staging`.

## Useful PM2 commands

| Command | What it does |
| --- | --- |
| `pm2 status` | List processes |
| `pm2 logs aripra-revamp` | Tail logs |
| `pm2 restart aripra-revamp` | Hard restart |
| `pm2 monit` | Live CPU / memory |
| `pm2 install pm2-logrotate` | Stop logs filling the disk |

## Notes

- The app listens on `127.0.0.1:3000` only; Nginx is the public entry point. Change the port in [`ecosystem.config.cjs`](../ecosystem.config.cjs) and the `upstream` in the Nginx file together.
- `ecosystem.config.cjs` must keep the `.cjs` extension because `package.json` sets `"type": "module"`.
- Small server (1 GB RAM)? `next build` can run out of memory — add swap:
  `sudo fallocate -l 2G /swapfile && sudo chmod 600 /swapfile && sudo mkswap /swapfile && sudo swapon /swapfile`
