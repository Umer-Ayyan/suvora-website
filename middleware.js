export const config = { matcher: '/((?!sitemap.xml|robots.txt|favicon.jpeg).*)' };

export default function middleware() {
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>CodeLabs — Under maintenance</title>
<meta name="description" content="Suvora Tech is now part of CodeLabs. We're rebuilding — back soon.">
<style>
*{box-sizing:border-box}
body{margin:0;min-height:100vh;display:flex;align-items:center;background:#ffffff;color:#101828;font-family:system-ui,-apple-system,"Segoe UI",sans-serif}
main{width:min(560px,calc(100% - 48px));margin:0 auto;padding:64px 0}
.brand{margin-bottom:72px;color:#101828;font-size:40px;font-weight:700;line-height:1;letter-spacing:-.03em}
.brand .labs{color:#FF5A00;font-weight:700}
h1{margin:0 0 16px;color:#101828;font-size:40px;font-weight:650;line-height:1.15;letter-spacing:-.03em}
p{margin:0;color:#101828;font-size:17px;line-height:1.65}
footer{margin-top:96px;padding-top:20px;border-top:1px solid #FF5A00;color:#101828;font-size:12px}
</style>
</head>
<body>
<main>
<div class="brand">Code<span class="labs">Labs</span></div>
<h1>Under maintenance</h1>
<p>Suvora Tech is now part of CodeLabs. We're rebuilding — back soon.</p>
<footer>CodeLabs · Karachi, Pakistan · Formerly Suvora Tech</footer>
</main>
</body>
</html>`;
  return new Response(html, { status: 200, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } });
}
