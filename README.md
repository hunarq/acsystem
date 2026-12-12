cat <<'EOF' > README.md
# Aircraft Priority Queue System (`acsystem`)

A full-stack application that manages an in-memory, thread-safe priority queue of aircraft. Aircraft are automatically ordered by priority so the highest-priority entries are always served first.

## Tech Stack

* **Backend:** Java 21, Spring Boot 3.4, Apache Maven 3.9+
* **Frontend:** React 18, TypeScript, Vite, Bootstrap 5
* **Containerization:** Docker, Docker Compose, Nginx

---

## Project Structure

```text
acsystem/
├── src/
│   └── main/
│       └── java/com/hunar/ac/acsystem/
│           ├── AcsystemApplication.java   # Application entry point
│           ├── AcController.java          # REST API endpoints (/aircraft)
│           ├── AcService.java             # Thread-safe priority queue logic
│           └── model/
│               └── Aircraft.java          # Aircraft domain model
├── ui/
│   ├── src/
│   │   ├── App.tsx                        # React priority queue UI
│   │   └── main.tsx                       # App entry point
│   ├── Dockerfile                         # Multi-stage React + Nginx build
│   ├── nginx.conf                         # Reverse proxy (/api -> backend)
│   └── vite.config.ts                     # Local dev server & proxy config
├── Dockerfile                             # Multi-stage Spring Boot build
├── docker-compose.yml                     # Full-stack container orchestration
├── pom.xml                                # Maven dependencies and build config
└── README.md
```

---

## Quick Start with Docker Compose (Recommended)

1. **Build and start both the backend and frontend containers** from the project root:
   ```bash
   docker compose up --build
   ```

2. **Access the application:**
   * **React Web UI:** `http://localhost:4200`
   * **Spring Boot API:** `http://localhost:8080/aircraft`

3. **Stop and remove the containers:**
   ```bash
   docker compose down
   ```

---

## Running Locally Without Docker

### 1. Start the Spring Boot Backend
```bash
mvn clean package
java -jar target/acsystem-0.0.1-SNAPSHOT.jar
```
The API server runs on `http://localhost:8080`.

### 2. Start the React Frontend
In a separate terminal:
```bash
cd ui
npm install
npm run dev
```
The dev server runs on `http://localhost:4200` and proxies `/api` requests to `http://localhost:8080/aircraft`.

---

## Calling the API Without a UI (`curl`)

Base URL: `http://localhost:8080/aircraft`

### Add a New Aircraft

```bash
curl -H "Accept: application/json" -H "Content-Type: application/json" \
  -X POST -d '{"type": "VIP", "size": "Small"}' \
  http://localhost:8080/aircraft

curl -H "Accept: application/json" -H "Content-Type: application/json" \
  -X POST -d '{"type": "Emergency", "size": "Large"}' \
  http://localhost:8080/aircraft
```

### List All Aircraft (Ordered by Priority)

```bash
curl -X GET http://localhost:8080/aircraft
```

### Dequeue Highest-Priority Aircraft

```bash
curl -X DELETE http://localhost:8080/aircraft
```
EOF
