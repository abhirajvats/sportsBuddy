// js/app.js

// Import necessary modules
import { login, register, onAuthStateChanged, updateNavbar, assignRole, getUserRole } from './modules/auth.js';
import { logout } from './modules/auth.js'; // Ensure logout function is imported


import { loadUserDashboard } from './modules/userDashboard.js';
import { loadAdminDashboard } from './modules/adminDashboard.js';
import { getUserProfile, createUser } from './modules/user.js';

// References to DOM elements
const content = document.getElementById('content');

const logo = document.getElementById('logo');
const loginLink = document.getElementById('login-link');
const signupLink = document.getElementById('signup-link');
const logoutLink = document.getElementById('logout-link');
const adminLink = document.getElementById('admin-link');
const rootLink = document.getElementById('root-link');

const errorAlert = document.getElementById('errorAlert');
const errorMessageElement = document.getElementById('errorMessage');
const successAlert = document.getElementById('successAlert');
const successMessageElement = document.getElementById('successMessage');

const neo4j = require('neo4j-driver');

// Replace these with your Neo4j Aura Desktop details
export const driver = neo4j.driver(
  'bolt://localhost:7687', // Or the Bolt URL from your Aura Dashboard
  neo4j.auth.basic('neo4j', 'SportsBuddy')
);

async function connectToNeo4j() {
  const session = driver.session();

  try {
    const result = await session.run('RETURN "Connection Successful" AS message');
    console.log(result.records[0].get('message'));

    // get all nodes of type User
    // const res = await session.run("MATCH (s:Sports) RETURN s");
    // console.log(res);
    // console.log(res.records);
    // console.log(res.records[0]);
    // console.log(res.records[0].get('s'));
    // console.log(res.records[0].get('s').elementId);

    // get elemment by ID 
    // const res2 = await session.run("MATCH (s) WHERE elementId(s) = $id RETURN s", { id: res.records[0].get('s').elementId });
    // console.log(res2.records[0].get('s'));

    // console.log(res.records[0].get('s').properties);
    // console.log(res.records[0].get('s').properties.Email);
    // console.log(res.records[0].get('s').properties.Name);
    // res.records.forEach(record => {
    //   console.log(record.get('n'));
    // });
    showSuccess("Connected to Neo4j");
  } catch (error) {
    console.error('Connection error:', error);
    showError("Failed to connect to Neo4j");
  } finally {
    await session.close();
    // await driver.close();
  }
}

connectToNeo4j();
// Event listeners for login and signup links
loginLink.addEventListener('click', function (e) {
    resetAlerts();
  e.preventDefault();
  showLoginForm();
});

signupLink.addEventListener('click', function (e) {
    resetAlerts();
  e.preventDefault();
  showSignupForm();
});

logoutLink.addEventListener('click', function (e) {
    resetAlerts();
  e.preventDefault();
  logout()
    .then(() => {
        showSuccess("You have successfully logged out!");
      window.location.href = '/';
    })
    .catch((error) => {
        showError(error.message);
      console.error("Error during sign out:", error);
    });
});

logo.addEventListener('click', function (e) {
    resetAlerts();
    e.preventDefault(); // Prevent default link behavior
    content.innerHTML = ``;
    
    // Sign the user out
    logout()
      .then(() => {
        // Reload the page to redirect to home and refresh state
        window.location.href = '/';
      })
      .catch((error) => {
        console.error("Error during sign out:", error);
      });
  });

rootLink.addEventListener('click', function (e) {
    resetAlerts();
    e.preventDefault(); // Prevent default link behavior
    showRoleManagement();
  });

function showRoleManagement() {
    content.innerHTML = `
        <h2>Role Management</h2>
        <div class="form-container">
            <form id="assign-role-form">
                <div class="form-group">
                    <label for="user-mail">User Mail:</label>
                    <input type="text" id="user-mail" class="form-control" required />
                </div>
                <div class="form-group">
                    <label for="role">Role:</label>
                    <select id="role" class="form-control" required>
                        <option value="admin">Admin</option>
                        <option value="user">User</option>
                    </select>
                </div>
                <button type="submit" class="btn btn-primary">Assign Role</button>
            </form>
        </div>
    `;

    document.getElementById('assign-role-form').addEventListener('submit', async function(e) {
        e.preventDefault();
        const user_email = document.getElementById('user-mail').value;
        const role = document.getElementById('role').value;

        try {
            await assignRole(user_email, role);
            showSuccess(`Successfully assigned ${role} role to user with Email: ${user_email}`);
        } catch (error) {
            showError(`Failed to assign role: ${error.message}`);
        }
    });
}

export function resetAlerts() {
    // Hide error and success alerts
    errorAlert.classList.add('d-none');
    successAlert.classList.add('d-none');
}

