// Single source of truth for portfolio content.
// Values wrapped in [brackets] come from the CV and still need confirming.

const repo = 'https://github.com/Peculiar-Faremi/job-application-tracker'
export const src = (path: string) => `${repo}/blob/main/${path}`

export const profile = {
  name: 'Peculiar Faremi',
  role: 'Backend Engineer',
  intro:
    'Hi, I am Peculiar. I build backend applications and APIs with a focus on system design, reliable data handling, and the engineering decisions that make software maintainable.',
  email: 'faremipeculiar@gmail.com',
  github: 'https://github.com/Peculiar-Faremi',
  linkedin: 'https://www.linkedin.com/in/peculiar-faremi-482b71258',
  cvUrl: '/peculiar-faremi-cv.pdf',
  targetRoles: ['Backend Developer', 'Python Developer', 'Software Engineer'],
  availability: 'Open to on-site, hybrid and remote roles',
}

export const primaryStack = ['Python', 'FastAPI', 'PostgreSQL', 'Redis', 'Docker']

export const navLinks = [
  { label: 'Experience', href: '#experience' },
  { label: 'Project', href: '#project' },
  { label: 'System Design', href: '#system-design' },
  { label: 'Decisions', href: '#decisions' },
  { label: 'Contact', href: '#contact' },
]

export type Role = {
  role: string
  organisation: string
  period: string
  location?: string
  summary: string
  responsibilities: string[]
  stack: string[]
}

export const roles: Role[] = [
  {
    role: 'Backend Engineer (Python)',
    organisation: 'EasyPower',
    period: '02/2026 — 08/2026',
    location: 'Remote',
    summary: 'Built and maintained the Python backend services and REST APIs behind the company’s web and internal tools.',
    responsibilities: [
      'Engineered and maintained Python backend services and REST APIs serving the company’s web and internal tools.',
      'Modelled PostgreSQL schemas and delivered versioned migrations with SQLAlchemy and Alembic.',
      'Introduced Redis caching and rate limiting to high-traffic endpoints, reducing repeated database load.',
      'Containerized services with Docker and supported deployments and production troubleshooting.',
    ],
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'Redis', 'Docker', 'GitHub Actions'],
  },
  {
    role: 'Junior Backend Developer',
    organisation: 'SterneHero',
    period: '01/2025 — 11/2025',
    location: 'Remote (Germany)',
    summary: 'Early team member on a multi-tenant SaaS platform that helps businesses and agencies manage their Google reviews.',
    responsibilities: [
      'Contributed backend features and data handling capabilities, including integrations with external APIs such as Google Places.',
      'Authored and maintained scripts to retrieve, clean and organize data from external sources.',
      'Resolved bugs, tested features and updated documentation for a fast-moving startup team.',
    ],
    stack: ['REST APIs', 'PostgreSQL', 'Third-party API integrations', 'Background jobs'],
  },
]

export const education = [
  {
    qualification: 'BSc Public Health',
    institution: 'Osun State University',
    period: '2024',
    note: 'Final-year project on physicians’ knowledge of PCOS and its treatment options. Collected, cleaned and analysed the dataset myself.',
  },
]

export const project = {
  title: 'Job Application Tracker',
  summary:
    'A REST API for logging job applications and moving each one through its stages. Users register, sign in with JWTs and only ever see their own records. Repeated reads are served from Redis, writes clear the cache, and the whole suite runs in CI before Render deploys.',
  links: [
    { label: 'Source', href: repo },
    { label: 'Swagger docs', href: 'https://job-application-tracker-6y8v.onrender.com/docs' },
    { label: 'Frontend', href: 'https://job-apply-tracking.netlify.app/' },
  ],
  features: [
    'Register and sign in with JWT access and refresh tokens',
    'Create applications with title, company, link, source and status',
    'Paginated listing with keyword search across title and company',
    'Filter by company; company names normalised to Title Case on input',
    'Update status through a PATCH endpoint; delete applications',
    'Redis read cache with 60 second expiry and per-user rate limiting',
  ],
  stack: [
    'FastAPI',
    'SQLAlchemy',
    'Alembic',
    'Pydantic',
    'PostgreSQL',
    'Redis',
    'python-jose (JWT)',
    'pytest',
    'Docker',
    'GitHub Actions',
    'Render',
  ],
  endpoints: [
    { method: 'POST', path: '/user', note: 'Register' },
    { method: 'POST', path: '/login', note: 'Access + refresh token' },
    { method: 'POST', path: '/refresh', note: 'New access token' },
    { method: 'POST', path: '/applications/create', note: 'Clears user cache' },
    { method: 'GET', path: '/applications/getall', note: 'Cached · rate limited' },
    { method: 'GET', path: '/applications/company', note: 'Cached · rate limited' },
    { method: 'PATCH', path: '/applications/{id}/status', note: 'Clears user cache' },
    { method: 'DELETE', path: '/applications/{id}', note: 'Clears user cache' },
    { method: 'GET', path: '/health', note: 'No DB or Redis call' },
  ],
}

