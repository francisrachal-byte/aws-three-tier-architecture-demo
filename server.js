const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

const appVersion = "1.0.0";

app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>AWS Three-Tier Architecture Demo</title>
      <style>
        body {
          margin: 0;
          font-family: Arial, sans-serif;
          background: linear-gradient(135deg, #0f172a, #1e3a8a);
          color: #f8fafc;
        }

        .container {
          max-width: 1100px;
          margin: 0 auto;
          padding: 48px 24px;
        }

        .hero {
          background: rgba(15, 23, 42, 0.75);
          border: 1px solid rgba(148, 163, 184, 0.25);
          border-radius: 24px;
          padding: 36px;
          box-shadow: 0 24px 80px rgba(0, 0, 0, 0.35);
        }

        .badge {
          display: inline-block;
          background: #22c55e;
          color: #052e16;
          font-weight: 700;
          padding: 8px 14px;
          border-radius: 999px;
          margin-bottom: 18px;
        }

        h1 {
          font-size: 42px;
          margin: 0 0 12px;
        }

        .subtitle {
          color: #cbd5e1;
          font-size: 18px;
          line-height: 1.6;
          max-width: 780px;
        }

        .grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 18px;
          margin-top: 28px;
        }

        .card {
          background: rgba(30, 41, 59, 0.9);
          border: 1px solid rgba(148, 163, 184, 0.2);
          border-radius: 18px;
          padding: 22px;
        }

        .card h2 {
          font-size: 16px;
          margin: 0 0 8px;
          color: #93c5fd;
        }

        .card p {
          margin: 0;
          font-size: 20px;
          font-weight: 700;
        }

        .routes {
          margin-top: 28px;
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
        }

        .route {
          color: #eff6ff;
          text-decoration: none;
          background: rgba(59, 130, 246, 0.25);
          border: 1px solid rgba(147, 197, 253, 0.4);
          padding: 10px 14px;
          border-radius: 12px;
          font-weight: 700;
        }

        .footer {
          margin-top: 28px;
          color: #94a3b8;
          font-size: 14px;
        }
      </style>
    </head>
    <body>
      <main class="container">
        <section class="hero">
          <span class="badge">Status: Healthy</span>
          <h1>AWS Three-Tier Architecture Demo</h1>
          <p class="subtitle">
            A polished containerized dashboard designed to demonstrate a production-style AWS architecture using an Application Load Balancer, ECS Fargate, RDS, Secrets Manager, and CloudWatch.
          </p>

          <div class="grid">
            <div class="card">
              <h2>Frontend Layer</h2>
              <p>Application Load Balancer</p>
            </div>
            <div class="card">
              <h2>Compute Layer</h2>
              <p>ECS Fargate</p>
            </div>
            <div class="card">
              <h2>Database Layer</h2>
              <p>RDS PostgreSQL</p>
            </div>
            <div class="card">
              <h2>Operations</h2>
              <p>CloudWatch Logs</p>
            </div>
          </div>

          <div class="routes">
            <a class="route" href="/health">/health</a>
            <a class="route" href="/db">/db</a>
            <a class="route" href="/version">/version</a>
          </div>

          <p class="footer">
            Version ${appVersion} · Built for AWS Solutions Architect portfolio practice
          </p>
        </section>
      </main>
    </body>
    </html>
  `);
});

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    service: "aws-three-tier-architecture-demo"
  });
});

app.get("/db", (req, res) => {
  res.status(200).json({
    database: "placeholder",
    status: "not_connected_yet",
    message: "RDS connectivity will be added in a later step."
  });
});

app.get("/version", (req, res) => {
  res.status(200).json({
    service: "aws-three-tier-architecture-demo",
    version: appVersion
  });
});

app.listen(PORT, () => {
  console.log(`Architecture demo app is running on port ${PORT}`);
});