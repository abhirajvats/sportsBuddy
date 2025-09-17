// js/modules/auth.js
// js/modules/auth.js

import { getFunctions, httpsCallable } from "firebase/functions";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged as firebaseOnAuthStateChanged } from 'firebase/auth';
import { auth, db } from './firebase';
import { doc, getDoc, setDoc, updateDoc, collection, query, where, getDocs } from 'firebase/firestore';
import { createUser, getUserProfile } from './user';

// Defned root user email
const ROOT_EMAIL = process.env.ROOT_EMAIL;

export async function getUserRole(user) {
  if (!user) {
    return null;
  }
  console.log('getUserRole');
  console.log(user);
  console.log(user.uid);
  if (user.email === ROOT_EMAIL) {
    return 'root';
  }
  // console.log(user.email);
  // console.log(ROOT_EMAIL);
  // console.log(user.email === ROOT_EMAIL);
  try
  {
    const userDoc = await getDoc(doc(db, 'users', user.uid));
    console.log('userDoc');
    console.log(userDoc);
    if (!userDoc.exists()) {
      var role = 'user';
      if (user.email === ROOT_EMAIL) {
        role = 'root';
      }
      await setDoc(doc(db, 'users', user.uid), {
        email: user.email,
        
        role: role,
      });
      console.log('role is ' + role);
      return role;
    }
    return userDoc.data().role;
  } catch (error) {
    console.log('Error getting user role:', error);
    return 'user';
  }
}

// Function to update navbar based on every login state as per user role
export async function updateNavbar(user) {
  const loginLink = document.getElementById('login-link');
  const signupLink = document.getElementById('signup-link');
  const logoutLink = document.getElementById('logout-link');
  const adminLink = document.getElementById('admin-link');
  const rootLink = document.getElementById('root-link');

  console.log(user);
  if (user) {
    // User is signed in, hide login/signup and show logout
    loginLink.style.display = 'none';
    signupLink.style.display = 'none';
    logoutLink.style.display = 'block';

    const role = await getUserRole(user);
    console.log('role is ' + role);
    if (role === 'root') {
      rootLink.style.display = 'block';
      adminLink.style.display = 'block';
    } 
    else if (role === 'admin') {
      adminLink.style.display = 'block';
      rootLink.style.display = 'none';
    } 
    else {
      adminLink.style.display = 'none';
      rootLink.style.display = 'none';
    }
  } else {
    // User is signed out, show login/signup and hide logout
    loginLink.style.display = 'block';
    signupLink.style.display = 'block';
    logoutLink.style.display = 'none';
    adminLink.style.display = 'none';
    rootLink.style.display = 'none';
  }
}


// Register a new user
// export async function register(email, password) {
//   const userCreds = await createUserWithEmailAndPassword(auth, email, password);
//   console.log(userCreds);
//   console.log((userCreds).user);
//   console.log(userCreds.user.uid);
//   createUser("", email, userCreds.user.uid);
//   const user = userCreds.user;
//   const user_role = (email === ROOT_EMAIL) ? 'root' : 'user';
//   console.log(user);
//   await setDoc(doc(db, 'users', user.uid), {
//     email: user.email,
//     role: user_role,
//   });
// }

// Replace your register function with this one
export async function register(email, password) {
  try {
    // Step 1: Create the user in Firebase Authentication
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    
    // Step 2: Create the user's record in the Firestore database
    const user_role = (email === ROOT_EMAIL) ? 'root' : 'user';
    await setDoc(doc(db, 'users', user.uid), {
      email: user.email,
      role: user_role,
    });

    // Step 3: Call your backend function to create the user in Neo4j
    const functions = getFunctions();
    const createUserInNeo4j = httpsCallable(functions, 'createUserInNeo4j');
    
    const result = await createUserInNeo4j({ email: user.email });
    console.log(result.data.message);

    return userCredential;
    
  } catch (error) {
    console.error("Registration failed:", error);
    throw error;
  }
}

// Login an existing user
// export async function login(email, password) {
//   await signInWithEmailAndPassword(auth, email, password);
//   try {
//     const user = auth.currentUser;
//     await getUserProfile(user.uid);
//   }
//   catch (error) {
//     createUser("", email, user.uid);
//     console.log("Creating user profile");
//   }
//   return signInWithEmailAndPassword(auth, email, password);
// }

// Replace your login function with this one
export async function login(email, password) {
  const userCredential = await signInWithEmailAndPassword(auth, email, password);
  try {
    // Check if the user has a profile in Neo4j, if not create one
    await getUserProfile(userCredential.user.uid);
  } catch (error) {
    console.log("User profile not found in Neo4j, creating one...");
    await createUser("", email, userCredential.user.uid);
  }
  return userCredential;
}
// 
// Logout the current user
export function logout() {
  return auth.signOut();
}

// Monitor authentication state
export async function onAuthStateChanged(callback) {

  console.log('onAuthStateChanged');
  await updateNavbar(auth.currentUser);
  auth.onAuthStateChanged(callback);
}

export async function assignRole(userEmail, role) {
  // Validate the role
  if (role !== 'admin' && role !== 'user') {
    throw new Error('Invalid role');
  }

  // Get the current authenticated user
  const currentUser = auth.currentUser;

  // Ensure the current user is authenticated
  if (!currentUser) {
    throw new Error('No authenticated user');
  }

  // Check if the current user is the root user
  const currentUserRole = await getUserRole(currentUser);
  if (currentUserRole !== 'root') {
    throw new Error('Only the root user can assign roles');
  }

  try {
    // Query Firestore to find the user document by email
    const usersRef = collection(db, 'users');
    const q = query(usersRef, where('email', '==', userEmail));
    const querySnapshot = await getDocs(q);

    if (!querySnapshot.empty) {
      // Get the first matching user document
      const userDoc = querySnapshot.docs[0];
      const userId = userDoc.id;
      console.log(userDoc)
      console.log(userId)

      // Update the user's role in Firestore
      await updateDoc(doc(db, 'users', userId), { role: role });
      
      console.log(`Role of user ${userEmail} updated to ${role}`);
      return;
    } else {
      throw new Error('User not found');
    }
  } catch (error) {
    // co
    console.log('Error assigning role:', error);
    throw error;
  }
}