export type Status = 'implemented' | 'proposed'

export type DesignTopic = {
  id: string
  letter: string
  title: string
  summary: string
  points: { text: string; status?: Status }[]
  reasoning: string
  code?: { file: string; href: string; snippet: string }
}

export const designTopics: DesignTopic[] = [
  {
    id: 'data',
    letter: 'C',
    title: 'Data management',
    summary:
      'PostgreSQL is the system of record. SQLAlchemy models define users and applications, and Alembic owns schema changes so every environment can be brought to the same revision with one command.',
    points: [
      { text: 'One SQLAlchemy session per request via the get_db dependency, always closed in a finally block.' },
      { text: 'Schema changes go through Alembic migrations (alembic upgrade head) rather than create_all in production.' },
      { text: 'Offset pagination: skip and limit are validated by FastAPI (limit 1–100, default 10).' },
      { text: 'Search uses case-insensitive ILIKE across job title and company.' },
      { text: 'Ownership is enforced in the query: every read, update and delete filters on user_id from the token.' },
    ],
    reasoning:
      'Filtering by user_id inside the service query, rather than checking ownership after loading a row, means another user’s record is never fetched at all. A missing or foreign record both return 404, which avoids revealing which IDs exist.',
    code: {
      file: 'app/services/applications.py',
      href: src('app/services/applications.py'),
      snippet: `application = db.query(models.Application).filter(
    models.Application.id == application_id,
    models.Application.user_id == user_id,
).first()
if not application:
    raise HTTPException(404, "Application not found")`,
    },
  },
  {
    id: 'caching',
    letter: 'D',
    title: 'Caching and consistency',
    summary:
      'List and company lookups are read far more often than they change, so their JSON responses are stored in Redis for 60 seconds. Any write for a user deletes that user’s cached lists.',
    points: [
      { text: 'Cache keys are namespaced per user and include every query parameter: applications:user:{id}:skip:{s}:limit:{l}:search:{q}.' },
      { text: 'Entries expire after 60 seconds (SET … EX 60) as a safety net.' },
      { text: 'Create, status update and delete run clear_user_cache, which SCANs applications:user:{id}:* and UNLINKs each key.' },
      { text: 'Invalidation currently runs as a route dependency, before the database commit. A concurrent read in that window could re-cache old data for up to 60 seconds.', status: 'implemented' },
      { text: 'Move invalidation to after a successful commit to close that window.', status: 'proposed' },
    ],
    reasoning:
      'Deleting keys on write is simpler and safer than updating cached lists in place, because one change can affect many paginated or filtered views. The short TTL bounds the cost of any key that invalidation misses.',
    code: {
      file: 'app/routers/applications.py',
      href: src('app/routers/applications.py'),
      snippet: `def clear_user_cache(current_user = Depends(get_current_user)):
    for key in r.scan_iter(f"applications:user:{current_user.id}:*"):
        r.unlink(key)`,
    },
  },
  {
    id: 'reliability',
    letter: 'E',
    title: 'Reliability and failure handling',
    summary:
      'The API is a single service with two dependencies. This is an honest account of what happens today when each one misbehaves, and what I would change next.',
    points: [
      { text: 'Invalid input is rejected by Pydantic and FastAPI Query validation with a 422 before any business logic runs.', status: 'implemented' },
      { text: 'Missing or foreign records return 404; bad credentials return 403; invalid tokens return 401; rate limits return 429.', status: 'implemented' },
      { text: 'On startup the app attempts a database connection and logs success or failure.', status: 'implemented' },
      { text: 'The lifespan handler closes the Redis connection pool on shutdown.', status: 'implemented' },
      { text: 'If Redis is unavailable, cached routes currently fail with a 500. Wrap cache reads and writes so they fall back to PostgreSQL.', status: 'proposed' },
      { text: 'Add a readiness check that verifies PostgreSQL and Redis, separate from the lightweight /health liveness route.', status: 'proposed' },
      { text: 'Configure pool_pre_ping on the SQLAlchemy engine so dropped connections on free hosting are detected and replaced.', status: 'proposed' },
    ],
    reasoning:
      'Redis holds nothing that cannot be rebuilt from PostgreSQL, so the right behaviour is to degrade to slower reads rather than fail. Writing that down as a proposal, not a feature, keeps the description accurate.',
  },
  {
    id: 'security',
    letter: 'F',
    title: 'Security',
    summary:
      'Authentication is stateless JWT. Authorisation is data isolation by user ID. Abuse is limited with Redis counters.',
    points: [
      { text: 'Passwords are hashed with bcrypt and a per-password salt; Pydantic validates email format on registration.' },
      { text: 'Login returns a short-lived access token and a longer-lived refresh token, each with an explicit type claim.' },
      { text: 'verify_access_token rejects refresh tokens and vice versa, so a refresh token cannot be used as a bearer token.' },
      { text: 'Listing and company routes: Reads allow 60 requests per user per 60 seconds, and writes (create, update, delete) allow 30. Signup and login are limited per IP address.'},
      { text: 'Login and Signup: 5 attempts per IP per 60 seconds, and 5 failed attempts per email triggers a 5 minute lockout.' },
      { text: 'Refresh tokens are not rotated or revocable yet; rotation with a Redis denylist is the next step.', status: 'proposed' },
    ],
    reasoning:
      'Separating token types with a claim is a small change that removes a whole class of misuse. Rate limiting by both IP and account protects against credential stuffing from one address and slow guessing against one account.',
    code: {
      file: 'app/oauth2.py',
      href: src('app/oauth2.py'),
      snippet: `payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
if payload.get("type") != "access":
    raise credentials_exceptions`,
    },
  },
  {
    id: 'testing',
    letter: 'G',
    title: 'Testing and deployment',
    summary:
      'Tests are destructive by design, so they run against their own PostgreSQL database and Redis database. CI runs them on every push, and Render only deploys a passing build.',
    points: [
      { text: 'conftest drops and recreates the test schema, then drop_all/create_all for each test.' },
      { text: 'An autouse fixture flushes Redis before every test so cached data and rate-limit counters never leak between tests.' },
      { text: 'get_db is replaced with dependency_overrides so routes use the test session.' },
      { text: 'Docker image: python:3.13, uvicorn bound to $PORT with an 8000 default; docker-compose adds Redis 7 locally.' },
      { text: 'GitHub Actions runs pytest with a Redis service container that must pass redis-cli ping first.' },
      { text: 'Hosting: Render (Docker, Frankfurt), Prisma Postgres in the same region, Upstash Redis, UptimeRobot on /health.' },
    ],
    reasoning:
      'Pointing tests at separate infrastructure means a misconfigured environment variable cannot wipe real data. Gating deployment on CI keeps the live demo in a known-good state.',
    code: {
      file: 'tests/conftest.py',
      href: src('tests/conftest.py'),
      snippet: `@pytest.fixture(autouse=True)
def clear_redis():
    r.flushdb()
    yield`,
    },
  },
]

