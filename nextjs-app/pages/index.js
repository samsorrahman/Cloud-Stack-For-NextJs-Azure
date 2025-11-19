import { useState } from 'react';

export default function Home() {
  const [activeTab, setActiveTab] = useState('gitlab');

  return (
    <>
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
          background: white;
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
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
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

        .badges-row {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
          margin-bottom: 3rem;
        }

        .status-badge {
          padding: 0.5rem 1rem;
          background: rgba(255, 255, 255, 0.2);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.3);
          color: white;
          border-radius: 20px;
          font-size: 0.875rem;
          font-weight: 500;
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

        /* Sections */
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

        /* Metrics Grid */
        .metrics-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 2rem;
          margin-bottom: 3rem;
        }

        .metric-card {
          background: white;
          padding: 2.5rem;
          border-radius: 20px;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.08);
          text-align: center;
          transition: all 0.3s ease;
          border: 2px solid var(--gray-100);
        }

        .metric-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.12);
          border-color: var(--azure-blue);
        }

        .metric-icon {
          font-size: 3rem;
          margin-bottom: 1rem;
        }

        .metric-value {
          font-size: 3rem;
          font-weight: 800;
          color: var(--azure-blue);
          margin-bottom: 0.5rem;
        }

        .metric-label {
          font-size: 1.125rem;
          font-weight: 600;
          color: var(--gray-900);
          margin-bottom: 0.5rem;
        }

        .metric-detail {
          font-size: 0.875rem;
          color: var(--gray-600);
        }

        /* Comparison Grid */
        .comparison-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
          gap: 2rem;
          margin-top: 3rem;
        }

        .comparison-card {
          padding: 2.5rem;
          border-radius: 20px;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.08);
        }

        .comparison-card.old {
          background: linear-gradient(135deg, #fee 0%, #fdd 100%);
          border: 2px solid #fcc;
        }

        .comparison-card.new {
          background: linear-gradient(135deg, #efe 0%, #dfd 100%);
          border: 2px solid #cfc;
        }

        .comparison-card h3 {
          font-size: 1.75rem;
          margin-bottom: 1.5rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .comparison-card ul {
          list-style: none;
        }

        .comparison-card li {
          padding: 0.75rem 0;
          padding-left: 2rem;
          position: relative;
          font-size: 1.125rem;
        }

        .comparison-card li::before {
          content: '•';
          position: absolute;
          left: 0.5rem;
          font-size: 1.5rem;
        }

        .comparison-card.old li::before {
          color: var(--danger);
        }

        .comparison-card.new li::before {
          color: var(--success);
        }

        /* Architecture Flow */
        .architecture-flow {
          display: flex;
          flex-direction: column;
          gap: 2rem;
          margin-top: 3rem;
        }

        .flow-step {
          background: white;
          padding: 2rem;
          border-radius: 16px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
          border-left: 4px solid var(--azure-blue);
          transition: all 0.3s ease;
        }

        .flow-step:hover {
          box-shadow: 0 8px 30px rgba(0, 0, 0, 0.1);
          transform: translateX(8px);
        }

        .step-number {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          background: var(--azure-blue);
          color: white;
          border-radius: 50%;
          font-weight: 700;
          margin-bottom: 1rem;
        }

        .step-title {
          font-size: 1.5rem;
          font-weight: 700;
          margin-bottom: 1rem;
          color: var(--gray-900);
        }

        .step-items {
          list-style: none;
        }

        .step-items li {
          padding: 0.5rem 0;
          padding-left: 1.5rem;
          position: relative;
          color: var(--gray-700);
        }

        .step-items li::before {
          content: '→';
          position: absolute;
          left: 0;
          color: var(--azure-blue);
          font-weight: 700;
        }

        /* Tech Stack Grid */
        .tech-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
          margin-top: 3rem;
        }

        .tech-card {
          background: white;
          padding: 2rem;
          border-radius: 16px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
          border-top: 4px solid var(--purple);
        }

        .tech-card h3 {
          font-size: 1.5rem;
          margin-bottom: 1.5rem;
          color: var(--gray-900);
        }

        .tech-list {
          list-style: none;
        }

        .tech-list li {
          padding: 0.75rem 0;
          border-bottom: 1px solid var(--gray-100);
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .tech-list li:last-child {
          border-bottom: none;
        }

        .tech-name {
          font-weight: 600;
          color: var(--gray-900);
        }

        .tech-desc {
          font-size: 0.875rem;
          color: var(--gray-600);
          margin-left: 0.5rem;
        }

        /* Pipeline Stages */
        .pipeline-stages {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 2rem;
          margin-top: 3rem;
        }

        .stage-card {
          background: linear-gradient(135deg, var(--azure-blue), var(--purple));
          color: white;
          padding: 2rem;
          border-radius: 16px;
          box-shadow: 0 8px 30px rgba(0, 0, 0, 0.15);
          transition: all 0.3s ease;
        }

        .stage-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 12px 40px rgba(0, 0, 0, 0.2);
        }

        .stage-icon {
          font-size: 3rem;
          margin-bottom: 1rem;
        }

        .stage-title {
          font-size: 1.5rem;
          font-weight: 700;
          margin-bottom: 0.5rem;
        }

        .stage-desc {
          opacity: 0.9;
          margin-bottom: 1rem;
        }

        .stage-tools {
          font-size: 0.875rem;
          opacity: 0.8;
          font-weight: 600;
        }

        /* Code Block */
        .code-block {
          background: var(--gray-900);
          color: #a5f3fc;
          padding: 2rem;
          border-radius: 12px;
          overflow-x: auto;
          margin: 2rem 0;
          font-family: 'Courier New', monospace;
          font-size: 0.875rem;
          line-height: 1.6;
          box-shadow: 0 8px 30px rgba(0, 0, 0, 0.3);
        }

        .code-block pre {
          margin: 0;
          white-space: pre-wrap;
        }

        /* Prerequisites */
        .prereq-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
          margin-top: 3rem;
        }

        .prereq-card {
          background: white;
          padding: 2rem;
          border-radius: 16px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
          border: 2px solid var(--gray-200);
        }

        .prereq-card h3 {
          font-size: 1.5rem;
          margin-bottom: 1.5rem;
          color: var(--gray-900);
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .prereq-list {
          list-style: none;
        }

        .prereq-list li {
          padding: 0.5rem 0;
          color: var(--gray-700);
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        /* Tabs */
        .tabs {
          display: flex;
          gap: 1rem;
          margin-bottom: 2rem;
          flex-wrap: wrap;
          border-bottom: 2px solid var(--gray-200);
        }

        .tab {
          padding: 1rem 2rem;
          background: transparent;
          border: none;
          cursor: pointer;
          font-weight: 600;
          font-size: 1rem;
          color: var(--gray-600);
          border-bottom: 3px solid transparent;
          transition: all 0.3s ease;
        }

        .tab.active {
          color: var(--azure-blue);
          border-bottom-color: var(--azure-blue);
        }

        .tab:hover {
          color: var(--azure-blue);
        }

        .tab-content {
          background: white;
          padding: 2rem;
          border-radius: 12px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
        }

        .tab-content h3 {
          font-size: 1.5rem;
          margin-bottom: 1rem;
          color: var(--gray-900);
        }

        .tab-content p {
          color: var(--gray-700);
          line-height: 1.8;
          margin-bottom: 1rem;
        }

        /* Table */
        .data-table {
          width: 100%;
          background: white;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
        }

        .data-table table {
          width: 100%;
          border-collapse: collapse;
        }

        .data-table th {
          background: var(--azure-blue);
          color: white;
          padding: 1.25rem;
          text-align: left;
          font-weight: 600;
          font-size: 1rem;
        }

        .data-table td {
          padding: 1.25rem;
          border-bottom: 1px solid var(--gray-200);
          color: var(--gray-700);
        }

        .data-table tr:last-child td {
          border-bottom: none;
        }

        .data-table tr:hover {
          background: var(--gray-50);
        }

        /* Footer */
        .footer {
          background: var(--gray-900);
          color: white;
          padding: 4rem 0 2rem;
          margin-top: 6rem;
        }

        .footer-content {
          text-align: center;
        }

        .footer h3 {
          font-size: 1.5rem;
          margin-bottom: 1rem;
        }

        .footer p {
          opacity: 0.8;
          margin-bottom: 2rem;
        }

        .footer-links {
          display: flex;
          gap: 2rem;
          justify-content: center;
          margin-bottom: 2rem;
        }

        .footer-link {
          color: white;
          text-decoration: none;
          opacity: 0.8;
          transition: opacity 0.3s ease;
        }

        .footer-link:hover {
          opacity: 1;
        }

        /* Responsive */
        @media (max-width: 968px) {
          .hero h1 {
            font-size: 3rem;
          }
          
          .comparison-grid {
            grid-template-columns: 1fr;
          }
          
          .section-title {
            font-size: 2.5rem;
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

          .metrics-grid,
          .tech-grid,
          .pipeline-stages,
          .prereq-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      {/* Hero Section */}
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

          <div className="badges-row">
            <span className="status-badge">🟢 Production</span>
            <span className="status-badge">🔧 Terraform</span>
            <span className="status-badge">🔄 GitOps</span>
            <span className="status-badge">🔒 Security Scanned</span>
          </div>

          <div className="author-card">
            <div className="author-avatar">SR</div>
            <div className="author-info">
              <div className="author-name">By Samsor Rahman</div>
              <div className="author-title">DevOps & Cloud Engineer</div>
            </div>
          </div>

          <div className="cta-buttons">
            <a href="#metrics" className="btn btn-primary">
              <span>📊</span>
              <span>View Metrics</span>
            </a>
            <a href="https://github.com/samsorrahman" className="btn btn-secondary" target="_blank">
              <span>💻</span>
              <span>View on GitHub</span>
            </a>
          </div>
        </div>
      </section>

      {/* Metrics Section */}
      <section id="metrics" className="section" style={{ background: 'var(--gray-50)' }}>
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">📊 Performance Metrics</h2>
            <p className="section-subtitle">Dramatic improvements across all key metrics</p>
          </div>

          <div className="metrics-grid">
            <div className="metric-card">
              <div className="metric-icon">⚡</div>
              <div className="metric-value">75%</div>
              <div className="metric-label">Faster Build Time</div>
              <div className="metric-detail">From 15-20 min to 3-5 min</div>
            </div>
            <div className="metric-card">
              <div className="metric-icon">🤖</div>
              <div className="metric-value">100%</div>
              <div className="metric-label">Automated</div>
              <div className="metric-detail">Zero manual deployment</div>
            </div>
            <div className="metric-card">
              <div className="metric-icon">🔒</div>
              <div className="metric-value">Complete</div>
              <div className="metric-label">Security Scanning</div>
              <div className="metric-detail">SonarQube + Trivy</div>
            </div>
            <div className="metric-card">
              <div className="metric-icon">⏱️</div>
              <div className="metric-value">1-Click</div>
              <div className="metric-label">Rollback</div>
              <div className="metric-detail">Instant recovery</div>
            </div>
            <div className="metric-card">
              <div className="metric-icon">📦</div>
              <div className="metric-value">IaC</div>
              <div className="metric-label">Infrastructure</div>
              <div className="metric-detail">Fully reproducible</div>
            </div>
            <div className="metric-card">
              <div className="metric-icon">💾</div>
              <div className="metric-value">70%</div>
              <div className="metric-label">Bandwidth Saved</div>
              <div className="metric-detail">Nexus npm/Docker cache</div>
            </div>
          </div>
        </div>
      </section>

      {/* Problems Solved Section */}
      <section className="section" style={{ background: 'white' }}>
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">🔧 Problems Solved</h2>
            <p className="section-subtitle">Transforming from manual chaos to automated excellence</p>
          </div>

          <div className="comparison-grid">
            <div className="comparison-card old">
              <h3>❌ Old Architecture</h3>
              <ul>
                <li>Manual SSH to Azure VM</li>
                <li>Manual git pull, npm install, pm2 restart</li>
                <li>15-20 minute builds</li>
                <li>No npm cache</li>
                <li>No security scanning</li>
                <li>Risky rollbacks</li>
                <li>Zero automation</li>
                <li>Manual VM configuration</li>
                <li>No documentation</li>
                <li>Single point of failure</li>
              </ul>
            </div>
            <div className="comparison-card new">
              <h3>✅ New Architecture</h3>
              <ul>
                <li>GitOps automated deployment</li>
                <li>ArgoCD continuous sync</li>
                <li>3-5 minute builds with cache</li>
                <li>Nexus npm/Docker caching</li>
                <li>Complete vulnerability detection</li>
                <li>One-click rollback</li>
                <li>Full CI/CD automation</li>
                <li>Infrastructure as Code</li>
                <li>Complete documentation</li>
                <li>High availability on AKS</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Architecture Section */}
      <section id="architecture" className="section" style={{ background: 'var(--gray-50)' }}>
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">🏗️ Architecture</h2>
            <p className="section-subtitle">Complete deployment flow from code push to production</p>
          </div>

          <div className="architecture-flow">
            <div className="flow-step">
              <div className="step-number">1</div>
              <div className="step-title">Developer Pushes Code to GitLab</div>
              <ul className="step-items">
                <li>Commit and push to main/dev branch</li>
                <li>GitLab webhook triggers CI pipeline</li>
              </ul>
            </div>

            <div className="flow-step">
              <div className="step-number">2</div>
              <div className="step-title">GitLab CI Pipeline (Application)</div>
              <ul className="step-items">
                <li>Quality analysis with SonarQube</li>
                <li>Build Next.js app with Nexus cache</li>
                <li>Security scanning with Trivy</li>
                <li>Package Docker image</li>
                <li>Push to Azure Container Registry</li>
                <li>Update GitOps repository with new image tag</li>
              </ul>
            </div>

            <div className="flow-step">
              <div className="step-number">3</div>
              <div className="step-title">ArgoCD Detects Changes</div>
              <ul className="step-items">
                <li>Monitors GitOps repository every 3 minutes</li>
                <li>Detects new image tag in manifests</li>
                <li>Syncs Kubernetes manifests to AKS</li>
                <li>Performs rolling deployment</li>
                <li>Monitors application health</li>
              </ul>
            </div>
          </div>

          <div style={{ marginTop: '4rem' }}>
            <h3 style={{ fontSize: '2rem', marginBottom: '2rem', textAlign: 'center' }}>Infrastructure Provisioning Pipeline</h3>
            <div className="architecture-flow">
              <div className="flow-step">
                <div className="step-number">1</div>
                <div className="step-title">Push to infrastructure/ Folder</div>
                <ul className="step-items">
                  <li>Terraform code changes detected</li>
                  <li>Azure DevOps pipeline triggered</li>
                </ul>
              </div>

              <div className="flow-step">
                <div className="step-number">2</div>
                <div className="step-title">Azure DevOps Pipeline</div>
                <ul className="step-items">
                  <li>terraform init - Initialize backend</li>
                  <li>terraform validate - Check configuration</li>
                  <li>terraform plan - Preview changes</li>
                  <li>terraform apply - Provision resources</li>
                </ul>
              </div>

              <div className="flow-step">
                <div className="step-number">3</div>
                <div className="step-title">Azure Resources Provisioned</div>
                <ul className="step-items">
                  <li>AKS Cluster with node pools</li>
                  <li>Azure Container Registry</li>
                  <li>Virtual Network and subnets</li>
                  <li>Load Balancer</li>
                  <li>Azure Monitor and logging</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technologies Section */}
      <section className="section" style={{ background: 'white' }}>
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">🛠️ Technologies & Tools</h2>
            <p className="section-subtitle">Modern stack for production-grade infrastructure</p>
          </div>

          <div className="tech-grid">
            <div className="tech-card">
              <h3>📦 Source Control & CI/CD</h3>
              <ul className="tech-list">
                <li><span className="tech-name">GitLab</span><span className="tech-desc">- Source repository</span></li>
                <li><span className="tech-name">GitLab CI/CD</span><span className="tech-desc">- App pipeline</span></li>
                <li><span className="tech-name">Azure DevOps</span><span className="tech-desc">- Infrastructure pipeline</span></li>
                <li><span className="tech-name">GitLab Runner</span><span className="tech-desc">- Docker executor</span></li>
              </ul>
            </div>

            <div className="tech-card">
              <h3>🏗️ Build & Cache</h3>
              <ul className="tech-list">
                <li><span className="tech-name">Node.js 20</span><span className="tech-desc">- Runtime</span></li>
                <li><span className="tech-name">Next.js</span><span className="tech-desc">- React framework</span></li>
                <li><span className="tech-name">npm/pnpm</span><span className="tech-desc">- Package manager</span></li>
                <li><span className="tech-name">Nexus</span><span className="tech-desc">- Artifacts cache</span></li>
              </ul>
            </div>

            <div className="tech-card">
              <h3>🔒 Quality & Security</h3>
              <ul className="tech-list">
                <li><span className="tech-name">SonarQube</span><span className="tech-desc">- Static code analysis</span></li>
                <li><span className="tech-name">Trivy</span><span className="tech-desc">- Vulnerability scanner</span></li>
                <li><span className="tech-name">Quality Gates</span><span className="tech-desc">- Code quality enforcement</span></li>
              </ul>
            </div>

            <div className="tech-card">
              <h3>☁️ Infrastructure (Azure)</h3>
              <ul className="tech-list">
                <li><span className="tech-name">Terraform</span><span className="tech-desc">- Infrastructure as Code</span></li>
                <li><span className="tech-name">AKS</span><span className="tech-desc">- Kubernetes Service</span></li>
                <li><span className="tech-name">ACR</span><span className="tech-desc">- Container Registry</span></li>
                <li><span className="tech-name">Azure Monitor</span><span className="tech-desc">- Observability</span></li>
              </ul>
            </div>

            <div className="tech-card">
              <h3>🚀 Deployment</h3>
              <ul className="tech-list">
                <li><span className="tech-name">ArgoCD</span><span className="tech-desc">- GitOps CD</span></li>
                <li><span className="tech-name">Kubernetes</span><span className="tech-desc">- Orchestration</span></li>
                <li><span className="tech-name">Kustomize</span><span className="tech-desc">- Config management</span></li>
                <li><span className="tech-name">Helm</span><span className="tech-desc">- Package manager</span></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Pipeline Stages */}
      <section className="section" style={{ background: 'var(--gray-50)' }}>
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">🔄 CI/CD Pipeline Stages</h2>
            <p className="section-subtitle">Automated build, test, and deployment workflow</p>
          </div>

          <div className="pipeline-stages">
            <div className="stage-card">
              <div className="stage-icon">🔍</div>
              <div className="stage-title">Quality Analysis</div>
              <div className="stage-desc">Static code analysis with quality gates</div>
              <div className="stage-tools">Tools: SonarQube</div>
            </div>

            <div className="stage-card">
              <div className="stage-icon">🏗️</div>
              <div className="stage-title">Build</div>
              <div className="stage-desc">Compile Next.js app with npm cache</div>
              <div className="stage-tools">Tools: GitLab CI, Nexus</div>
            </div>

            <div className="stage-card">
              <div className="stage-icon">🔒</div>
              <div className="stage-title">Security Scan</div>
              <div className="stage-desc">Vulnerability scanning for code and images</div>
              <div className="stage-tools">Tools: Trivy</div>
            </div>

            <div className="stage-card">
              <div className="stage-icon">📦</div>
              <div className="stage-title">Package</div>
              <div className="stage-desc">Build and push Docker images</div>
              <div className="stage-tools">Tools: Docker, ACR</div>
            </div>

            <div className="stage-card">
              <div className="stage-icon">🔄</div>
              <div className="stage-title">GitOps Update</div>
              <div className="stage-desc">Update manifests with new image tag</div>
              <div className="stage-tools">Tools: Git</div>
            </div>

            <div className="stage-card">
              <div className="stage-icon">🚀</div>
              <div className="stage-title">Deploy</div>
              <div className="stage-desc">ArgoCD syncs to AKS cluster</div>
              <div className="stage-tools">Tools: ArgoCD, Kubernetes</div>
            </div>
          </div>
        </div>
      </section>

      {/* Prerequisites Section */}
      <section className="section" style={{ background: 'white' }}>
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">📦 Prerequisites</h2>
            <p className="section-subtitle">Required tools and access for deployment</p>
          </div>

          <div className="prereq-grid">
            <div className="prereq-card">
              <h3>🛠️ Required Tools</h3>
              <ul className="prereq-list">
                <li>✅ Git ≥ 2.30</li>
                <li>✅ Node.js ≥ 20.0</li>
                <li>✅ Docker ≥ 24.0</li>
                <li>✅ Terraform ≥ 1.5</li>
                <li>✅ Azure CLI ≥ 2.50</li>
                <li>✅ kubectl ≥ 1.28</li>
                <li>✅ helm ≥ 3.12 (optional)</li>
                <li>✅ argocd CLI ≥ 2.9 (optional)</li>
              </ul>
            </div>

            <div className="prereq-card">
              <h3>🔑 Required Access</h3>
              <ul className="prereq-list">
                <li>✅ Azure Subscription (Contributor role)</li>
                <li>✅ Azure DevOps organization</li>
                <li>✅ GitLab account with repo access</li>
                <li>✅ Nexus URL + credentials</li>
                <li>✅ SonarQube URL + token</li>
                <li>✅ Azure Service Principal</li>
              </ul>
            </div>

            <div className="prereq-card">
              <h3>🎯 Key Features</h3>
              <ul className="prereq-list">
                <li>✅ Zero-downtime deployments</li>
                <li>✅ Automated rollbacks</li>
                <li>✅ Multi-environment support</li>
                <li>✅ Secrets management</li>
                <li>✅ Health monitoring</li>
                <li>✅ Auto-scaling</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Configuration Section */}
      <section className="section" style={{ background: 'var(--gray-50)' }}>
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">⚙️ Configuration Guide</h2>
            <p className="section-subtitle">Step-by-step setup for all components</p>
          </div>

          <div className="tabs">
            <button 
              className={`tab ${activeTab === 'gitlab' ? 'active' : ''}`}
              onClick={() => setActiveTab('gitlab')}
            >
              GitLab CI/CD
            </button>
            <button 
              className={`tab ${activeTab === 'azure' ? 'active' : ''}`}
              onClick={() => setActiveTab('azure')}
            >
              Azure DevOps
            </button>
            <button 
              className={`tab ${activeTab === 'nexus' ? 'active' : ''}`}
              onClick={() => setActiveTab('nexus')}
            >
              Nexus
            </button>
            <button 
              className={`tab ${activeTab === 'sonarqube' ? 'active' : ''}`}
              onClick={() => setActiveTab('sonarqube')}
            >
              SonarQube
            </button>
            <button 
              className={`tab ${activeTab === 'argocd' ? 'active' : ''}`}
              onClick={() => setActiveTab('argocd')}
            >
              ArgoCD
            </button>
          </div>

          {activeTab === 'gitlab' && (
            <div className="tab-content">
              <h3>GitLab CI/CD Variables</h3>
              <p><strong>Path:</strong> Settings → CI/CD → Variables</p>
              
              <h4 style={{ marginTop: '2rem', marginBottom: '1rem' }}>Azure Authentication</h4>
              <div className="code-block">
                <pre>{`AZURE_SUBSCRIPTION_ID       # Your Azure subscription ID
AZURE_TENANT_ID            # Azure AD Tenant ID
AZURE_CLIENT_ID            # Service Principal Application ID
AZURE_CLIENT_SECRET        # Service Principal Secret (Protected)
ACR_LOGIN_SERVER          # myregistry.azurecr.io
ACR_USERNAME              # Service Principal ID or admin
ACR_PASSWORD              # Service Principal Secret (Protected)`}</pre>
              </div>

              <h4 style={{ marginTop: '2rem', marginBottom: '1rem' }}>Nexus Configuration</h4>
              <div className="code-block">
                <pre>{`NEXUS_URL                  # https://nexus.example.com
NEXUS_USERNAME             # nexus-user
NEXUS_PASSWORD             # password (Protected)
NEXUS_NPM_REGISTRY         # \${NEXUS_URL}/repository/npm-proxy/
NEXUS_DOCKER_REGISTRY      # \${NEXUS_URL}/repository/docker-hosted/
NEXUS_AUTH_TOKEN          # Base64(username:password)`}</pre>
              </div>

              <h4 style={{ marginTop: '2rem', marginBottom: '1rem' }}>Generate NEXUS_AUTH_TOKEN</h4>
              <div className="code-block">
                <pre>{`echo -n "nexus-user:password" | base64
# Result: bmV4dXMtdXNlcjpwYXNzd29yZA==`}</pre>
              </div>

              <h4 style={{ marginTop: '2rem', marginBottom: '1rem' }}>SonarQube</h4>
              <div className="code-block">
                <pre>{`SONAR_HOST_URL            # https://sonarqube.example.com
SONAR_TOKEN               # Token from SonarQube (Protected)
SONAR_PROJECT_KEY         # nextjs-production-app`}</pre>
              </div>

              <h4 style={{ marginTop: '2rem', marginBottom: '1rem' }}>GitOps Repository</h4>
              <div className="code-block">
                <pre>{`GITOPS_REPO_URL           # URL to k8s-gitops repo
GITOPS_TOKEN              # Personal Access Token (Protected)
GITOPS_USER_EMAIL         # gitlab-ci@example.com
GITOPS_USER_NAME          # GitLab CI Bot`}</pre>
              </div>
            </div>
          )}

          {activeTab === 'azure' && (
            <div className="tab-content">
              <h3>Azure DevOps Configuration</h3>
              
              <h4 style={{ marginTop: '2rem', marginBottom: '1rem' }}>1. Create Service Connection</h4>
              <p>Navigate to: <strong>Project Settings → Service connections → New service connection</strong></p>
              <ul style={{ marginTop: '1rem', marginLeft: '2rem' }}>
                <li>Connection Type: Azure Resource Manager</li>
                <li>Authentication: Service principal (automatic)</li>
                <li>Scope level: Subscription</li>
                <li>Service connection name: azure-terraform-sp</li>
              </ul>

              <h4 style={{ marginTop: '2rem', marginBottom: '1rem' }}>2. Pipeline Variables</h4>
              <p><strong>Path:</strong> Pipelines → Library → Variable groups → New variable group</p>
              <div className="code-block">
                <pre>{`Name: terraform-vars

Variables:
- ARM_CLIENT_ID              # Service Principal ID
- ARM_CLIENT_SECRET          # SP Secret (Secret)
- ARM_SUBSCRIPTION_ID        # Azure Subscription ID
- ARM_TENANT_ID              # Azure AD Tenant ID
- TF_STATE_RESOURCE_GROUP    # terraform-state-rg
- TF_STATE_STORAGE_ACCOUNT   # tfstatestorage12345
- TF_STATE_CONTAINER         # tfstate`}</pre>
              </div>

              <h4 style={{ marginTop: '2rem', marginBottom: '1rem' }}>3. Pipeline YAML Example</h4>
              <div className="code-block">
                <pre>{`trigger:
  branches:
    include:
      - validation

pool:
  vmImage: 'ubuntu-latest'

variables:
  terraformVersion: '1.5.7'
  azureServiceConnection: 'azure-terraform-sp'

steps:
- task: TerraformInstaller@1
  inputs:
    terraformVersion: '\$(terraformVersion)'

- task: TerraformTaskV4@4
  displayName: 'Terraform Init'
  inputs:
    provider: 'azurerm'
    command: 'init'
    backendServiceArm: '\$(azureServiceConnection)'
    workingDirectory: 'envs/validation'

- task: TerraformTaskV4@4
  displayName: 'Terraform Apply'
  inputs:
    provider: 'azurerm'
    command: 'apply'
    environmentServiceNameAzureRM: '\$(azureServiceConnection)'
    args: '-auto-approve'
    workingDirectory: 'envs/validation'`}</pre>
              </div>
            </div>
          )}

          {activeTab === 'nexus' && (
            <div className="tab-content">
              <h3>Nexus Repository Manager</h3>
              
              <h4 style={{ marginTop: '2rem', marginBottom: '1rem' }}>Installation (Docker)</h4>
              <div className="code-block">
                <pre>{`# Create persistent volume
docker volume create nexus-data

# Run Nexus
docker run -d \\
  --name nexus \\
  -p 8081:8081 \\
  -p 8082:8082 \\
  -v nexus-data:/nexus-data \\
  sonatype/nexus3:latest

# Get initial admin password
docker exec nexus cat /nexus-data/admin.password`}</pre>
              </div>

              <p style={{ marginTop: '1rem' }}><strong>Access:</strong> http://localhost:8081</p>
              <p><strong>Default credentials:</strong> admin / (see command above)</p>

              <h4 style={{ marginTop: '2rem', marginBottom: '1rem' }}>Create npm Repository (proxy)</h4>
              <p>Navigate to: <strong>Repositories → Create repository → npm (proxy)</strong></p>
              <ul style={{ marginTop: '1rem', marginLeft: '2rem' }}>
                <li>Name: npm-proxy</li>
                <li>Remote storage: https://registry.npmjs.org</li>
                <li>Blob store: default</li>
                <li>Maximum component age: 1440 (24h)</li>
                <li>☑ Enable authentication</li>
              </ul>

              <h4 style={{ marginTop: '2rem', marginBottom: '1rem' }}>Create Docker Repository (hosted)</h4>
              <p>Navigate to: <strong>Repositories → Create repository → docker (hosted)</strong></p>
              <ul style={{ marginTop: '1rem', marginLeft: '2rem' }}>
                <li>Name: docker-hosted</li>
                <li>HTTP: 8082</li>
                <li>Blob store: default</li>
                <li>Deployment policy: Allow redeploy</li>
              </ul>

              <h4 style={{ marginTop: '2rem', marginBottom: '1rem' }}>.npmrc Configuration in Pipeline</h4>
              <div className="code-block">
                <pre>{`# .gitlab-ci.yml - before_script
- echo "registry=\${NEXUS_NPM_REGISTRY}" > .npmrc
- echo "always-auth=true" >> .npmrc
- echo "_auth=\${NEXUS_AUTH_TOKEN}" >> .npmrc`}</pre>
              </div>
            </div>
          )}

          {activeTab === 'sonarqube' && (
            <div className="tab-content">
              <h3>SonarQube Configuration</h3>
              
              <h4 style={{ marginTop: '2rem', marginBottom: '1rem' }}>Installation (Docker with PostgreSQL)</h4>
              <div className="code-block">
                <pre>{`# Create network
docker network create sonarnet

# Run PostgreSQL
docker run -d \\
  --name sonar-postgres \\
  --network sonarnet \\
  -e POSTGRES_USER=sonar \\
  -e POSTGRES_PASSWORD=sonar \\
  -e POSTGRES_DB=sonarqube \\
  postgres:15-alpine

# Run SonarQube
docker run -d \\
  --name sonarqube \\
  --network sonarnet \\
  -p 9000:9000 \\
  -e SONAR_JDBC_URL=jdbc:postgresql://sonar-postgres:5432/sonarqube \\
  -e SONAR_JDBC_USERNAME=sonar \\
  -e SONAR_JDBC_PASSWORD=sonar \\
  sonarqube:lts-community`}</pre>
              </div>

              <p style={{ marginTop: '1rem' }}><strong>Access:</strong> http://localhost:9000</p>
              <p><strong>Default credentials:</strong> admin / admin</p>

              <h4 style={{ marginTop: '2rem', marginBottom: '1rem' }}>Create Project</h4>
              <p>Navigate to: <strong>Administration → Projects → Create Project</strong></p>
              <ul style={{ marginTop: '1rem', marginLeft: '2rem' }}>
                <li>Project Key: nextjs-production-app</li>
                <li>Project Name: NextJS Production App</li>
                <li>Main Branch: main</li>
              </ul>

              <h4 style={{ marginTop: '2rem', marginBottom: '1rem' }}>Quality Gate Configuration</h4>
              <p>Navigate to: <strong>Quality Gates → Create → "Production Gate"</strong></p>
              <ul style={{ marginTop: '1rem', marginLeft: '2rem' }}>
                <li>Coverage ≥ 80%</li>
                <li>Duplicated Lines (%) ≤ 3%</li>
                <li>Maintainability Rating = A</li>
                <li>Reliability Rating = A</li>
                <li>Security Rating = A</li>
              </ul>

              <h4 style={{ marginTop: '2rem', marginBottom: '1rem' }}>sonar-project.properties</h4>
              <div className="code-block">
                <pre>{`sonar.projectKey=nextjs-production-app
sonar.projectName=NextJS Production App
sonar.sources=src,app,pages,components
sonar.exclusions=node_modules/**,build/**,.next/**,coverage/**
sonar.javascript.lcov.reportPaths=coverage/lcov.info`}</pre>
              </div>
            </div>
          )}

          {activeTab === 'argocd' && (
            <div className="tab-content">
              <h3>ArgoCD GitOps</h3>
              
              <h4 style={{ marginTop: '2rem', marginBottom: '1rem' }}>Installation on AKS</h4>
              <div className="code-block">
                <pre>{`# Get AKS credentials
az aks get-credentials \\
  --resource-group nextjs-production-rg \\
  --name nextjs-app-aks

# Create namespace
kubectl create namespace argocd

# Install ArgoCD
kubectl apply -n argocd -f https://raw.githubusercontent.com/argoproj/argo-cd/v2.9.3/manifests/install.yaml

# Wait for pods
kubectl wait --for=condition=ready pod -l app.kubernetes.io/name=argocd-server -n argocd --timeout=300s`}</pre>
              </div>

              <h4 style={{ marginTop: '2rem', marginBottom: '1rem' }}>Access ArgoCD UI</h4>
              <div className="code-block">
                <pre>{`# Get initial admin password
kubectl -n argocd get secret argocd-initial-admin-secret -o jsonpath="{.data.password}" | base64 -d

# Port forward
kubectl port-forward svc/argocd-server -n argocd 8080:443

# Or expose via LoadBalancer
kubectl patch svc argocd-server -n argocd -p '{"spec": {"type": "LoadBalancer"}}'`}</pre>
              </div>

              <p style={{ marginTop: '1rem' }}><strong>Access UI:</strong> https://localhost:8080</p>
              <p><strong>Username:</strong> admin</p>
              <p><strong>Password:</strong> (from command above)</p>

              <h4 style={{ marginTop: '2rem', marginBottom: '1rem' }}>Create Application via CLI</h4>
              <div className="code-block">
                <pre>{`argocd app create nextjs-app \\
  --repo https://gitlab.com/your-org/nextjs-project.git \\
  --path k8s-gitops/kubernetes/overlays/prod \\
  --dest-server https://kubernetes.default.svc \\
  --dest-namespace production \\
  --sync-policy automated \\
  --self-heal \\
  --auto-prune`}</pre>
              </div>

              <h4 style={{ marginTop: '2rem', marginBottom: '1rem' }}>ArgoCD CLI Operations</h4>
              <div className="code-block">
                <pre>{`# List applications
argocd app list

# Get application details
argocd app get nextjs-app

# Sync application manually
argocd app sync nextjs-app

# View sync history
argocd app history nextjs-app

# Rollback to previous version
argocd app rollback nextjs-app <REVISION_ID>

# View application logs
argocd app logs nextjs-app`}</pre>
              </div>

              <h4 style={{ marginTop: '2rem', marginBottom: '1rem' }}>How ArgoCD Detects New Tags</h4>
              <ol style={{ marginTop: '1rem', marginLeft: '2rem', lineHeight: '2' }}>
                <li>GitLab CI updates image tag in k8s-gitops/deployment.yaml</li>
                <li>ArgoCD polls Git repository every 3 minutes</li>
                <li>ArgoCD detects manifest change (new image tag)</li>
                <li>ArgoCD compares desired state (Git) vs actual state (K8s)</li>
                <li>ArgoCD automatically syncs and deploys new version</li>
                <li>ArgoCD monitors rollout and health checks</li>
              </ol>
            </div>
          )}
        </div>
      </section>

      {/* Pipeline Table */}
      <section className="section" style={{ background: 'white' }}>
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">📋 Complete Pipeline Overview</h2>
            <p className="section-subtitle">Detailed breakdown of all pipeline stages</p>
          </div>

          <div className="data-table">
            <table>
              <thead>
                <tr>
                  <th>Stage</th>
                  <th>Process</th>
                  <th>Tools</th>
                  <th>Duration</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Quality Analysis</strong></td>
                  <td>Static code analysis, code smells, bugs detection</td>
                  <td>SonarQube</td>
                  <td>~2 min</td>
                </tr>
                <tr>
                  <td><strong>Build</strong></td>
                  <td>Install dependencies, build Next.js application</td>
                  <td>GitLab CI/CD, Nexus</td>
                  <td>~3-5 min</td>
                </tr>
                <tr>
                  <td><strong>Security Scan</strong></td>
                  <td>Scan dependencies and Docker image for vulnerabilities</td>
                  <td>Trivy</td>
                  <td>~1-2 min</td>
                </tr>
                <tr>
                  <td><strong>Package</strong></td>
                  <td>Build Docker image with BuildKit cache</td>
                  <td>Docker</td>
                  <td>~2 min</td>
                </tr>
                <tr>
                  <td><strong>Push</strong></td>
                  <td>Push Docker image to Azure Container Registry</td>
                  <td>ACR</td>
                  <td>~1 min</td>
                </tr>
                <tr>
                  <td><strong>GitOps Update</strong></td>
                  <td>Update Kubernetes manifests with new image tag</td>
                  <td>Git</td>
                  <td>~30 sec</td>
                </tr>
                <tr>
                  <td><strong>Deploy</strong></td>
                  <td>ArgoCD syncs manifests to AKS cluster</td>
                  <td>ArgoCD, Kubernetes</td>
                  <td>~2-3 min</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <h3>🚀 NextFlow Azure</h3>
            <p>Production-ready CI/CD pipeline for Next.js on Azure Kubernetes Service</p>
            
            <div className="footer-links">
              <a href="https://github.com/samsorrahman" className="footer-link" target="_blank">GitHub</a>
              <a href="https://gitlab.com" className="footer-link" target="_blank">GitLab</a>
              <a href="https://docs.azure.com" className="footer-link" target="_blank">Azure Docs</a>
              <a href="https://argo-cd.readthedocs.io/" className="footer-link" target="_blank">ArgoCD Docs</a>
            </div>

            <p style={{ fontSize: '0.875rem', opacity: 0.6 }}>
              © 2025 Samsor Rahman. Built with Next.js and deployed on Azure.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}