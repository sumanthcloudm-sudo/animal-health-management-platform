# Animal Health Management Platform

A portfolio-grade veterinary clinic management application built with **React + TypeScript** and **Java 21 + Spring Boot**. It models common animal-care workflows: registering animal patients, maintaining clinical records, tracking vaccinations, and reviewing upcoming care.

> This is an independent educational portfolio project. It is not affiliated with, endorsed by, or an official product of Zoetis. Use synthetic data only; this application is not a medical device and does not provide veterinary diagnosis or treatment advice.

## Project highlight: From fragmented animal-care information to a connected patient journey

### The problem I wanted to solve

Animal-care work is not just about registering an animal or recording one clinic visit. A care team needs to understand the patient's identity, who is responsible for the animal, what happened during previous visits, which vaccinations were given, and what follow-up is coming next.

In a busy clinic, those details can be spread across separate screens, spreadsheets, paper notes, or conversations. When information is difficult to find or is not linked to the correct animal, staff may need to repeat questions, reconstruct history, or manually check whether a vaccination is due. A veterinarian who does not have a clear view of earlier care can lose valuable context. A manager may also struggle to see overdue follow-ups or understand which changes were made and by whom.

This project addresses that workflow problem with one connected, role-aware animal health record: **one animal, one profile, and a visible care history.**

> **The product idea:** Make the next correct action easier for the care team by bringing patient identity, owner information, clinical history, vaccination history, and upcoming-care signals together.

### What I designed and resolved

| Operational problem | What the application provides | Why it matters |
|---|---|---|
| Animal details are difficult to locate consistently | Searchable animal registry with species filtering and individual animal profiles | Staff can find the patient and review key details from one place. |
| Owner details and patient history can become disconnected | Animal profile links patient information, owner contact details, clinical visits, and vaccinations | The team can understand the animal's context without piecing together separate lists. |
| Clinical notes are hard to review across patients | Structured clinical-record workflow with animal-specific history filtering | A care provider can focus on the selected animal's recorded visits. |
| Vaccination status is easy to overlook when tracked manually | Vaccination history, due-date tracking, upcoming list, and overdue indicators | The team gets a practical follow-up view instead of relying only on memory. |
| Managers lack a quick operational snapshot | Dashboard counts for overdue vaccinations, vaccinations due in the next 30 days, and visits in the last 30 days | The dashboard highlights follow-up work and recent activity. |
| Changes need accountability | Database audit events for supported animal, clinical-record, and vaccination operations | Administrators can review who performed recorded actions and when. |
| Different users need different permissions | JWT authentication and Staff, Veterinarian, and Admin authorization rules | Access to clinical actions and administrative audit history is controlled by role. |
| Local setup can differ between developers | Docker Compose stack with PostgreSQL, Spring Boot API, and React/Nginx web application; Flyway manages production-profile schema changes | The project can be started as a consistent multi-service environment. |
| A feature can appear to work but fail in integration | Backend tests, frontend tests/build, PostgreSQL Docker smoke test, and Playwright browser workflow in GitHub Actions | Automated checks cover important layers of the application, not just compilation. |

### The end-to-end workflow

1. **Register the patient:** Staff creates an animal record and captures the relevant owner/contact information.
2. **Open the animal's profile:** The team sees the patient details and the history associated with that animal.
3. **Record care:** An authorized Veterinarian records a clinical visit or vaccination.
4. **Review continuity:** The team filters clinical and vaccination records by animal instead of searching unrelated records.
5. **Plan follow-up:** The dashboard surfaces overdue vaccinations and vaccinations due in the next 30 days, alongside recent visit activity.
6. **Review accountability:** An Admin can inspect the available audit history for supported changes.

The design is intentionally centered on the animal's longitudinal record rather than treating registration, visits, and vaccinations as unrelated CRUD screens.

### Engineering decisions behind the solution

- **Java 21 + Spring Boot:** REST APIs, service-layer business logic, request validation, dependency injection, and persistence.
- **React + TypeScript + Vite:** A component-based user interface with typed API interactions and role-aware views.
- **Spring Security + JWT + BCrypt:** Token-based authentication, hashed passwords, and server-side role authorization.
- **H2 and PostgreSQL:** Lightweight local development with an in-memory database and a PostgreSQL-backed Docker deployment profile.
- **Flyway + Hibernate validation:** Versioned database migrations in the PostgreSQL profile, with Hibernate validating the resulting schema rather than silently changing it.
- **Docker Compose + Nginx:** A repeatable local stack in which the web application routes API requests to the backend.
- **Automated tests + GitHub Actions:** Backend unit tests, frontend tests and build, a PostgreSQL-backed Docker smoke workflow, and a Playwright end-to-end user journey.
- **OOP and maintainable design:** Separation between controllers, services, and persistence; focused responsibilities; dependency injection; and a Strategy contract for vaccination-status calculation.

### What makes this project meaningful

The important part is not the number of screens. It is the connection between the workflows:

- A vaccination belongs to an identifiable animal, not just a row in a generic list.
- A clinical visit contributes to that animal's history.
- The dashboard turns stored dates and visits into follow-up visibility.
- Role rules distinguish everyday staff work from veterinarian and administrator responsibilities.
- Automated integration checks exercise the application across its UI, API, and database boundary.

That is the product thinking behind the implementation: **capture information once, connect it to the right patient, make its history easier to review, and make follow-up work visible.**

### Scope and honesty

This is an independently developed educational portfolio application inspired by common animal-health and veterinary practice workflows. It is not a Zoetis product, a deployment for a real clinic, or a validated clinical system. It uses synthetic data and does not diagnose animals or recommend treatment.

