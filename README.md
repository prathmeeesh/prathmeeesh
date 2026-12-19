<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.svg">
  <img src="assets/banner-light.svg" width="100%" alt="Prathmesh Pawar, Software Engineer. Engineering Observatory: a journey from code through an API and a database to deployment.">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/roles-dark.svg">
  <img src="assets/roles-light.svg" width="100%" alt="In practice: software engineer, full-stack developer, .NET and React developer, building business software. MSc project: AI application development. Exploring: Kotlin and Android.">
</picture>

[![Portfolio: From Code to Experience](https://img.shields.io/badge/Portfolio-From_Code_to_Experience-22d3ee?style=for-the-badge&labelColor=0b1020&logo=vercel&logoColor=white)](https://prathmesh-portfolio.vercel.app/code-to-experience) [![Live demo: Folio](https://img.shields.io/badge/Live_demo-Folio-8b5cf6?style=for-the-badge&labelColor=0b1020&logo=dotnet&logoColor=white)](https://prathmesh-library.runasp.net/) [![LinkedIn: Prathmesh Pawar](https://img.shields.io/badge/LinkedIn-Prathmesh_Pawar-0a66c2?style=for-the-badge&labelColor=0b1020)](https://www.linkedin.com/in/prathmesh-pawar-29b5a7228/) [![GitHub: prathmeeesh](https://img.shields.io/badge/GitHub-prathmeeesh-e6edf7?style=for-the-badge&labelColor=0b1020&logo=github&logoColor=white)](https://github.com/prathmeeesh)

</div>

<p align="center"><img src="assets/divider.svg" width="100%" alt=""></p>

## About

I build web applications for teams that need to track inventory, manage access and see who changed what.

- **About 2.5 years of commercial development** at Acssel Infotech Pvt Ltd, building business applications with C#, ASP.NET MVC, JavaScript and SQL.
- **MSc Advanced Computer Science** at the University of Leicester. My MSc project is a research assistant that helps readers find papers, organise their library and ask questions about what they read.
- **Interested in** React, Kotlin, AI and cloud engineering.

## Currently building

- **Warehouse tasks on mobile.** I'm learning Kotlin and Jetpack Compose, starting with barcode scanning and stock receiving.
- **Operations dashboards** with React and TypeScript.
- **This profile.** The contribution pipeline below is generated from public GitHub data by a scheduled workflow, not by an external widget.

<p align="center"><img src="assets/divider.svg" width="100%" alt=""></p>

## Featured projects

### [Folio](https://github.com/prathmeeesh/library-api) · Library management

<a href="https://prathmesh-library.runasp.net/"><img src="https://raw.githubusercontent.com/prathmeeesh/library-api/main/docs/screenshots/overview-desktop.png" width="100%" alt="Folio overview page: a library home screen showing books on the shelves, books ready to borrow and the loan period"></a>

- **Problem:** two readers may try to borrow the last copy at the same moment, and administrators need to manage copies, loans and user roles.
- **Solution:** borrowing runs in a database transaction behind a unique active-loan constraint, so one copy never goes to two readers.
- **Stack:** `ASP.NET Core 10` `Razor Pages` `EF Core` `SQL Server` `xUnit` `Playwright` `GitHub Actions`
- **Links:** [Repository](https://github.com/prathmeeesh/library-api) · [Read-only demo](https://prathmesh-library.runasp.net/) · [Borrowing screen](https://github.com/prathmeeesh/library-api/blob/main/docs/screenshots/borrowing-desktop.png) · [Test results](https://github.com/prathmeeesh/library-api#verification)

### [Engineering Observatory](https://github.com/prathmeeesh/prathmesh-portfolio) · Interactive portfolio

<a href="https://prathmesh-portfolio.vercel.app/code-to-experience"><img src="https://raw.githubusercontent.com/prathmeeesh/prathmesh-portfolio/main/public/cinematic/library/desktop-hd/0120.webp" width="100%" alt="A rendered scene from the portfolio: a developer at a desk in a library with tall bookshelves"></a>

- **Problem:** a portfolio usually lists projects without showing how a request moves through a real system.
- **Solution:** a scroll-driven story that follows a request from a developer's desk through an API and a database to a working catalogue, with a motion-free option.
- **Stack:** `React` `Next.js` `Three.js` `GSAP` `Playwright` `Vercel`
- **Links:** [Repository](https://github.com/prathmeeesh/prathmesh-portfolio) · [From Code to Experience](https://prathmesh-portfolio.vercel.app/code-to-experience) · [How I tested it](https://github.com/prathmeeesh/prathmesh-portfolio#development-and-verification)

### [Issue Tracker API](https://github.com/prathmeeesh/IssueTrackerApi) · Team workflows

- **Problem:** a team needs to trace each issue from opening to resolution, without steps being skipped.
- **Solution:** the API checks each status transition, records who made it and rejects attempts to skip a step.
- **Stack:** `C#` `ASP.NET Core 8` `EF Core` `SQL Server` `JWT` `Swagger` `xUnit` `GitHub Actions`
- **Links:** [Repository](https://github.com/prathmeeesh/IssueTrackerApi) · [Issue workflow](https://github.com/prathmeeesh/IssueTrackerApi#issue-workflow) · [API overview](https://github.com/prathmeeesh/IssueTrackerApi#api-overview)

### ResearchAI · MSc project, University of Leicester

- **Problem:** finding papers, keeping a reading library in order and understanding what was read usually takes several separate tools.
- **Solution:** a research assistant that searches scholarly sources, organises a personal library and answers questions about saved papers.
- **Stack:** `ASP.NET Core` `EF Core` `PostgreSQL` `ASP.NET Core Identity` `Docker` `LLM integration`
- **Status:** academic project. The code and results stay private until publication is cleared.

<p align="center"><img src="assets/divider.svg" width="100%" alt=""></p>

## Technology

| Area | Technologies |
|---|---|
| **Languages** | ![C#](https://img.shields.io/badge/C%23-0b1020?style=flat-square) ![JavaScript](https://img.shields.io/badge/JavaScript-0b1020?style=flat-square&logo=javascript&logoColor=white) ![SQL](https://img.shields.io/badge/SQL-0b1020?style=flat-square) ![HTML](https://img.shields.io/badge/HTML-0b1020?style=flat-square&logo=html5&logoColor=white) ![CSS](https://img.shields.io/badge/CSS-0b1020?style=flat-square&logo=css&logoColor=white) |
| **Frontend** | ![React](https://img.shields.io/badge/React-0b1020?style=flat-square&logo=react&logoColor=white) ![Next.js](https://img.shields.io/badge/Next.js-0b1020?style=flat-square&logo=nextdotjs&logoColor=white) ![Three.js](https://img.shields.io/badge/Three.js-0b1020?style=flat-square&logo=threedotjs&logoColor=white) ![GSAP](https://img.shields.io/badge/GSAP-0b1020?style=flat-square&logo=greensock&logoColor=white) ![Razor Pages](https://img.shields.io/badge/Razor%20Pages-0b1020?style=flat-square&logo=dotnet&logoColor=white) |
| **Backend** | ![.NET](https://img.shields.io/badge/.NET-0b1020?style=flat-square&logo=dotnet&logoColor=white) ![ASP.NET Core](https://img.shields.io/badge/ASP.NET%20Core-0b1020?style=flat-square&logo=dotnet&logoColor=white) ![ASP.NET MVC](https://img.shields.io/badge/ASP.NET%20MVC-0b1020?style=flat-square&logo=dotnet&logoColor=white) ![Entity Framework Core](https://img.shields.io/badge/Entity%20Framework%20Core-0b1020?style=flat-square&logo=dotnet&logoColor=white) ![REST APIs](https://img.shields.io/badge/REST%20APIs-0b1020?style=flat-square) ![JWT](https://img.shields.io/badge/JWT-0b1020?style=flat-square&logo=jsonwebtokens&logoColor=white) ![Swagger (OpenAPI)](https://img.shields.io/badge/Swagger%20%28OpenAPI%29-0b1020?style=flat-square&logo=swagger&logoColor=white) |
| **Databases** | ![SQL Server](https://img.shields.io/badge/SQL%20Server-0b1020?style=flat-square) ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-0b1020?style=flat-square&logo=postgresql&logoColor=white) ![SQLite](https://img.shields.io/badge/SQLite-0b1020?style=flat-square&logo=sqlite&logoColor=white) |
| **Cloud and DevOps** | ![GitHub Actions](https://img.shields.io/badge/GitHub%20Actions-0b1020?style=flat-square&logo=githubactions&logoColor=white) ![Docker](https://img.shields.io/badge/Docker-0b1020?style=flat-square&logo=docker&logoColor=white) ![Vercel](https://img.shields.io/badge/Vercel-0b1020?style=flat-square&logo=vercel&logoColor=white) |
| **Testing** | ![xUnit](https://img.shields.io/badge/xUnit-0b1020?style=flat-square) ![Playwright](https://img.shields.io/badge/Playwright-0b1020?style=flat-square) ![Integration tests](https://img.shields.io/badge/Integration%20tests-0b1020?style=flat-square) |
| **AI and research** | ![LLM integration](https://img.shields.io/badge/LLM%20integration-0b1020?style=flat-square) ![Ollama](https://img.shields.io/badge/Ollama-0b1020?style=flat-square&logo=ollama&logoColor=white) ![Scholarly search APIs](https://img.shields.io/badge/Scholarly%20search%20APIs-0b1020?style=flat-square) |
| **Currently learning** | ![Kotlin](https://img.shields.io/badge/Kotlin-4c1d95?style=flat-square&logo=kotlin&logoColor=white) ![Jetpack Compose](https://img.shields.io/badge/Jetpack%20Compose-4c1d95?style=flat-square&logo=jetpackcompose&logoColor=white) ![Android](https://img.shields.io/badge/Android-4c1d95?style=flat-square&logo=android&logoColor=white) ![Kotlin Multiplatform](https://img.shields.io/badge/Kotlin%20Multiplatform-4c1d95?style=flat-square&logo=kotlin&logoColor=white) ![TypeScript](https://img.shields.io/badge/TypeScript-4c1d95?style=flat-square&logo=typescript&logoColor=white) ![Spring Boot](https://img.shields.io/badge/Spring%20Boot-4c1d95?style=flat-square&logo=springboot&logoColor=white) ![Python](https://img.shields.io/badge/Python-4c1d95?style=flat-square&logo=python&logoColor=white) ![FastAPI](https://img.shields.io/badge/FastAPI-4c1d95?style=flat-square&logo=fastapi&logoColor=white) |

<p align="center"><img src="assets/divider.svg" width="100%" alt=""></p>

## Engineering activity

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/generated/pipeline-dark.svg">
  <img src="assets/generated/pipeline-light.svg" width="100%" alt="Contribution pipeline: the last year of public GitHub contributions, with the most active weeks travelling from source to deployment.">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/generated/stats-dark.svg">
  <img src="assets/generated/stats-light.svg" width="100%" alt="GitHub activity summary: contributions in the last year, current and longest streaks, public repositories and language mix.">
</picture>

<sub>Generated daily by <a href=".github/workflows/profile-assets.yml">a GitHub Actions workflow</a> from public GitHub data: the contribution calendar and public, non-fork repositories. No external statistics service is used.</sub>

<p align="center"><img src="assets/divider.svg" width="100%" alt=""></p>

## Business and collaboration

I'm interested in software that runs day-to-day operations:

- Business management applications
- Workflow automation
- Inventory management
- AI-assisted applications
- Web and mobile software

If your team is hiring or you have a workflow you'd like to improve, [tell me about it on LinkedIn](https://www.linkedin.com/in/prathmesh-pawar-29b5a7228/).
