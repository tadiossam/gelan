# Gelan Terminal Maintenance

A modern maintenance management system for the Gelan Terminal fleet, featuring:
- **Dashboard**: Real-time fleet status and telematics.
- **Work Orders**: Create, assign, and track maintenance tasks.
- **Inventory**: Spare parts management with low-stock alerts.
- **Develon Integration**: Simulated connection to Develon fleet management.

## 🧰 Development Stack

This project is optimized for use with modern AI and development tools:

-   **[Flowith](https://flowith.com)**: Recommended for AI-driven project planning and canvas-based workflow management.
-   **[n8n](https://n8n.io)**: Perfect for automating backend workflows (e.g., sending email alerts for new Work Orders).
-   **[Replit](https://replit.com)**: Ideal for cloud-based collaborative development.

## 🚀 One-Click Deploy

You can deploy this project instantly:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fyour-username%2Fgelan-terminal&env=VITE_API_URL)

[![Run on Replit](https://replit.com/badge/github/your-username/gelan-terminal)](https://replit.com/new/github/your-username/gelan-terminal)

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/your-username/gelan-terminal)

## 🛠️ Manual Setup

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Run Locally**:
    ```bash
    npm run dev
    ```

3.  **Deploy to GitHub**:
    Run the helper script:
    ```bash
    sh deploy.sh
    ```

4.  **Deploy to Google Cloud**:
    Run the GCP helper script:
    ```bash
    sh deploy_gcp.sh
    ```
    *Requires `gcloud` CLI installed.*