export const lifecycle = [
  { step: 'Request', detail: 'Client sends JSON with a Bearer token.' },
  { step: 'Authenticate', detail: 'OAuth2PasswordBearer extracts the token; get_current_user decodes it, checks type=access and loads the user.' },
  { step: 'Rate limit', detail: 'Redis INCR on rate_limit:user:{id}; over 60 in 60 seconds returns 429.' },
  { step: 'Validate', detail: 'Pydantic schemas and Query constraints reject bad input with 422.' },
  { step: 'Cache', detail: 'Read routes check Redis first and return on a hit. Write routes clear the user’s keys.' },
  { step: 'Business logic', detail: 'Service functions apply rules, such as scoping every query to user_id.' },
  { step: 'Persist', detail: 'SQLAlchemy session commits to PostgreSQL; the session closes in finally.' },
  { step: 'Respond', detail: 'response_model serialises the result; misses are cached for 60 seconds.' },
]

export type ADR = {
  id: string
  title: string
  status: 'Accepted'
  context: string
  decision: string
  alternatives: string[]
  tradeoffs: string[]
  consequences: string[]
  refs: { label: string; href: string }[]
}

export const adrs: ADR[] = [
  {
    id: 'ADR 001',
    title: 'PostgreSQL for data persistence',
    status: 'Accepted',
    context:
      'Applications belong to users, have a fixed shape and need filtering, search and pagination. Records must survive restarts and redeploys on free hosting.',
    decision:
      'Use PostgreSQL as the system of record, accessed through SQLAlchemy, with schema changes managed by Alembic migrations.',
    alternatives: ['SQLite: simple, but a single file does not suit a containerised host with ephemeral disks.', 'MongoDB: flexible schema that this data model does not need.'],
    tradeoffs: ['Needs a managed database and a connection string per environment.', 'Migrations add a step to every schema change.'],
    consequences: [
      'Relational foreign key from applications to users makes ownership explicit.',
      'ILIKE search and OFFSET/LIMIT pagination come from the database directly.',
      'Tests need their own database because they drop tables (see ADR 004).',
    ],
    refs: [
      { label: 'app/models.py', href: src('app/models.py') },
      { label: 'app/database.py', href: src('app/database.py') },
      { label: 'alembic/', href: `${repo}/tree/main/alembic` },
    ],
  },
  {
    id: 'ADR 002',
    title: 'Redis caching for repeated reads',
    status: 'Accepted',
    context:
      'Listing and company lookups are the most frequent requests and return the same data until the user changes something. Each one is a database round trip to a remote host.',
    decision:
      'Cache serialised list responses in Redis with a 60 second expiry, keyed per user and per query parameter. Reuse the same Redis instance for rate-limit counters.',
    alternatives: ['No cache: simplest, every read hits PostgreSQL.', 'In-process memory cache: fast, but not shared across instances and lost on restart.'],
    tradeoffs: ['One more service to run, configure and test.', 'Cached data can be briefly stale, which ADR 003 addresses.'],
    consequences: [
      'Repeat reads avoid the database.',
      'Redis becomes a runtime dependency; graceful fallback when it is down is a proposed improvement.',
    ],
    refs: [
      { label: 'app/redis_client.py', href: src('app/redis_client.py') },
      { label: 'app/routers/applications.py', href: src('app/routers/applications.py') },
      { label: 'app/rate_limit.py', href: src('app/rate_limit.py') },
    ],
  },
  {
    id: 'ADR 003',
    title: 'Cache invalidation and data consistency',
    status: 'Accepted',
    context:
      'After editing an application, a user expects to see the change immediately. A cached list would otherwise show old data for up to 60 seconds, and one change can affect many cached pages and searches.',
    decision:
      'On create, status update and delete, delete every key matching applications:user:{id}:* using SCAN and UNLINK. Keep the 60 second TTL as a backstop.',
    alternatives: ['TTL only: simpler, but users see stale data after their own edits.', 'Update cached lists in place: precise, but complex across pagination and search variants.'],
    tradeoffs: ['The next read after a write is always a cache miss.', 'Invalidation runs before the commit, leaving a small race window.'],
    consequences: [
      'Users see their own changes on the next request.',
      'Per-user key namespacing means one user’s writes never clear another’s cache.',
      'Proposed: run invalidation after commit to remove the race.',
    ],
    refs: [{ label: 'clear_user_cache', href: src('app/routers/applications.py') }],
  },
  {
    id: 'ADR 004',
    title: 'Isolated test infrastructure',
    status: 'Accepted',
    context:
      'The test suite drops the database schema and flushes Redis so each test starts clean. Run against the wrong environment, that would destroy real data.',
    decision:
      'Use dedicated TEST_DATABASE_URL and TEST_REDIS_URL values. Override get_db in tests, flush Redis before every test, and run the suite in GitHub Actions with its own Redis service container.',
    alternatives: ['Transactions rolled back per test: faster, but does not cover Redis and hides commit behaviour.', 'Mocking the database and cache: fast, but does not test real queries.'],
    tradeoffs: ['Needs extra infrastructure and secrets in CI.', 'Recreating tables per test is slower than rollbacks.'],
    consequences: [
      'Tests exercise real PostgreSQL and Redis behaviour, including caching and rate limits.',
      'Tests are independent of order.',
      'Render deploys only after the suite passes.',
    ],
    refs: [
      { label: 'tests/conftest.py', href: src('tests/conftest.py') },
      { label: 'build-deploy.yml', href: src('.github/workflows/build-deploy.yml') },
    ],
  },
  {
    id: 'ADR 005',
    title: 'JWT access and refresh tokens',
    status: 'Accepted',
    context:
      'The API is consumed by Swagger and a separate static frontend on another domain, so cookie sessions would add cross-site complexity. Users should not have to log in every half hour.',
    decision:
      'Issue a short-lived access token and a longer-lived refresh token on login, both signed HS256 with a type claim. /refresh exchanges a valid refresh token for a new access token.',
    alternatives: ['Server-side sessions: revocable, but need shared storage and cross-site cookies.', 'Long-lived access token only: simpler, but a leaked token stays valid for longer.'],
    tradeoffs: ['Stateless tokens cannot be revoked before expiry.', 'Refresh tokens are currently reused rather than rotated.'],
    consequences: [
      'No session lookup per request beyond loading the user.',
      'Type checks stop refresh tokens being used as bearer tokens.',
      'Proposed: refresh rotation with a Redis denylist.',
    ],
    refs: [
      { label: 'app/oauth2.py', href: src('app/oauth2.py') },
      { label: 'app/routers/auth.py', href: src('app/routers/auth.py') },
    ],
  },
  {
    id: 'ADR 006',
    title: 'Docker containerisation and deployment',
    status: 'Accepted',
    context:
      'The app must run the same way locally, in CI and on Render, and the host assigns the port at runtime.',
    decision:
      'Package the API in a Docker image based on python:3.13 that runs uvicorn on ${PORT:-8000}. Use docker-compose locally with Redis 7. Deploy the image on Render after GitHub Actions passes, with a lightweight /health route for the uptime monitor.',
    alternatives: ['Native Python runtime on the host: fewer files, but environment drift between machines.', 'Serverless functions: scale to zero, but a poor fit for persistent Redis and DB pools.'],
    tradeoffs: ['Image builds add time to each deploy.', 'Free tier sleeps when idle, so a monitor pings /health every 5 minutes.'],
    consequences: [
      'One artefact runs everywhere.',
      '/health returns immediately without touching PostgreSQL or Redis, so keep-alive pings are cheap.',
    ],
    refs: [
      { label: 'Dockerfile', href: src('Dockerfile') },
      { label: 'docker-compose.yml', href: src('docker-compose.yml') },
      { label: 'app/main.py', href: src('app/main.py') },
    ],
  },
]

export type Note = { title: string; excerpt: string; date: string; href: string; topic: string }

// Add published articles here; the section shows only what is listed.
export const notes: Note[] = []

export const interests = [
  {
    title: 'Volunteering',
    image: '/interests/volunteering.png',
    text: 'Giving time to community work keeps me close to the people software is meant to serve.',
  },
  {
    title: 'Music',
    image: '/interests/music.png',
    text: 'Usually on in the background while I work through a problem.',
  },
  {
    title: 'Watching movies',
    image: '/interests/movies.png',
    text: 'I enjoy a well-told story and the craft that goes into building one.',
  },
  {
    title: 'Reading',
    image: '/interests/reading.png',
    text: 'Technical books for work, and anything with a good argument for everything else.',
  },
]