// Show error popup function
export function showError(message) {
    // Set the error message
    console.error("Error message:", message);
    console.log("Error message:", message);
    errorMessageElement.textContent = message;
    
    // Show the error alert
    errorAlert.classList.remove('d-none');

    // alert(message);
}

// Show success popup function
export function showSuccess(message) {
    console.log("Success message:", message);
    // Set the success message
    successMessageElement.textContent = message;
    
    // Show the success alert
    successAlert.classList.remove('d-none');
    

    // add a new success popup
    // alert(message);

  }

// Show login form
function showLoginForm() {
  content.innerHTML = `
    <div class="form-container">
      <h2>Login</h2>
      <form id="login-form">
        <div class="form-group">
          <label for="login-email">Email:</label>
          <input type="email" id="login-email" class="form-control" required />
        </div>
        <div class="form-group">
          <label for="login-password">Password:</label>
          <input type="password" id="login-password" class="form-control" required />
        </div>
        <button type="submit" class="btn btn-primary">Login</button>
      </form>
    </div>
  `;

  // Handle login
  document.getElementById('login-form').addEventListener('submit', function (e) {
    e.preventDefault();
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    login(email, password)
      .then((userCredential) => {
        // Signed in
        console.log("User signed in:", userCredential.user);
        showSuccess("You have successfully logged in!");
        // Redirect or load dashboard
       
        loadDashboard();
      })
      .catch((error) => {
        showError(error.message);
        console.error("Error during login:", error.message);
        alert(error.message);
      });
  });
}

// Show signup form
function showSignupForm() {
  content.innerHTML = `
    <div class="form-container">
      <h2>Sign Up</h2>
      <form id="signup-form">
        <div class="form-group">
          <label for="signup-email">Email:</label>
          <input type="email" id="signup-email" class="form-control" required />
        </div>
        <div class="form-group">
          <label for="signup-password">Password:</label>
          <input type="password" id="signup-password" class="form-control" required />
        </div>
        <div class="form-group">
          <label for="signup-password-conf">Re-type Password:</label>
          <input type="password" id="signup-password-conf" class="form-control" required />
        </div>
        <button type="submit" class="btn btn-primary">Sign Up</button>
      </form>
    </div>
  `;

  // Handle signup
  document.getElementById('signup-form').addEventListener('submit', function (e) {
    e.preventDefault();
    const email = document.getElementById('signup-email').value;
    const password = document.getElementById('signup-password').value;
    const passwordConf = document.getElementById('signup-password-conf').value;

    if (password !== passwordConf) {
        alert("Passwords do not match");
        return;
    }
    register(email, password);
    showSuccess("You have successfully signed up!");
    // Redirect or load dashboard
    login(email, password).then((user) => {
      loadDashboard(user);
    });

});
}

// Load dashboard or main content after login/signup
function loadDashboard(user) {
  content.innerHTML = `
    <h2>Welcome to Sports Buddy!</h2>
    <h2>Dashboard</h2>
    
    <!-- Additional dashboard content -->
    <div id="dashboard-content"></div>
  `;
  console.log("User:", user);
  console.log("Loading dashboard content...");
  // Load additional dashboard content
  
  loadDashboardContent(user);
}

async function loadDashboardContent(user) {
  console.log("Loading dashboard content for user:", user);
  console.log("Loading dashboard content for user:", user.uid);
  role = await getUserRole(user);
  console.log("Role:", role);
  try {
    const user_details = await getUserProfile(user.uid);
  }
  catch (error) {
    console.error("Error fetching user profile:", error.message);
    const email = user.email;
    createUser("", email, user.uid);
    print("Creating user profile");
  }
  console.log("Loading content for role:", role);
  if (role === 'user') {
    console.log("Loading user dashboard...");
    loadUserDashboard(user);
  }
  else if (role === 'admin') {
    loadAdminDashboard();
  }
  else if (role === 'root') {
    loadRootDashboard();
  }
}

onAuthStateChanged((user) => {
  if (user) {
      updateNavbar(user);
      // User is signed in
      loadDashboard(user);
      console.log("User is signed in:", user);
  } else {
    // No user is signed in
    content.innerHTML = `
      <h2>Welcome to Sports Buddy!</h2>
      <p>Please <a href="#" id="login-link-initial">login</a> or <a href="#" id="signup-link-initial">sign up</a> to continue.</p>
      <p>
      Sports Buddy is a platform that connects sports enthusiasts with
      each other. You can find people to play your favorite sports with.
    </p>
    <p>
      You can create a new account or login to your existing account to
      start finding sports buddies.
    </p>
    `;
    document.getElementById('login-link-initial').addEventListener('click', function (e) {
      e.preventDefault();
      showLoginForm();
    });
    document.getElementById('signup-link-initial').addEventListener('click', function (e) {
      e.preventDefault();
      showSignupForm();
    });
  }
});