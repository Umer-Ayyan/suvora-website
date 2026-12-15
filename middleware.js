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
body{margin:0;min-height:100dvh;display:flex;flex-direction:column;justify-content:center;box-sizing:border-box;padding:16px;background:#ffffff;color:#101828;font-family:system-ui,-apple-system,"Segoe UI",sans-serif}
header{margin:0;padding:0;text-align:center}
.brand{color:#101828;font-size:clamp(26px,4vw,36px);font-weight:700;line-height:1;letter-spacing:-.03em}
.brand .labs{color:#FF5A00;font-weight:700}
main{display:flex;flex-direction:column;justify-content:center;align-items:center;box-sizing:border-box;width:100%;max-width:680px;margin:0 auto;padding:16px;text-align:center}
.illustration{display:block;width:100%;max-width:min(420px,80vw);height:auto;max-height:38dvh;object-fit:contain;margin:0 auto}
h1{margin:8px 0;color:#101828;font-size:clamp(28px,5vw,44px);font-weight:700;line-height:1.15;letter-spacing:-.03em}
p{margin:8px auto;max-width:560px;color:#101828;font-size:16px;line-height:1.5}
.email{margin:6px auto;font-size:15px;line-height:1.5}
footer{margin-top:12px;padding:0;text-align:center;color:#101828;font-size:13px;line-height:1.5}
</style>
</head>
<body>
<header><div class="brand">Code<span class="labs">Labs</span></div></header>
<main>
<img class="illustration" src="/maintenance.jpg" alt="Illustration of a website under construction">
<h1>We're rebuilding</h1>
<p>Suvora Tech is now part of CodeLabs. Our new website is under construction — back soon.</p>
<p class="email"><a href="mailto:hello@codelabs.space" style="color:#FF5A00;text-decoration:none;font-weight:600">hello@codelabs.space</a></p>
</main>
<footer>CodeLabs · Karachi, Pakistan · Formerly Suvora Tech</footer>
</body>
</html>`;
  return new Response(html, { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'Retry-After': '86400' } });
}