The current scope demonstrates patient registration, clinical records, vaccination tracking, dashboard visibility, role-based access, and application audit events. It does not claim to provide appointment scheduling, billing, pharmacy/inventory, laboratory integrations, external medical-device integrations, or production-grade tamper-proof audit storage. The audit events are database records; a production deployment would need separately controlled append-only log storage, operational monitoring, backup/recovery, privacy controls, and security review.

## Features

- Animal patient registry with search and species filtering
- Register and update animal profiles
- Record clinical visits and notes from the React workspace
- Track vaccination history and upcoming due dates from the React workspace
- Dashboard insights: overdue vaccinations, vaccinations due in the next 30 days, and visits in the last 30 days
- Upcoming vaccination list and recent clinical-visit activity
- Detailed animal profile with patient details, owner contact information, clinical history, and vaccination history
- Animal-specific filters for clinical records and vaccination history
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
| Testing | JUnit 5, Mockito, Vitest, React Testing Library, Playwright |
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

## API documentation

Swagger UI is available at `http://localhost:8080/swagger-ui/index.html`. The OpenAPI JSON document is available at `/v3/api-docs`. Use the **Authorize** control in Swagger UI and enter `Bearer <token>` after logging in to test protected endpoints.

## Audit history

The API writes an audit event in the same database transaction when an animal is created, updated, or deleted; a clinical record is created or deleted; or a vaccination is recorded. Each event stores the authenticated username (or `system` when no authenticated principal exists), action, entity type and ID, a short description, and creation timestamp. Only administrators can read the paginated audit endpoint. These rows are application audit records, not tamper-proof WORM storage; production deployments should restrict database write access and export logs to a separately controlled append-only system.

## Authentication and roles

- Send `Authorization: Bearer <token>` with protected API requests.
- Public registration at `/api/auth/register` creates Staff users only; it never accepts a role from the caller.
- Any authenticated role can read animal, clinical-record, and vaccination data and can register or update animal profiles.
- Veterinarians and administrators can create clinical records and vaccinations.
- Only administrators can delete animal records, delete clinical records, and read the paginated audit history.
- Administrator accounts must be provisioned through a controlled operator process; do not expose public administrator registration.
- For production, use PostgreSQL, set a unique high-entropy `JWT_SECRET` through a secret manager, enable HTTPS, and implement token refresh/revocation and centralized audit controls.

## Verify the Docker deployment

After completing the Docker Compose setup above, run these checks from the repository root.

1. Confirm that all three services are running and healthy:

```bash
docker compose ps
curl --fail http://localhost:3000/health
docker compose exec api curl --fail http://localhost:8080/actuator/health
```

2. Register a test Staff account. Use a new username if you run this more than once:

```bash
curl --fail --include --request POST http://localhost:3000/api/auth/register \
  --header "Content-Type: application/json" \
  --data '{"username":"demo-staff-01","password":"StrongPassword123"}'
```

The response should be HTTP 201 and contain a JWT token and the `STAFF` role. Copy the token from the response.

3. Use the copied token to call a protected endpoint. Replace `YOUR_JWT_TOKEN` with the token returned above:

```bash
curl --include http://localhost:3000/api/animals \
  --header "Authorization: Bearer YOUR_JWT_TOKEN"
```

A successful authenticated request should return HTTP 200. A request without a token should return HTTP 401.

4. Confirm that the API started with the PostgreSQL production profile and that Flyway completed before Hibernate schema validation:

```bash
docker compose logs api
docker compose logs db
```

Look for successful application startup and Flyway migration output. If startup fails, inspect these logs before retrying.

To stop the stack without deleting PostgreSQL data:

```bash
docker compose down
```


## 10-minute project demo

Use synthetic animal and owner information only. Start the application with Docker Compose using the instructions in **Run locally → Option B**, then open `http://localhost:3000`. Prepare the demo accounts before the meeting: public registration creates a Staff account; use an operator-provisioned Veterinarian account to demonstrate clinical and vaccination entry, and an operator-provisioned Admin account to demonstrate audit history.

| Time | Demonstration | What to explain |
|---|---|---|
| 0:00–1:00 | Architecture | React + TypeScript UI, Spring Boot REST API, PostgreSQL, Flyway migrations, Docker Compose, and GitHub Actions CI. |
| 1:00–2:00 | Sign in | Register or sign in as Staff. Explain JWT authentication, BCrypt password hashing, and least-privilege public registration. |
| 2:00–4:00 | Animal registry and profile | Register a synthetic animal, search/filter the registry, open its profile, and show owner details and linked history. |
| 4:00–6:00 | Clinical and vaccination workflows | Sign in as Veterinarian. Add a clinical visit and vaccination, then show the animal-specific history filters and due-date information. |
| 6:00–7:00 | Dashboard | Explain overdue vaccinations, vaccinations due in the next 30 days, recent visits, and the upcoming-care list. |
| 7:00–8:30 | API and security | Open Swagger UI, authorize with a JWT, show a protected request, then explain that an unauthenticated request receives HTTP 401 and Staff cannot access Admin-only audit history. |
| 8:30–9:15 | Audit history | Sign in as Admin and show the recorded change events. Explain that these are database audit records, not tamper-proof WORM storage. |
| 9:15–10:00 | Automated quality checks | Show the successful GitHub Actions run: backend tests, frontend tests/build, Docker Compose PostgreSQL smoke test, and Playwright browser test. |

**Demo tip:** Prepare the accounts and sample records in advance so the presentation focuses on the workflow rather than typing test data. If a Veterinarian or Admin account is not available, explain the role restrictions instead of claiming to demonstrate those privileged actions.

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
- [ ] Server-side pagination and additional advanced filtering
- [ ] Production cloud deployment, HTTPS, and centralized observability
- [x] Playwright browser end-to-end test for Staff registration and animal patient registration

## License

MIT
