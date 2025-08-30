export default async function handler(req, res) {
    const targetUrl = "https://outdoorfashion.rf.gd/api/order/create.php";
  
    // Cho phép CORS
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
  
    if (req.method === "OPTIONS") {
      res.status(200).end();
      return;
    }
  
    try {
      if (req.method === "POST") {
        const response = await fetch(targetUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(req.body),
        });
        const data = await response.text();
        res.status(200).send(data);
      } else {
        const response = await fetch(targetUrl);
        const data = await response.text();
        res.status(200).send(data);
      }
    } catch (err) {
      res.status(500).json({ error: "Proxy error", details: err.message });
    }
  }
  