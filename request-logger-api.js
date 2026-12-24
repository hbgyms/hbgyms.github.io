
import http from 'node:http';


const CONFIG = {
    port: 9000,
    host: '0.0.0.0',
    maxBodyBytes: 1024 * 1024
};

function getClientIp(req, socket) {
    const forwarded = req.headers['x-forwarded-for'];
    const realIp = req.headers['x-real-ip'];

    if (forwarded) {
        const firstIp = String(forwarded).split(',')[0].trim();
        if (firstIp) return firstIp;
    }

    if (realIp) return String(realIp).trim();

    return socket.remoteAddress || req.socket?.remoteAddress || 'unknown';
}

function formatTime(date) {
    return date.toISOString();
}

function readRequestBody(req) {
    return new Promise((resolve, reject) => {
        const chunks = [];
        let size = 0;
        let truncated = false;

        req.on('data', chunk => {
            size += chunk.length;

            if (size > CONFIG.maxBodyBytes) {
                truncated = true;
                req.destroy();
                return;
            }

            chunks.push(chunk);
        });

        req.on('end', () => {
            const body = Buffer.concat(chunks);
            resolve({ body, truncated });
        });

        req.on('error', reject);
    });
}

function parseQuery(url) {
    const queryIndex = url.indexOf('?');
    if (queryIndex === -1) return {};

    const search = url.slice(queryIndex + 1);
    const result = {};

    for (const pair of search.split('&')) {
        if (!pair) continue;

        const [key = '', value = ''] = pair.split('=');
        const decodedKey = decodeURIComponent(key.replace(/\+/g, ' '));
        const decodedValue = decodeURIComponent(value.replace(/\+/g, ' '));

        if (result[decodedKey] === undefined) {
            result[decodedKey] = decodedValue;
        } else if (Array.isArray(result[decodedKey])) {
            result[decodedKey].push(decodedValue);
        } else {
            result[decodedKey] = [result[decodedKey], decodedValue];
        }
    }

    return result;
}

const server = http.createServer(async (req, res) => {
    const startTime = Date.now();
    const requestTime = new Date();
    const clientIp = getClientIp(req, req.socket);
    const url = req.url || '/';

    let requestBody = '';
    let bodyTruncated = false;
    let bodyError = null;

    try {
        const result = await readRequestBody(req);
        requestBody = result.body.toString('utf8');
        bodyTruncated = result.truncated;
    } catch (error) {
        bodyError = error.message;
    }

    res.once('finish', () => {
        const duration = Date.now() - startTime;

        console.log('----------------------------------------');
        console.log(`时间：${ formatTime(requestTime) }`);
        console.log(`IP：${ clientIp }`);
        console.log(`方法：${ req.method }`);
        console.log(`路径：${ url }`);
        console.log(`状态码：${ res.statusCode }`);
        console.log(`耗时：${ duration } ms`);
        console.log(`协议：${ req.httpVersion }`);
        console.log(`Host：${ req.headers.host || '-' }`);
        console.log(`User-Agent：${ req.headers['user-agent'] || '-' }`);
        console.log(`Referer：${ req.headers.referer || '-' }`);
        console.log(`Origin：${ req.headers.origin || '-' }`);
        console.log(`Content-Type：${ req.headers['content-type'] || '-' }`);
        console.log(`Content-Length：${ req.headers['content-length'] || '-' }`);
        console.log(`X-Forwarded-For：${ req.headers['x-forwarded-for'] || '-' }`);
        console.log(`X-Real-IP：${ req.headers['x-real-ip'] || '-' }`);

        const query = parseQuery(url);
        if (Object.keys(query).length > 0) {
            console.log('查询参数：');
            console.log(JSON.stringify(query, null, 2));
        }

        if (requestBody) {
            console.log('请求体：');
            console.log(requestBody.slice(0, 4000));
        }

        if (bodyTruncated) {
            console.log(`请求体超过 ${ CONFIG.maxBodyBytes } 字节，已截断`);
        }

        if (bodyError) {
            console.log(`请求体读取错误：${ bodyError }`);
        }

        console.log('----------------------------------------');
    });

    if (!res.headersSent) {
        res.setHeader('Content-Type', 'application/json; charset=utf-8');
        res.statusCode = 200;
        res.end(JSON.stringify({
            ok: true,
            message: 'request received',
            ip: clientIp,
            method: req.method,
            path: url,
            time: requestTime.toISOString()
        }));
    }
});

server.on('clientError', (error, socket) => {
    console.error(`客户端连接错误：${ error.message }`);
    if (socket && !socket.destroyed) socket.destroy();
});

server.listen(CONFIG.port, CONFIG.host, () => {
    console.log(`HTTP 请求监听服务已启动：http://${ CONFIG.host }:${ CONFIG.port }`);
    console.log('按 Ctrl+C 停止服务。');
});

process.on('SIGINT', () => {
    console.log('\n正在停止服务...');

    server.close(() => {
        console.log('服务已停止。');
        process.exit(0);
    });

    setTimeout(() => process.exit(0), 3000);
});

process.on('uncaughtException', error => {
    console.error('未捕获异常：', error);
});

process.on('unhandledRejection', reason => {
    console.error('未处理的 Promise 拒绝：', reason);
});
