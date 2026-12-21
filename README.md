# Animal Health Management Platform

A portfolio-grade veterinary clinic management application built with **React + TypeScript** and **Java 21 + Spring Boot**. It models common animal-care workflows: registering animal patients, maintaining clinical records, tracking vaccinations, and reviewing upcoming care.

> This is an independent educational portfolio project. It is not affiliated with, endorsed by, or an official product of Zoetis. Use synthetic data only; this application is not a medical device and does not provide veterinary diagnosis or treatment advice.

## Features

- Animal patient registry with search and species filtering
- Register and update animal profiles
- Record clinical visits and notes from the React workspace
- Track vaccination history and upcoming due dates from the React workspace
- Dashboard summary and upcoming vaccination view
- REST API validation and consistent error responses
- JWT authentication, BCrypt password hashing, and role-based API permissions
- Audit events for animal, clinical-record, and vaccination changes
- Staff self-registration with least-privilege Staff role
- PostgreSQL production profile with Flyway versioned schema migrations and H2 for local development
- Unit tests and GitHub Actions CI

## Technology

| Layer | Technology |
|---|---|
| UI | React, TypeScript, Vite |
| API | Java 21, Spring Boot, Spring Web, Spring Data JPA, Bean Validation, Spring Security, JWT |
| Database | H2 (local), PostgreSQL (Docker) |
| Testing | JUnit 5, Mockito, Vitest, React Testing Library |
| Engineering | OOP, SOLID, Strategy pattern, REST, Docker, GitHub Actions |

## Repository layout

```text
animal-health-management-platform/
├── backend/                 # Spring Boot REST API
├── frontend/                # React + TypeScript web application
├── docker-compose.yml       # PostgreSQL for local development
└── .github/workflows/       # Continuous integration
```

## Prerequisites

- Java 21
- Node.js 20 or later and npm
- Maven 3.9+ (or use the Maven wrapper if added)
- Docker Desktop (optional; only needed for PostgreSQL)

## Run locally

### Option A: Run the API and UI directly

The default local profile uses an in-memory H2 database. Hibernate creates and updates the local schema automatically. Flyway is disabled for H2 and enabled in the PostgreSQL production profile, where the versioned SQL migration runs before Hibernate validates the schema.

Terminal 1:

```bash
cd backend
mvn spring-boot:run
```

Terminal 2:

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173. The API is at http://localhost:8080, Swagger UI is at http://localhost:8080/swagger-ui/index.html, the OpenAPI document is at http://localhost:8080/v3/api-docs, and the health endpoint is http://localhost:8080/actuator/health.

The default JWT secret is for local development only. Set `JWT_SECRET` to a unique random value of at least 32 UTF-8 bytes before sharing the application.

### Option B: Run the full Docker Compose stack

Requirements: Docker Desktop or Docker Engine with the Compose plugin.

From the repository root:

```bash
cp .env.example .env
```

Edit `.env` and replace both placeholder values. Use a strong database password and a unique random JWT secret of at least 32 UTF-8 bytes. Do not commit the real `.env` file.

Build and start PostgreSQL, the Spring Boot API, and the React/Nginx frontend:

```bash
docker compose up --build -d
docker compose ps
```

Open http://localhost:3000. Nginx serves the React application and forwards `/api` requests to the backend. The API waits for PostgreSQL to become healthy, then Flyway creates the database schema before Hibernate validates it.

Useful operations:

```bash
docker compose logs -f api
docker compose logs -f web
docker compose down
```

To remove the database volume and all local database data as well:

```bash
docker compose down -v
```

This last command is destructive. Do not use it if you need to keep the local PostgreSQL data.

## API overview

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Register a Staff account (password must be at least 12 characters) |
| POST | `/api/auth/login` | Authenticate and receive a JWT |
| GET | `/api/audit?page=0&size=20` | Admin-only paginated audit history (newest first) |
| GET | `/api/animals` | List animals; optional `q` and `species` filters |
| GET | `/api/animals/{id}` | Get one animal |
| POST | `/api/animals` | Register an animal |
| PUT | `/api/animals/{id}` | Update an animal |
| DELETE | `/api/animals/{id}` | Delete an animal |
| GET | `/api/dashboard/summary` | Dashboard counts |
| GET | `/api/vaccinations` | List vaccination records |
| POST | `/api/vaccinations` | Record a vaccination |
| GET | `/api/vaccinations?animalId={id}` | List vaccinations for an animal |
| GET | `/api/vaccinations?upcoming=true` | List vaccinations due in the next 90 days |
| GET | `/api/clinical-records` | List clinical records |
| GET | `/api/clinical-records?animalId={id}` | List clinical records for one animal |
| GET | `/api/clinical-records/{id}` | Get one clinical record |
| POST | `/api/clinical-records` | Create a clinical visit record |
| DELETE | `/api/clinical-records/{id}` | Delete a clinical record |

## API documentation\n\nSwagger UI is available at `http://localhost:8080/swagger-ui/index.html`. The OpenAPI JSON document is available at `/v3/api-docs`. Use the **Authorize** control in Swagger UI and enter `Bearer <token>` after logging in to test protected endpoints.\n\n## Audit history

The API writes an audit event in the same database transaction when an animal is created, updated, or deleted; a clinical record is created or deleted; or a vaccination is recorded. Each event stores the authenticated username (or `system` when no authenticated principal exists), action, entity type and ID, a short description, and creation timestamp. Only administrators can read the paginated audit endpoint. These rows are application audit records, not tamper-proof WORM storage; production deployments should restrict database write access and export logs to a separately controlled append-only system.

## Authentication and roles

- Send `Authorization: Bearer <token>` with protected API requests.
- Public registration at `/api/auth/register` creates Staff users only; it never accepts a role from the caller.
- Authenticated users can read animal, clinical, and vaccination data. Veterinarians and administrators can create clinical records and vaccinations. Only administrators can delete animal or clinical records.
- Administrator accounts must be provisioned through a controlled operator process; do not expose public administrator registration.
- For production, replace the local H2 database, set a unique high-entropy `JWT_SECRET` through a secret manager, enable HTTPS, and add token refresh/revocation and audit controls.

## Engineering practices demonstrated

- **Encapsulation:** domain entities protect their state through constructors and methods.
- **Abstraction:** service interfaces separate API orchestration from persistence.
- **Polymorphism / Strategy:** vaccination status calculation is delegated to a strategy contract.
- **SOLID:** controllers remain thin; business rules live in services; dependencies are injected.
- **Validation:** request DTOs validate input at the API boundary.
- **Testing:** service and UI behavior are covered by automated tests.

## Sample data

The application starts with an empty database. Register a few synthetic animal records from the UI to explore the workflow.

## Roadmap

- [ ] Add a controlled administrator-provisioning process (public registration creates Staff only)
- [x] JWT authentication and role-based API authorization
- [x] Audit history for animal, clinical, and vaccination changes
- [x] PostgreSQL configuration and Flyway schema migration
- [x] Docker Compose stack for PostgreSQL, API, and web UI
- [ ] Pagination and advanced filtering
- [ ] Production cloud deployment, HTTPS, and centralized observability
- [ ] End-to-end browser tests

## License

MIT
