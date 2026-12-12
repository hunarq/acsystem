# acsystem

# Aircraft Priority Queue Service (`acsystem`)

A lightweight Spring Boot REST API built with Java 21 that manages an in-memory, thread-safe priority queue of aircraft. Aircraft are automatically ordered by priority so the highest-priority entries are always served first.

## Tech Stack

* **Java 21** (Eclipse Temurin)
* **Spring Boot** (REST Web Services)
* **Apache Maven 3.9+**
* **Docker** (Multi-stage build)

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
├── Dockerfile                             # Multi-stage Docker build
├── pom.xml                                # Maven dependencies and build config
└── README.md
```

---

## Getting Started

### Prerequisites

* **Option A (Docker):** Docker Desktop or Docker Engine
* **Option B (Local):** JDK 21 and Apache Maven 3.9+

---

## Running with Docker (Recommended)

1. **Build the Docker image** from the project root:
   ```bash
   docker build -t acsystem:latest .
   ```

2. **Run the container:**
   ```bash
   docker run --rm -p 8080:8080 --name acsystem acsystem:latest
   ```
   *(To run in the background, replace `--rm` with `-d`.)*

3. **Stop the container:**
   ```bash
   docker rm -f acsystem
   ```

---

## Running Locally

1. **Build the JAR:**
   ```bash
   mvn clean package
   ```

2. **Start the application:**
   ```bash
   java -jar target/acsystem-0.0.1-SNAPSHOT.jar
   ```

The server starts on `http://localhost:8080`. CORS is configured to allow requests from `http://localhost:4200`.

---

## API Reference

Base URL: `http://localhost:8080/aircraft`

### 1. List All Aircraft (Ordered by Priority)

Returns all aircraft currently in the queue, sorted from highest priority to lowest.

* **Endpoint:** `GET /aircraft`
* **Response:** `200 OK`

```bash
curl -i http://localhost:8080/aircraft
```

### 2. Add an Aircraft

Adds a new aircraft to the priority queue.

* **Endpoint:** `POST /aircraft`
* **Response:** `201 Created`

```bash
curl -i -X POST http://localhost:8080/aircraft \
  -H "Content-Type: application/json" \
  -d '{
    "id": "AC-101",
    "type": "CARGO",
    "size": "LARGE",
    "priority": 10
  }'
```
*(Adjust JSON fields to match your `Aircraft` model properties.)*

### 3. Remove Highest-Priority Aircraft

Dequeues and removes the aircraft at the head of the priority queue.

* **Endpoint:** `DELETE /aircraft`
* **Response:** `204 No Content`

```bash
curl -i -X DELETE http://localhost:8080/aircraft
```


## Calling the API Without a UI (`curl`)

### Add a New Aircraft

```bash
curl -H "Accept: application/json" -H "Content-Type: application/json" \
  -X POST -d '{"type": "VIP", "size": "Small"}' \
  http://localhost:8080/aircraft

curl -H "Accept: application/json" -H "Content-Type: application/json" \
  -X POST -d '{"type": "Emergency", "size": "Large"}' \
  http://localhost:8080/aircraft
```

### List All Aircraft

```bash
curl -X GET http://localhost:8080/aircraft
```

### Dequeue Highest-Priority Aircraft

```bash
curl -X DELETE http://localhost:8080/aircraft
```
