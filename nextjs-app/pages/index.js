import Head from 'next/head';

export default function Home() {
  return (
    <>
      <Head>
        <title>NextFlow Azure - Production CI/CD Pipeline | By Samsor Rahman</title>
        <meta name="description" content="Modern production-ready CI/CD pipeline for Next.js applications deployed on Azure Kubernetes Service with GitOps, Nexus caching, and automated security scanning" />
        <style>{`
          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
          }

          :root {
            --azure-blue: #0078d4;
            --azure-dark: #006bb8;
            --purple: #8b5cf6;
            --success: #10b981;
            --warning: #f59e0b;
            --danger: #ef4444;
            --gray-50: #f9fafb;
            --gray-100: #f3f4f6;
            --gray-200: #e5e7eb;
            --gray-300: #d1d5db;
            --gray-600: #4b5563;
            --gray-700: #374151;
            --gray-900: #111827;
          }

          body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
            line-height: 1.6;
            color: var(--gray-900);
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            overflow-x: hidden;
          }

          .container {
            max-width: 1400px;
            margin: 0 auto;
            padding: 0 2rem;
          }

          /* Hero Section */
          .hero {
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            position: relative;
            overflow: hidden;
            padding: 4rem 2rem;
          }

          .hero::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: 
              radial-gradient(circle at 20% 50%, rgba(139, 92, 246, 0.3) 0%, transparent 50%),
              radial-gradient(circle at 80% 80%, rgba(0, 120, 212, 0.3) 0%, transparent 50%);
            animation: pulse 8s ease-in-out infinite;
          }

          @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.8; }
          }

          .hero-content {
            position: relative;
            z-index: 1;
            text-align: center;
            max-width: 1000px;
            animation: fadeInUp 1s ease-out;
          }

          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(40px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          .badge {
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            padding: 0.625rem 1.25rem;
            background: rgba(255, 255, 255, 0.15);
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 255, 255, 0.2);
            color: white;
            border-radius: 50px;
            font-size: 0.875rem;
            font-weight: 600;
            margin-bottom: 2rem;
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
          }

          .hero h1 {
            font-size: 4.5rem;
            font-weight: 800;
            line-height: 1.1;
            margin-bottom: 1.5rem;
            color: white;
            text-shadow: 0 2px 20px rgba(0, 0, 0, 0.2);
            letter-spacing: -0.02em;
          }

          .gradient-text {
            background: linear-gradient(135deg, #fff 0%, #a5f3fc 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
          }

          .hero-subtitle {
            font-size: 1.375rem;
            color: rgba(255, 255, 255, 0.9);
            margin-bottom: 2rem;
            line-height: 1.8;
            text-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
          }

          .author-card {
            display: inline-flex;
            align-items: center;
            gap: 1rem;
            padding: 1rem 2rem;
            background: rgba(255, 255, 255, 0.15);
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 255, 255, 0.2);
            border-radius: 50px;
            margin-bottom: 3rem;
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
          }

          .author-avatar {
            width: 56px;
            height: 56px;
            border-radius: 50%;
            background: linear-gradient(135deg, var(--azure-blue), var(--purple));
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-weight: 700;
            font-size: 1.25rem;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
          }

          .author-info {
            text-align: left;
            color: white;
          }

          .author-name {
            font-weight: 700;
            font-size: 1.125rem;
            margin-bottom: 0.25rem;
          }

          .author-title {
            font-size: 0.875rem;
            opacity: 0.9;
          }

          .cta-buttons {
            display: flex;
            gap: 1rem;
            justify-content: center;
            flex-wrap: wrap;
          }

          .btn {
            padding: 1rem 2.5rem;
            border-radius: 12px;
            font-weight: 600;
            font-size: 1.125rem;
            text-decoration: none;
            display: inline-flex;
            align-items: center;
            gap: 0.75rem;
            transition: all 0.3s ease;
            border: 2px solid transparent;
            cursor: pointer;
          }

          .btn-primary {
            background: white;
            color: var(--azure-blue);
            box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
          }

          .btn-primary:hover {
            transform: translateY(-2px);
            box-shadow: 0 12px 32px rgba(0, 0, 0, 0.3);
          }

          .btn-secondary {
            background: rgba(255, 255, 255, 0.15);
            backdrop-filter: blur(10px);
            border: 2px solid rgba(255, 255, 255, 0.3);
            color: white;
          }

          .btn-secondary:hover {
            background: rgba(255, 255, 255, 0.25);
            transform: translateY(-2px);
          }

          /* Responsive */
          @media (max-width: 968px) {
            .hero h1 {
              font-size: 3rem;
            }
            .cta-buttons {
              flex-direction: column;
            }
          }

          @media (max-width: 640px) {
            .hero h1 {
              font-size: 2rem;
            }

            .hero-subtitle {
              font-size: 1rem;
            }

            .cta-buttons {
              flex-direction: column;
            }

            .btn {
              width: 100%;
              justify-content: center;
            }
          }

          .section {
            padding: 6rem 0;
          }

          .section-header {
            text-align: center;
            margin-bottom: 4rem;
          }

          .section-title {
            font-size: 3rem;
            font-weight: 800;
            margin-bottom: 1rem;
            color: var(--gray-900);
          }

          .section-subtitle {
            font-size: 1.25rem;
            color: var(--gray-600);
            max-width: 700px;
            margin: 0 auto;
            line-height: 1.8;
          }

          /* Simple Table */
          table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 3rem;
          }

          table, th, td {
            border: 1px solid var(--gray-200);
          }

          th, td {
            padding: 1rem;
            text-align: left;
          }

          th {
            background-color: var(--azure-blue);
            color: white;
          }

          /* Code Block */
          code {
            background-color: var(--gray-100);
            padding: 0.25rem 0.5rem;
            border-radius: 4px;
          }
        `}</style>
      </Head>

      <section className="hero">
        <div className="hero-content">
          <div className="badge">
            <span>⚡</span>
            <span>Production-Ready Infrastructure</span>
          </div>

          <h1>
            NextFlow Azure
            <br />
            <span className="gradient-text">Production CI/CD Pipeline</span>
          </h1>

          <p className="hero-subtitle">
            Modern production-ready CI/CD pipeline for Next.js applications deployed on Azure Kubernetes Service
            with GitOps, Nexus caching, and automated security scanning.
          </p>

          <div className="author-card">
            <div className="author-avatar">SR</div>
            <div className="author-info">
              <div className="author-name">By Samsor Rahman</div>
              <div className="author-title">DevOps & Cloud Engineer</div>
            </div>
          </div>

          <div className="cta-buttons">
            <a href="#architecture" className="btn btn-primary">
              <span>📖</span>
              <span>Explore Architecture</span>
            </a>
            <a href="https://github.com/samsorrahman" className="btn btn-secondary">
              <span>💻</span>
              <span>View on GitHub</span>
            </a>
          </div>
        </div>
      </section>

      {/* Architecture Section */}
      <section id="architecture" className="section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Architecture</h2>
            <p className="section-subtitle">Complete deployment flow from code push to production</p>
          </div>

          <div>
            <pre>
              <code>
                {`
  ┌─────────────────────────────────────────────────────────────┐
  │  1. Developer push code to GitLab                           │
  └────────────────────────┬────────────────────────────────────┘
                         ▼
  ┌─────────────────────────────────────────────────────────────┐
  │  2. GitLab CI Pipeline Triggered (Application)              │
  │     • Quality (SonarQube)                                   │
  │     • Build (Nexus cache)                                   │
  │     • Security (Trivy)                                      │
  │     • Package (Docker + ACR)                                │
  │     • Update GitOps repo                                    │
  └────────────────────────┬────────────────────────────────────┘
                         ▼
  ┌─────────────────────────────────────────────────────────────┐
  │  3. ArgoCD Detects Changes                                  │
  │     • New image tag in GitOps repo                          │
  │     • Sync Kubernetes manifests                             │
  │     • Deploy to AKS                                         │
  └─────────────────────────────────────────────────────────────┘
                `}
              </code>
            </pre>
          </div>
        </div>
      </section>

      {/* CI/CD Section */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">CI/CD Pipeline</h2>
            <p className="section-subtitle">How the application gets built, tested, and deployed</p>
          </div>

          <table>
            <thead>
              <tr>
                <th>Stage</th>
                <th>Process</th>
                <th>Tool</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Build</td>
                <td>Building Next.js App</td>
                <td>GitLab CI/CD, Nexus</td>
              </tr>
              <tr>
                <td>Security Scan</td>
                <td>Scan code and Docker image</td>
                <td>SonarQube, Trivy</td>
              </tr>
              <tr>
                <td>Deploy</td>
                <td>Deploy to AKS via GitOps</td>
                <td>ArgoCD</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
