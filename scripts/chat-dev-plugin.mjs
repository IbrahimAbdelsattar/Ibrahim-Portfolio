import { loadEnv } from 'vite';
import { handleChat } from '../api/chat.ts';
import { fetchContact } from '../api/contact.ts';

export function chatDevPlugin() {
  const names = ['CHATBOT_API_KEY', 'CHATBOT_BASE_URL', 'CHATBOT_MODEL'];
  const runtimeEnv = Object.fromEntries(names.map(name => [name, process.env[name]]));
  return {
    name: 'portfolio-chat-api',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const path = req.url?.split('?')[0];
        if (path !== '/api/chat' && path !== '/api/contact') return next();
        const env = loadEnv('vercel', server.config.root, ['CHATBOT_']);
        const config = Object.fromEntries(names.map(name => [name, runtimeEnv[name] || env[name]]));
        res.status = code => { res.statusCode = code; return res; };
        res.json = body => {
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.end(JSON.stringify(body));
          return res;
        };
        try {
          const controller = new AbortController();
          res.once('close', () => controller.abort());
          req.setEncoding('utf8');
          let body = '';
          for await (const chunk of req) {
            body += chunk.toString();
            if (body.length > 40000) return res.status(413).json({ error: 'Request is too large' });
          }
          if (path === '/api/contact') {
            const response = await fetchContact(new Request(`http://${req.headers.host}${req.url}`, {
              method: req.method, headers: { origin: req.headers.origin ?? '', 'content-type': req.headers['content-type'] ?? '' },
              ...(req.method === 'GET' || req.method === 'HEAD' ? {} : { body }),
            }));
            return res.status(response.status).json(await response.json().catch(() => null));
          }
          await handleChat({ method: req.method, url: req.url, headers: req.headers, body, signal: controller.signal }, res, config);
        } catch {
          if (!res.writableEnded) {
            if (res.headersSent) res.end();
            else res.status(500).json({ error: 'Service is unavailable' });
          }
        }
      });
    },
  };
}
