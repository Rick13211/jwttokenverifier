export default function Home() {
  return (
    <main style={{ padding: '2rem', fontFamily: 'system-ui, sans-serif' }}>
      <h1>🔐 JWT Authentication API</h1>
      <p>Welcome to the JWT Authentication API built with Next.js and MongoDB.</p>

      <h2>Available Endpoints:</h2>
      <ul>
        <li>
          <strong>POST /api/auth/register</strong> - Register a new user
          <br />
          <code>{"{ email, password, name }"}</code>
        </li>
        <li>
          <strong>POST /api/auth/login</strong> - Login and get JWT token
          <br />
          <code>{"{ email, password }"}</code>
        </li>
        <li>
          <strong>GET /api/auth/verify</strong> - Verify token and get user details
          <br />
          <code>Authorization: Bearer &lt;token&gt;</code>
        </li>
        <li>
          <strong>GET /api/auth/me</strong> - Get current user (protected route example)
          <br />
          <code>Authorization: Bearer &lt;token&gt;</code>
        </li>
      </ul>

      <h2>Getting Started:</h2>
      <ol>
        <li>Install dependencies: <code>npm install</code></li>
        <li>Configure your MongoDB URL in <code>.env.local</code></li>
        <li>Run development server: <code>npm run dev</code></li>
        <li>Test the API using Postman, curl, or any HTTP client</li>
      </ol>

      <p>
        <strong>Documentation:</strong> See <code>README.md</code> for detailed API documentation.
      </p>
    </main>
  );
}
