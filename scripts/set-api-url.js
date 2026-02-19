#!/usr/bin/env node
/**
 * Визначає локальну IPv4-адресу цього комп'ютера і оновлює .env
 * для EXPO_PUBLIC_API_URL (порт 4200, шлях /api).
 * Запуск: npm run set-api-url
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const ENV_PATH = path.join(__dirname, '..', '.env');
const PORT = 4200;
const API_PATH = '/api';

function getLocalIP() {
  // 1. Спробувати через os.networkInterfaces()
  try {
    const os = require('os');
    const nets = os.networkInterfaces();
    for (const name of Object.keys(nets)) {
      for (const net of nets[name]) {
        if (net.family === 'IPv4' && !net.internal) {
          return net.address;
        }
      }
    }
  } catch (_) {
    // ignore
  }

  // 2. macOS: ipconfig getifaddr en0 / en1
  try {
    const ifaces = ['en0', 'en1', 'en2'];
    for (const iface of ifaces) {
      try {
        const ip = execSync(`ipconfig getifaddr ${iface}`, { encoding: 'utf8' }).trim();
        if (ip) return ip;
      } catch (_) {
        // next iface
      }
    }
  } catch (_) {
    // ignore
  }

  // 3. Linux: hostname -I
  try {
    const out = execSync('hostname -I 2>/dev/null', { encoding: 'utf8' }).trim();
    const first = out.split(/\s+/)[0];
    if (first) return first;
  } catch (_) {
    // ignore
  }

  return null;
}

function main() {
  const ip = getLocalIP();
  if (!ip) {
    console.warn('Не вдалося визначити локальний IP. Залишаю .env без змін.');
    process.exit(1);
  }

  const apiUrl = `http://${ip}:${PORT}${API_PATH}`;
  console.log('Локальний IP:', ip);
  console.log('EXPO_PUBLIC_API_URL:', apiUrl);

  let content = '';
  const newLine = `EXPO_PUBLIC_API_URL=${apiUrl}`;
  if (fs.existsSync(ENV_PATH)) {
    content = fs.readFileSync(ENV_PATH, 'utf8');
    if (content.includes('EXPO_PUBLIC_API_URL=')) {
      content = content.replace(/EXPO_PUBLIC_API_URL=.*/m, newLine);
    } else {
      content = content.trimEnd() + (content.endsWith('\n') ? '' : '\n') + newLine + '\n';
    }
  } else {
    content = newLine + '\n';
  }

  fs.writeFileSync(ENV_PATH, content, 'utf8');
  console.log('Оновлено', ENV_PATH);
}

main();
