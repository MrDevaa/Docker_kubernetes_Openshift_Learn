// Petite application web sans dépendance externe.
// Elle répond "Hello" + le nom de la machine (utile pour voir la répartition de charge dans Kubernetes).
const http = require("http");
const os = require("os");

const port = process.env.PORT || 3000;
const message = process.env.MESSAGE || "Hello depuis un conteneur";

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
  res.end(`${message} ! (hôte : ${os.hostname()})\n`);
});

server.listen(port, () => {
  console.log(`Serveur démarré sur le port ${port}`);
});

// Arrêt propre quand Docker / Kubernetes envoie SIGTERM
process.on("SIGTERM", () => server.close(() => process.exit(0)));
