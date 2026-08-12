import Navbar from "../components/Navbar";

// Fun, detailed project guide — good for learning + presentations.

function HowItWorksPage() {
  return (
    <>
      <Navbar />
      <main className="page content-page overview-page">
        <h1>How It Works</h1>
        <p className="subtitle">
          Think of this app like a nightclub: the Login page is the door, the backend is the
          bouncer, the database is the guest list, and the JWT token is your wristband.
          Once you have the wristband, you can walk into the private rooms (Home, Contact, this page).
        </p>

        {/* ========== BIG PICTURE ========== */}
        <section className="explain-block">
          <h2>The big picture (30 seconds)</h2>
          <p>
            You built a <strong>full-stack authentication app</strong>. That means:
          </p>
          <ul className="explain-list">
            <li>
              <strong>Frontend</strong> = the screens people click on (React)
            </li>
            <li>
              <strong>Backend</strong> = the brain that checks passwords and gives tokens (Express)
            </li>
            <li>
              <strong>Database</strong> = where user accounts live forever (PostgreSQL + Prisma + Neon)
            </li>
          </ul>
          <p>
            They talk to each other through <strong>APIs</strong> — short messages like
            “please log this person in” and “here is your token.”
          </p>
        </section>

        {/* ========== FOLDERS ========== */}
        <section className="explain-block">
          <h2>Your project folders (where everything lives)</h2>
          <ul className="explain-list">
            <li>
              <code>frontend/my-app</code> — React app (Login, Home, Contact, How It Works)
            </li>
            <li>
              <code>backend</code> — Express server (login/register APIs, JWT check)
            </li>
            <li>
              <code>backend/prisma</code> — database blueprint + seed user
            </li>
            <li>
              <code>backend/.env</code> — secrets (database URL, JWT secret, port) — never share this
            </li>
            <li>
              <code>frontend/my-app/.env</code> — tells React where the backend is (
              <code>VITE_API_URL=http://localhost:5000</code>)
            </li>
          </ul>
        </section>

        {/* ========== FULL FLOW ========== */}
        <section className="explain-block">
          <h2>The full login flow (story mode)</h2>
          <p>Imagine you type:</p>
          <p>
            Email: <code>test@example.com</code> · Password: <code>password123</code>
          </p>
          <ol className="explain-list numbered">
            <li>
              <strong>You click “Log in”</strong> on the React page.
            </li>
            <li>
              React packages your email + password into a JSON message and sends it to the backend:
              <br />
              <code>POST http://localhost:5000/api/auth/login</code>
            </li>
            <li>
              Express receives it in <code>authController.js</code> (the login function).
            </li>
            <li>
              Prisma asks Neon/PostgreSQL: “Do we have a user with this email?”
            </li>
            <li>
              If yes, <strong>bcrypt</strong> compares your typed password with the stored hash
              (not the real password text — only a scrambled version).
            </li>
            <li>
              If it matches, the backend creates a <strong>JWT token</strong> signed with{" "}
              <code>JWT_SECRET</code> from <code>.env</code>.
            </li>
            <li>
              Backend replies with something like:
              <br />
              <code>{`{ "message": "Login successful", "token": "eyJ...", "user": { ... } }`}</code>
            </li>
            <li>
              React saves the token in <code>localStorage</code> (browser memory) and navigates to{" "}
              <code>/home</code>.
            </li>
            <li>
              <code>ProtectedRoute</code> sees the token and lets you in. No token? Back to Login.
            </li>
          </ol>
          <p className="callout">
            Wrong password? Same story, but step 5 fails → backend returns{" "}
            <code>401 Invalid email or password</code> → React shows a red error. No wristband, no entry.
          </p>
        </section>

        {/* ========== FRONTEND DETAILS ========== */}
        <section className="explain-block">
          <h2>Frontend deep dive (React)</h2>
          <p>What each important file does:</p>
          <ul className="explain-list">
            <li>
              <code>App.jsx</code> — the map of pages (routes). Decides which URL shows which page.
            </li>
            <li>
              <code>LoginPage.jsx</code> — form + <code>fetch</code> call to the login API.
            </li>
            <li>
              <code>ProtectedRoute.jsx</code> — gatekeeper. “Got a token? Enter. No token? Login.”
            </li>
            <li>
              <code>Navbar.jsx</code> — Home / Contact Us / How It Works + Log out button.
            </li>
            <li>
              <code>HomePage.jsx</code>, <code>ContactPage.jsx</code>, this page — private screens.
            </li>
          </ul>
          <p>
            <strong>React Router</strong> changes pages without refreshing the whole website.
            That’s why URLs like <code>/home</code> and <code>/contact</code> feel instant.
          </p>
          <p>
            <strong>Log out</strong> simply deletes the token from <code>localStorage</code>.
            No token = you’re a guest again.
          </p>
        </section>

        {/* ========== BACKEND DETAILS ========== */}
        <section className="explain-block">
          <h2>Backend deep dive (Express)</h2>
          <ul className="explain-list">
            <li>
              <code>src/index.js</code> — starts the server, turns on CORS + JSON reading, attaches routes.
            </li>
            <li>
              <code>src/routes/authRoutes.js</code> — URL paths for register/login.
            </li>
            <li>
              <code>src/controllers/authController.js</code> — the actual login/register logic.
            </li>
            <li>
              <code>src/middleware/authMiddleware.js</code> — checks JWT on protected API routes.
            </li>
            <li>
              <code>src/lib/prisma.js</code> — one shared database client.
            </li>
          </ul>
          <p>
            <strong>CORS</strong> is allowed so your React app on port <code>5173</code> can talk to
            the backend on port <code>5000</code> (different ports = different “websites” to the browser).
          </p>
        </section>

        {/* ========== APIs ========== */}
        <section className="explain-block">
          <h2>APIs — your menu of server actions</h2>
          <p>An API endpoint is just a specific URL + method that does one job.</p>

          <h3>1) Register</h3>
          <p>
            <code>POST /api/auth/register</code>
          </p>
          <p>Body example:</p>
          <pre className="code-block">{`{
  "email": "new@example.com",
  "password": "mypassword"
}`}</pre>
          <p>
            What it does: hashes the password with bcrypt, saves the user in the database,
            returns success (does not log you in automatically in our version).
          </p>

          <h3>2) Login</h3>
          <p>
            <code>POST /api/auth/login</code>
          </p>
          <p>Body example:</p>
          <pre className="code-block">{`{
  "email": "test@example.com",
  "password": "password123"
}`}</pre>
          <p>
            Success response includes a <strong>token</strong>. That token is your wristband.
          </p>

          <h3>3) Protected “who am I?” route</h3>
          <p>
            <code>GET /api/me</code>
          </p>
          <p>Header example:</p>
          <pre className="code-block">{`Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`}</pre>
          <p>
            If the token is valid → you get user info. If missing/fake/expired →{" "}
            <code>Access denied</code>.
          </p>
        </section>

        {/* ========== DATABASE ========== */}
        <section className="explain-block">
          <h2>Database story (Prisma + Neon)</h2>
          <p>
            We did <strong>not</strong> install PostgreSQL on your laptop. We used{" "}
            <strong>Neon</strong> (cloud PostgreSQL) and connected with a{" "}
            <code>DATABASE_URL</code>.
          </p>
          <ul className="explain-list">
            <li>
              <code>schema.prisma</code> — describes the <code>User</code> table (id, email, password, dates)
            </li>
            <li>
              <strong>Migration</strong> — creates/updates the real table in Neon
            </li>
            <li>
              <strong>Seed</strong> — inserts the test user so demos are easy:
              <br />
              <code>test@example.com</code> / <code>password123</code>
            </li>
          </ul>
          <p className="callout">
            Fun fact: open <code>npx prisma studio</code> in the backend folder and you can see the
            user rows like a spreadsheet. Great for demos.
          </p>
        </section>

        {/* ========== SECURITY ========== */}
        <section className="explain-block">
          <h2>Security in plain English</h2>
          <ul className="explain-list">
            <li>
              <strong>bcrypt hash</strong> = scrambled password. Even if someone steals the database,
              they don’t get the real password text.
            </li>
            <li>
              <strong>JWT</strong> = signed note saying “user X logged in, valid until time Y.”
              Signed with <code>JWT_SECRET</code>, so fakes are rejected.
            </li>
            <li>
              <strong>.env secrets</strong> stay off GitHub (<code>.gitignore</code>). Code never hardcodes passwords.
            </li>
            <li>
              Frontend protection stops casual browsing. Backend JWT check is the real security for APIs.
            </li>
          </ul>
        </section>

        {/* ========== TWO PROTECTIONS ========== */}
        <section className="explain-block">
          <h2>Two locks on the door (important for your presentation)</h2>
          <ol className="explain-list numbered">
            <li>
              <strong>Frontend lock:</strong> <code>ProtectedRoute</code> checks{" "}
              <code>localStorage.token</code>. Good for UX (hide private pages).
            </li>
            <li>
              <strong>Backend lock:</strong> <code>verifyToken</code> middleware checks the JWT.
              Good for real security (API can’t be used without a valid token).
            </li>
          </ol>
          <p>
            Say this tomorrow: “I protect pages in React, and I also protect sensitive API routes
            with JWT middleware.”
          </p>
        </section>

        {/* ========== DEMO SCRIPT ========== */}
        <section className="explain-block">
          <h2>Demo script (say this out loud)</h2>
          <ol className="explain-list numbered">
            <li>
              “Here is my React login page — the frontend.”
            </li>
            <li>
              “I’ll try a wrong password… see? Clear error from the API.”
            </li>
            <li>
              “Now the correct test user… login succeeds, token is saved, I’m redirected to Home.”
            </li>
            <li>
              “Navbar links are protected routes: Home, Contact, How It Works.”
            </li>
            <li>
              “Backend uses Express + Prisma + Neon. Passwords are hashed with bcrypt. Auth uses JWT.”
            </li>
            <li>
              “When I log out, the token is removed and private pages are blocked again.”
            </li>
          </ol>
        </section>

        {/* ========== RUN ========== */}
        <section className="explain-block">
          <h2>How to run it (cheat sheet)</h2>
          <p>
            <strong>Terminal 1 — Backend</strong>
          </p>
          <pre className="code-block">{`cd backend
npm run dev
# http://localhost:5000`}</pre>
          <p>
            <strong>Terminal 2 — Frontend</strong>
          </p>
          <pre className="code-block">{`cd frontend/my-app
npm run dev
# http://localhost:5173`}</pre>
        </section>

        {/* ========== QUICK MEMORY ========== */}
        <section className="explain-block">
          <h2>One-line memory helpers</h2>
          <ul className="explain-list">
            <li>
              <strong>React</strong> = face of the app
            </li>
            <li>
              <strong>Express</strong> = brain of the app
            </li>
            <li>
              <strong>Prisma/Neon</strong> = memory of the app
            </li>
            <li>
              <strong>bcrypt</strong> = password scrambler
            </li>
            <li>
              <strong>JWT</strong> = wristband after login
            </li>
            <li>
              <strong>API</strong> = the conversation between face and brain
            </li>
          </ul>
          <p className="callout">
            You’ve got this. Keep it simple, show the flow live, and use those one-liners if you get stuck.
          </p>
        </section>
      </main>
    </>
  );
}

export default HowItWorksPage;
