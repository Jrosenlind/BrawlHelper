// Minimal proxy-server för Brawl Stars API
// Kör: node server.js
// Serverar både statiska filer och proxar API-anrop

const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;

// Read API key from config.env file if it exists
function loadApiKey() {
    try {
        const envPath = path.join(__dirname, 'config.env');
        const content = fs.readFileSync(envPath, 'utf-8');
        const match = content.match(/BRAWL_API_KEY=(.+)/);
        if (match && match[1].trim() && match[1].trim() !== 'SKRIV_DIN_NYCKEL_HÄR') {
            return match[1].trim();
        }
    } catch (e) {}
    return process.env.BRAWL_API_KEY || '';
}

const API_KEY = loadApiKey();

const MIME_TYPES = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'application/javascript',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
    '.json': 'application/json'
};

const server = http.createServer((req, res) => {
    // CORS headers
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET');

    // API proxy: /api/player/TAG
    if (req.url.startsWith('/api/player/')) {
        const tag = req.url.replace('/api/player/', '');

        if (!API_KEY) {
            res.writeHead(500, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'API-nyckel saknas. Starta servern med: BRAWL_API_KEY=din_nyckel node server.js' }));
            return;
        }

        const apiUrl = `https://api.brawlstars.com/v1/players/${tag}`;
        const options = {
            headers: { 'Authorization': `Bearer ${API_KEY}` }
        };

        https.get(apiUrl, options, (apiRes) => {
            let data = '';
            apiRes.on('data', chunk => data += chunk);
            apiRes.on('end', () => {
                res.writeHead(apiRes.statusCode, { 'Content-Type': 'application/json' });
                res.end(data);
            });
        }).on('error', (err) => {
            res.writeHead(500, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Kunde inte nå Brawl Stars API', details: err.message }));
        });
        return;
    }

    // API proxy: /api/clubs/search?name=...&minTrophies=...&minMembers=...
    if (req.url.startsWith('/api/clubs/search')) {
        if (!API_KEY) {
            res.writeHead(500, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'API-nyckel saknas.' }));
            return;
        }

        const params = new URL(req.url, `http://localhost:${PORT}`).searchParams;
        const name = params.get('name') || '';
        const minTrophies = parseInt(params.get('minTrophies')) || 0;
        const minMembers = parseInt(params.get('minMembers')) || 0;
        const maxMembers = parseInt(params.get('maxMembers')) || 100;
        const type = params.get('type') || '';

        let apiUrl = `https://api.brawlstars.com/v1/clubs?name=${encodeURIComponent(name)}&limit=50`;
        if (minTrophies > 0) apiUrl += `&minTrophies=${minTrophies}`;
        if (minMembers > 0) apiUrl += `&minMembers=${minMembers}`;
        if (maxMembers < 100) apiUrl += `&maxMembers=${maxMembers}`;
        if (type) apiUrl += `&type=${type}`;

        const options = { headers: { 'Authorization': `Bearer ${API_KEY}` } };

        https.get(apiUrl, options, (apiRes) => {
            let data = '';
            apiRes.on('data', chunk => data += chunk);
            apiRes.on('end', () => {
                res.writeHead(apiRes.statusCode, { 'Content-Type': 'application/json' });
                res.end(data);
            });
        }).on('error', (err) => {
            res.writeHead(500, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Kunde inte nå Brawl Stars API', details: err.message }));
        });
        return;
    }

    // API proxy: /api/rankings/prestige?country=global
    if (req.url.startsWith('/api/rankings/prestige')) {
        if (!API_KEY) {
            res.writeHead(500, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'API-nyckel saknas.' }));
            return;
        }

        const params = new URL(req.url, `http://localhost:${PORT}`).searchParams;
        const country = params.get('country') || 'global';
        const apiUrl = `https://api.brawlstars.com/v1/rankings/${encodeURIComponent(country)}/powerplay/players?limit=200`;
        const options = { headers: { 'Authorization': `Bearer ${API_KEY}` } };

        https.get(apiUrl, options, (apiRes) => {
            let data = '';
            apiRes.on('data', chunk => data += chunk);
            apiRes.on('end', () => {
                res.writeHead(apiRes.statusCode, { 'Content-Type': 'application/json' });
                res.end(data);
            });
        }).on('error', (err) => {
            res.writeHead(500, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Kunde inte nå API', details: err.message }));
        });
        return;
    }

    // API proxy: /api/rankings/players?country=global
    if (req.url.startsWith('/api/rankings/players')) {
        if (!API_KEY) {
            res.writeHead(500, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'API-nyckel saknas.' }));
            return;
        }

        const params = new URL(req.url, `http://localhost:${PORT}`).searchParams;
        const country = params.get('country') || 'global';
        const apiUrl = `https://api.brawlstars.com/v1/rankings/${encodeURIComponent(country)}/players?limit=200`;
        const options = { headers: { 'Authorization': `Bearer ${API_KEY}` } };

        https.get(apiUrl, options, (apiRes) => {
            let data = '';
            apiRes.on('data', chunk => data += chunk);
            apiRes.on('end', () => {
                res.writeHead(apiRes.statusCode, { 'Content-Type': 'application/json' });
                res.end(data);
            });
        }).on('error', (err) => {
            res.writeHead(500, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Kunde inte nå API', details: err.message }));
        });
        return;
    }

    // API proxy: /api/rankings/clubs?country=global
    if (req.url.startsWith('/api/rankings/clubs')) {
        if (!API_KEY) {
            res.writeHead(500, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'API-nyckel saknas.' }));
            return;
        }

        const params = new URL(req.url, `http://localhost:${PORT}`).searchParams;
        const country = params.get('country') || 'global';
        const apiUrl = `https://api.brawlstars.com/v1/rankings/${encodeURIComponent(country)}/clubs?limit=200`;
        const options = { headers: { 'Authorization': `Bearer ${API_KEY}` } };

        https.get(apiUrl, options, (apiRes) => {
            let data = '';
            apiRes.on('data', chunk => data += chunk);
            apiRes.on('end', () => {
                res.writeHead(apiRes.statusCode, { 'Content-Type': 'application/json' });
                res.end(data);
            });
        }).on('error', (err) => {
            res.writeHead(500, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Kunde inte nå API', details: err.message }));
        });
        return;
    }

    // API proxy: /api/rankings/brawlers?brawlerId=...&country=global
    if (req.url.startsWith('/api/rankings/brawlers')) {
        if (!API_KEY) {
            res.writeHead(500, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'API-nyckel saknas.' }));
            return;
        }

        const params = new URL(req.url, `http://localhost:${PORT}`).searchParams;
        const country = params.get('country') || 'global';
        const brawlerId = params.get('brawlerId') || '';

        if (!brawlerId) {
            res.writeHead(400, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'brawlerId krävs' }));
            return;
        }

        const apiUrl = `https://api.brawlstars.com/v1/rankings/${encodeURIComponent(country)}/brawlers/${encodeURIComponent(brawlerId)}?limit=200`;
        const options = { headers: { 'Authorization': `Bearer ${API_KEY}` } };

        https.get(apiUrl, options, (apiRes) => {
            let data = '';
            apiRes.on('data', chunk => data += chunk);
            apiRes.on('end', () => {
                res.writeHead(apiRes.statusCode, { 'Content-Type': 'application/json' });
                res.end(data);
            });
        }).on('error', (err) => {
            res.writeHead(500, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Kunde inte nå API', details: err.message }));
        });
        return;
    }

    // API proxy: /api/clubs/rankings (legacy)
    if (req.url.startsWith('/api/clubs/rankings')) {
        if (!API_KEY) {
            res.writeHead(500, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'API-nyckel saknas.' }));
            return;
        }

        const apiUrl = 'https://api.brawlstars.com/v1/rankings/global/clubs?limit=200';
        const options = { headers: { 'Authorization': `Bearer ${API_KEY}` } };

        https.get(apiUrl, options, (apiRes) => {
            let data = '';
            apiRes.on('data', chunk => data += chunk);
            apiRes.on('end', () => {
                res.writeHead(apiRes.statusCode, { 'Content-Type': 'application/json' });
                res.end(data);
            });
        }).on('error', (err) => {
            res.writeHead(500, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Kunde inte nå API', details: err.message }));
        });
        return;
    }

    // API proxy: /api/clubs/TAG (club details)
    if (req.url.startsWith('/api/clubs/') && !req.url.includes('search') && !req.url.includes('rankings')) {
        const tag = req.url.replace('/api/clubs/', '');
        if (!API_KEY) {
            res.writeHead(500, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'API-nyckel saknas.' }));
            return;
        }

        const apiUrl = `https://api.brawlstars.com/v1/clubs/${tag}`;
        const options = { headers: { 'Authorization': `Bearer ${API_KEY}` } };

        https.get(apiUrl, options, (apiRes) => {
            let data = '';
            apiRes.on('data', chunk => data += chunk);
            apiRes.on('end', () => {
                res.writeHead(apiRes.statusCode, { 'Content-Type': 'application/json' });
                res.end(data);
            });
        }).on('error', (err) => {
            res.writeHead(500, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Kunde inte nå API', details: err.message }));
        });
        return;
    }

    // Static file server
    let filePath = req.url === '/' ? '/index.html' : req.url;
    filePath = path.join(__dirname, filePath);

    const ext = path.extname(filePath);
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    fs.readFile(filePath, (err, content) => {
        if (err) {
            res.writeHead(404, { 'Content-Type': 'text/plain' });
            res.end('404 Not Found');
            return;
        }
        res.writeHead(200, { 'Content-Type': contentType });
        res.end(content);
    });
});

server.listen(PORT, () => {
    console.log(`BrawlHelper körs på http://localhost:${PORT}`);
    if (!API_KEY) {
        console.log('');
        console.log('OBS: Ingen BRAWL_API_KEY satt - statistik-sökning fungerar inte.');
        console.log('Skaffa en nyckel på https://developer.brawlstars.com');
        console.log('Starta sedan med: BRAWL_API_KEY=din_nyckel node server.js');
    }
});
