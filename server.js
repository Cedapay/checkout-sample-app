// node server.js  — set CEDAPAY_SECRET_KEY=sk_test_...
const http = require("http"); const { Cedapay } = require("@cedapay/node");
const cedapay = new Cedapay(process.env.CEDAPAY_SECRET_KEY);
http.createServer(async (req, res) => {
  if (req.url !== "/checkout") { res.end('<a href="/checkout">Pay $10 (test)</a>'); return; }
  try { const p = await cedapay.createPayment({ amount: 1000, currency: "USD", reference: `demo_${Date.now()}` });
    const url = p.checkout_url || p.payment_url; res.writeHead(url ? 302 : 200, url ? { Location: url } : {}); res.end(url ? "" : JSON.stringify(p));
  } catch (e) { res.statusCode = 500; res.end(e.message); }
}).listen(3000, () => console.log("http://localhost:3000"));
