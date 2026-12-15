export const config = { matcher: '/((?!sitemap.xml|robots.txt|favicon.jpeg|favicon.png|og-image.png|maintenance.jpg).*)' };

export default function middleware() {
  const html = `<!doctype html>
<html lang="en">
<head>
<link rel="icon" type="image/png" href="/favicon.png">
<meta property="og:image" content="https://www.codelabs.space/og-image.png">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>CodeLabs — Under maintenance</title>
<meta name="description" content="Suvora Tech is now part of CodeLabs. Our new website is under construction — back soon.">
<style>
*{box-sizing:border-box}
body{margin:0;min-height:100vh;display:flex;flex-direction:column;background:#ffffff;color:#101828;font-family:system-ui,-apple-system,"Segoe UI",sans-serif}
header{padding:28px 32px}
.brand{color:#101828;font-size:28px;font-weight:700;line-height:1;letter-spacing:-.03em}
.brand .labs{color:#FF5A00;font-weight:700}
main{flex:1;width:min(680px,calc(100% - 48px));margin:0 auto;padding:24px 0 48px;text-align:center}
.illustration{display:block;width:100%;max-width:560px;height:auto;margin:0 auto 36px}
h1{margin:0 0 16px;color:#101828;font-size:40px;font-weight:700;line-height:1.15;letter-spacing:-.03em}
p{margin:0 auto;max-width:560px;color:#101828;font-size:17px;line-height:1.65}
footer{padding:24px 32px 32px;text-align:center;color:#101828;font-size:13px}
</style>
</head>
<body>
<header><div class="brand">Code<span class="labs">Labs</span></div></header>
<main>
<img class="illustration" src="/maintenance.jpg" alt="Illustration of a website under construction">
<h1>We're rebuilding</h1>
<p>Suvora Tech is now part of CodeLabs. Our new website is under construction — back soon.</p>
<p style="font-size:15px"><a href="mailto:hello@codelabs.space" style="color:#FF5A00;text-decoration:none;font-weight:600">hello@codelabs.space</a></p>
</main>
<footer>CodeLabs · Karachi, Pakistan · Formerly Suvora Tech</footer>
</body>
</html>`;
  return new Response(html, { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'Retry-After': '86400' } });
}
