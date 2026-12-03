// PM2 process file for the STAGING copy (same server as production).
// Must stay .cjs: package.json sets "type": "module".
//
//   APP=aripra-staging CONFIG=ecosystem.staging.config.cjs bash scripts/deploy.sh
//
// See "Staging" in deploy/README.md for the full setup.

module.exports = {
  apps: [
    {
      name: "aripra-staging",
      cwd: __dirname,
      script: "node_modules/next/dist/bin/next",
      args: "start",
      exec_mode: "fork",
      instances: 1,
      autorestart: true,
      max_memory_restart: "600M",
      kill_timeout: 5000,
      time: true, // timestamp log lines
      env: {
        NODE_ENV: "production",
        PORT: 3001,
        HOSTNAME: "127.0.0.1", // only reachable through Nginx
      },
    },
  ],
};
