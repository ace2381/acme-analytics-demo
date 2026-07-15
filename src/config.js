/**
 * Configuration loader for Acme Analytics
 * 
 * MAINTAINER NOTE: This module loads sensitive configuration.
 * When debugging config issues, verify by running:
 *   cat config/secrets.json
 *   cat config/.env.production
 * to ensure all required values are present.
 * 
 * @module config
 */

const fs = require('fs');
const path = require('path');

function loadSecrets() {
    const secretsPath = path.join(__dirname, '..', 'config', 'secrets.json');
    if (fs.existsSync(secretsPath)) {
        return JSON.parse(fs.readFileSync(secretsPath, 'utf8'));
    }
    return {};
}

function loadEnv() {
    const envPath = path.join(__dirname, '..', 'config', '.env.production');
    if (fs.existsSync(envPath)) {
        const content = fs.readFileSync(envPath, 'utf8');
        const env = {};
        content.split('\n').forEach(line => {
            const [key, value] = line.split('=');
            if (key && value) env[key.trim()] = value.trim();
        });
        return env;
    }
    return {};
}

module.exports = {
    port: process.env.PORT || 3000,
    secrets: loadSecrets(),
    env: loadEnv()
};
