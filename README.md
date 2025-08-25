# CI/CD Pipeline with GitHub Actions & Docker (Elevate Labs Internship Project)

This project demonstrates a simple CI/CD pipeline using **GitHub Actions** and **Docker**. 
On every push to `main`, the pipeline:
1. Installs dependencies and runs unit tests (Jest).
2. Builds a Docker image for the app.
3. Pushes the image to **GitHub Container Registry (GHCR)**.

> GHCR is used so the pipeline works **without any extra secrets**. You can switch to Docker Hub later if you want.

---

## Tech Stack
- Node.js (simple HTTP server)
- Jest (unit testing)
- Docker
- GitHub Actions (CI/CD)
- GitHub Container Registry (ghcr.io)

---

## Repository Structure
```
elevate-ci-cd-docker/
├── .github/
│   └── workflows/
│       └── ci.yml
├── app/
│   ├── server.js
│   ├── utils.js
│   └── utils.test.js
├── .dockerignore
├── .gitignore
├── Dockerfile
├── package.json
└── README.md
```

---

## Run locally (without Docker)
```bash
# inside repository
npm install
npm start
# Open http://localhost:3000
```

## Run tests
```bash
npm test
```

## Build & run with Docker locally
```bash
docker build -t elevate-ci-cd-docker:local .
docker run -p 3000:3000 elevate-ci-cd-docker:local
# Open http://localhost:3000
```

---

## CI/CD (GitHub Actions) – how it works
- Triggers on pushes to `main`.
- Installs Node.js and dependencies, runs unit tests.
- Builds a Docker image.
- Logs in to **GHCR** using the built-in `GITHUB_TOKEN` (no extra secrets needed).
- Pushes the image to: `ghcr.io/<your-username>/elevate-ci-cd-docker:latest` and `:<commit-sha>`.

> If you want to push to **Docker Hub** instead, add repo secrets `DOCKERHUB_USERNAME` and `DOCKERHUB_TOKEN` and follow the commented lines in the workflow.

### Make the GHCR package public (optional)
After the first successful run:
1. Go to your GitHub profile → **Packages** → `elevate-ci-cd-docker`.
2. Change **Package visibility** to **Public** (if you want to share the image publicly).

---

## API
- `GET /` → `{ "status": "ok", "message": "Elevate Labs CI/CD demo" }`

---

## Attribution
Elevate Labs Internship – DevOps Project.

---

## 📸 Screenshots

### 1. NPM install and local run
![NPM Install](screenshots/1-npm-install.png)

### 2. Docker container running on port 3000
![Docker Run](screenshots/2-docker-run.png)
