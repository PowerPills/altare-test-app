import http from 'node:http';

const port = Number(process.env.PORT || 3000);
const startedAt = new Date().toISOString();

const server = http.createServer((req, res) => {
  if (req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ ok: true, startedAt, now: new Date().toISOString() }));
    return;
  }
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(`<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"><title>Altare 主机已上线</title></head>
<body style="font-family:sans-serif;text-align:center;padding:3rem">
<h1>✅ Altare 免费主机跑起来了</h1>
<p>启动时间：${startedAt}</p>
<p>当前时间：${new Date().toISOString()}</p>
<p>这台主机 24 小时常驻、不休眠。下一步可以把 Zoa 智能体迁过来。</p>
</body></html>`);
});

server.listen(port, '0.0.0.0', () => {
  console.log(`test app listening on 0.0.0.0:${port}, started ${startedAt}`);
});
