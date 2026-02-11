console.log('Starting API tests...\n');

async function testRegister() {
  console.log('TEST 1: Register User');
  try {
    const response = await fetch('http://localhost:3000/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'test@example.com',
        password: 'password123',
        name: 'Test User'
      })
    });
    const data = await response.json();
    console.log('Status:', response.status);
    console.log('Response:', JSON.stringify(data, null, 2));
    return data;
  } catch (error) {
    console.error('Registration Error:', error.message);
    return null;
  }
}

// Test 2: Login User
async function testLogin() {
  console.log('\nTEST 2: Login User');
  try {
    const response = await fetch('http://localhost:3000/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'test@example.com',
        password: 'password123'
      })
    });
    const data = await response.json();
    console.log('Status:', response.status);
    console.log('Response:', JSON.stringify(data, null, 2));
    return data;
  } catch (error) {
    console.error('Login Error:', error.message);
    return null;
  }
}

// Test 3: Verify Token
async function testVerify(token) {
  console.log('\nTEST 3: Verify Token');
  try {
    const response = await fetch('http://localhost:3000/api/auth/verify', {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const data = await response.json();
    console.log('Status:', response.status);
    console.log('Response:', JSON.stringify(data, null, 2));
    return data;
  } catch (error) {
    console.error('Verification Error:', error.message);
    return null;
  }
}

// Test 4: Protected Route
async function testProtectedRoute(token) {
  console.log('\nTEST 4: Protected Route (/api/auth/me)');
  try {
    const response = await fetch('http://localhost:3000/api/auth/me', {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const data = await response.json();
    console.log('Status:', response.status);
    console.log('Response:', JSON.stringify(data, null, 2));
    return data;
  } catch (error) {
    console.error('Protected Route Error:', error.message);
    return null;
  }
}

// Run all tests
async function runTests() {
  const registerResult = await testRegister();
  
  const loginResult = await testLogin();
  if (!loginResult || !loginResult.token) {
    console.error('\n❌ Cannot continue - login failed');
    return;
  }
  
  const token = loginResult.token;
  console.log('\n📝 Token received:', token.substring(0, 50) + '...');
  
  await testVerify(token);
  await testProtectedRoute(token);
  
  console.log('\n✅ All tests completed!');
}

runTests();
