// js/userDashboard.js

// Import necessary functions and modules
import { auth, db } from './firebase.js';
// import { doc, getDoc, setDoc, updateDoc, collection, query, where, getDocs, addDoc, deleteDoc } from 'firebase/firestore';
import { showError, showSuccess, resetAlerts } from '../app.js'; // Import alert functions
// import { auth } from './firebase.js';
import { getCategories, getCities } from './admin.js';
import { getEvents, showInterest, getEventById, checkInterest, updateUserProfile , getMyEvents, getAreasByCity, addEvent, editEvent, deleteEventUser, getInterestees, getUserProfile, getEventsByCriteria, getMatchingUsers } from './user.js';
// import { doc } from 'firebase/firestore/lite';
// import { getCities, getAreas, getCategories } from './admin.js';
// Import CRUD functions for user operations
// import { getEvents, getMyEvents, addEvent, editEvent, deleteEvent, showInterest, getInterestees, getUserProfile, updateUserProfile, getCategories, getCities, getAreasByCity } from './user.js';

export function loadUserDashboard(user) {
  const dashboardContent = document.getElementById('dashboard-content');

  dashboardContent.innerHTML = `
    <ul class="nav nav-tabs" id="userDashboardTabs" role="tablist">
      <li class="nav-item">
        <a class="nav-link active" id="show-events-tab" data-toggle="tab" href="#show-events" role="tab">Show Events</a>
      </li>
      <li class="nav-item">
        <a class="nav-link" id="my-events-tab" data-toggle="tab" href="#my-events" role="tab">My Events</a>
      </li>
      <li class="nav-item">
        <a class="nav-link" id="create-event-tab" data-toggle="tab" href="#create-event" role="tab">Create Event</a>
      </li>
      <li class="nav-item">
        <a class="nav-link" id="profile-tab" data-toggle="tab" href="#profile" role="tab">Profile</a>
      </li>
      <li class="nav-item">
        <a class="nav-link" id="matching-tab" data-toggle="tab" href="#matching" role="tab">Find Matches</a>
      </li>
      <li class="nav-item">
        <a class="nav-link" id="find-empty-timings-tab" data-toggle="tab" href="#find-empty-timings" role="tab">Find Empty Timings</a>
      </li>
    </ul>
    <div class="tab-content" id="userDashboardTabContent">
      <div class="tab-pane fade show active" id="show-events" role="tabpanel">
        <!-- Events created by others -->
      </div>
      <div class="tab-pane fade" id="my-events" role="tabpanel">
        <!-- Events created by the user -->
      </div>
      <div class="tab-pane fade" id="create-event" role="tabpanel">
        <!-- Create new event -->
      </div>
      <div class="tab-pane fade" id="profile" role="tabpanel">
        <!-- User profile -->
      </div>
      <div class="tab-pane fade" id="matching" role="tabpanel">
        <!-- Matching -->
      </div>
      <div class="tab-pane fade" id="find-empty-timings" role="tabpanel">
        <!-- Find Empty Timings -->
      </div>
    </div>
  `;

  const showEventsTab = document.getElementById('show-events-tab');
  const myEventsTab = document.getElementById('my-events-tab');
  const profileTab = document.getElementById('profile-tab');
  const createEventTab = document.getElementById('create-event-tab');
  const matchingTab = document.getElementById('matching-tab');
  const findEmptyTimingsTab = document.getElementById('find-empty-timings-tab');

  showEventsTab.addEventListener('click', function (e) {
    e.preventDefault();
    resetAlerts();
    loadShowEvents(user);
  });
  myEventsTab.addEventListener('click', function (e) {
    e.preventDefault();
    resetAlerts();
    loadMyEvents(user);
  });
  profileTab.addEventListener('click', function (e) {
    e.preventDefault();
    resetAlerts();
    loadUserProfile(user);
  });
  createEventTab.addEventListener('click', function (e) {
    e.preventDefault();
    resetAlerts();
    loadCreateEvent(user);
  });
  matchingTab.addEventListener('click', function (e) {
    e.preventDefault();
    resetAlerts();
    loadMatching(user);
  });
  findEmptyTimingsTab.addEventListener('click', function (e) {
    e.preventDefault();
    resetAlerts();
    loadFindEmptyTimings(user, []);
  });

  // Load default tab content
  loadShowEvents(user);
}

// Function to load and show events created by others
export async function loadShowEvents(user) {
  // const e1 = await getEventsByCriteria("", "", "", Date.now(), Date.now());
  // console.log(e1);
  const showEventsContent = document.getElementById('show-events');
  showEventsContent.innerHTML = `
    <div class="container mt-4">
      <h3>Events</h3>
      <div id="events-list">
        <!-- Events will be populated here -->
      </div>
    </div>
  `;

  showEvents(user);
}

async function showEvents(user) {
  let events = [];
  try {
    events = await getEvents(user.uid);
  } catch (error) {
    console.error('Error fetching events:', error);
    showError('Failed to load events.');
  } finally {
    displayEvents(events, user.uid);
  }
}

async function displayEvents(events, currentUserId) {
  const eventsList = document.getElementById('events-list');
  eventsList.innerHTML = '';

  if (events.length === 0) {
    eventsList.innerHTML = '<p>No events found.</p>';
    return;
  }

  for (var i = 0; i < events.length; i++) {
    const event = events[i];
    const eventId = events[i].id;
    const hasInterested = await checkInterest(events[i].EventTitle, currentUserId);
    console.log(hasInterested, event.eventTitle, currentUserId);
    eventsList.innerHTML += `
      <div class="list-group-item">
        <h5 class="mb-1">${event.EventTitle}</h5>
        <p class="mb-1">${event.Description}</p>
        <small>Date: ${event.Date}</small><br>
        <small>Category: ${event.category}</small><br>
        <small>City: ${event.city}</small><br>
        <small>Area: ${event.area}</small><br>
        <small>Start Time: ${event.startTime}</small><br>
        <small>End Time: ${event.endTime}</small><br>
        <small> Created By: ${event.createdBy}</small><br>
        <button id="interest-${event.id}" class="btn btn-sm btn-primary mt-2"
          ${hasInterested ? 'disabled' : ''}
          onclick="showInterestAction('${eventId}', '${currentUserId}')">
          ${hasInterested ? 'Interested' : 'Show Interest'}
        </button>
        <button id="show-interestees-${event.id}" class="btn btn-sm btn-secondary mt-2"
          onclick="showInteresteesAction('${eventId}', 'events-list')">
          Show Interestees
        </button>
      </div>
  `
  }

  // events.forEach(event => {
  //   const eventId = event.id;
  //   const hasInterested = await checkInterest(event.EventTitle, currentUserId);
  //   console.log(hasInterested);
  //   eventsList.innerHTML += `
  //     <div class="list-group-item">
  //       <h5 class="mb-1">${event.EventTitle}</h5>
  //       <p class="mb-1">${event.Description}</p>
  //       <small>Date: ${event.Date}</small><br>
  //       <small>Category: ${event.category}</small><br>
  //       <small>City: ${event.city}</small><br>
  //       <small>Area: ${event.area}</small><br>
  //       <small>Start Time: ${event.startTime}</small><br>
  //       <small>End Time: ${event.endTime}</small><br>
  //       <small> Created By: ${event.createdBy}</small><br>
  //       <button id="interest-${event.id}" class="btn btn-sm btn-primary mt-2"
  //         ${hasInterested ? 'disabled' : ''}
  //         onclick="showInterestAction('${event.id}', '${currentUserId}')">
  //         ${hasInterested ? 'Interested' : 'Show Interest'}
  //       </button>
  //       <button id="show-interestees-${event.id}" class="btn btn-sm btn-secondary mt-2"
  //         onclick="showInteresteesAction('${eventId}', 'events-list')">
  //         Show Interestees
  //       </button>
  //     </div>
  //   `;
  // });
}

// Function to handle showing interest in an event
async function showInterestAction(eventId, userId) {
  try {
    await showInterest(eventId, userId);
    showSuccess('You have expressed interest in this event.');
    loadShowEvents({ uid: userId });
  } catch (error) {
    console.error('Error expressing interest:', error);
    showError('Failed to express interest. Please try again.');
  }
}

// Function to load and show user's own events
export async function loadMyEvents(user) {
  const myEventsContent = document.getElementById('my-events');
  myEventsContent.innerHTML = `
    <div class="container mt-4">
      <h3>My Events</h3>
      <div id="my-events-list">
        <!-- My events will be populated here -->
      </div>
    </div>
  `;

  showMyEvents(user);
}

async function showMyEvents(user) {
  let events = [];
  try {
    events = await getMyEvents(user.uid);
  } catch (error) {
    console.error('Error fetching your events:', error);
    showError('Failed to load your events.');
  } finally {
    displayMyEvents(events, user.uid);
  }
}

async function displayMyEvents(events, userId) {
  console.log(events);
  const myEventsList = document.getElementById('my-events-list');
  myEventsList.innerHTML = '';

  if (events.length === 0) {
    myEventsList.innerHTML = '<p>You have not created any events yet.</p>';
    return;
  }

  events.forEach(event => {
    console.log(event);
    const eventId = event.id;

    myEventsList.innerHTML += `
      <div class="list-group-item">
        <h5 class="mb-1">${event.EventTitle}</h5>
        <p class="mb-1">${event.Description}</p>
        <small>Date: ${event.Date}</small><br>
        <small>Category: ${event.category}</small><br>
        <small>City: ${event.city}</small><br>
        <small>Area: ${event.area}</small><br>
        <small>Start Time: ${event.startTime}</small><br>
        <small>End Time: ${event.endTime}</small><br>
        <button class="btn btn-sm btn-primary mt-2" onclick="editEventAction('${eventId}')">
          Edit
        </button>
        <button class="btn btn-sm btn-danger mt-2" onclick="deleteEventActionUser('${eventId}')">
          Delete
        </button>
        <button class="btn btn-sm btn-secondary mt-2" onclick="showInteresteesAction('${eventId}', 'my-events-list')">
          Show Interestees
        </button>
      </div>
    `;
  });
}

// Function to handle adding a new event
export async function loadCreateEvent(user) {
  const createEventContent = document.getElementById('create-event');
  createEventContent.innerHTML = `
    <div class="container mt-4">
      <h3>Create New Event</h3>
      <form id="create-event-form">
        <div class="form-group">
          <label for="event-title">Title</label>
          <input type="text" class="form-control" id="event-title" placeholder="Enter event title" required>
        </div>
        <div class="form-group">
          <label for="event-description">Description</label>
          <textarea class="form-control" id="event-description" rows="4" placeholder="Enter event description" required></textarea>
        </div>
        <div class="form-group">
          <label for="event-date">Date</label>
          <input type="date" class="form-control" id="event-date" required>
        </div>
        <div class="form-group">
          <label for="event-category">Category</label>
          <select class="form-control" id="event-category" required>
            <!-- Categories will be populated here -->
          </select>
        </div>
        <div class="form-group">
          <label for="event-city">City</label>
          <select class="form-control" id="event-city" required>
            <!-- Cities will be populated here -->
          </select>
        </div>
        <div class="form-group">
          <label for="event-area">Area</label>
          <select class="form-control" id="event-area" required>
            <option value="" default>Select Area</option>
          </select>
        </div>
        <div class="form-group">
          <label for="event-start-time">Start Time</label>
          <input type="time" class="form-control" id="event-start-time" required>
        </div>
        <div class="form-group">
          <label for="event-end-time">End Time</label>
          <input type="time" class="form-control" id="event-end-time" required>
        </div>
        <button type="submit" class="btn btn-primary">Create Event</button>
      </form>
    </div>
  `;

  await populateCategoryDropdown();
  await populateCityDropdown();

  // Handle city change to populate areas
  const eventCitySelect = document.getElementById('event-city');
  eventCitySelect.addEventListener('change', async (e) => {
    const selectedCity = e.target.value;
    await populateAreaDropdown(selectedCity);
  });

  // Attach the form submission handler
  const createEventForm = document.getElementById('create-event-form');
  createEventForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    addEventAction(user);
  }, { once: true });
}

async function populateCategoryDropdown() {
  const eventCategorySelect = document.getElementById('event-category');
  let categories = [];

  try {
    categories = await getCategories();
  } catch (error) {
    console.error('Error fetching categories:', error);
    showError('Failed to load categories.');
  } finally {
    if (categories.length === 0) {
      eventCategorySelect.innerHTML = '<option value="" default>No categories found.</option>';
      return;
    }
    eventCategorySelect.innerHTML = '<option value="" default>Select Category</option>';
    categories.forEach(category => {
      console.log(category);
      eventCategorySelect.innerHTML += `<option value="${category.properties.SportsName}">${category.properties.SportsName}</option>`;
    });
  }
}

async function populateCityDropdown() {
  const eventCitySelect = document.getElementById('event-city');
  let cities = [];

  try {
    cities = await getCities();
  } catch (error) {
    console.error('Error fetching cities:', error);
    showError('Failed to load cities.');
  } finally {
    if (cities.length === 0) {
      eventCitySelect.innerHTML = '<option value="" default>No cities found.</option>';
      return;
    }
    eventCitySelect.innerHTML = '<option value="" default>Select City</option>';
    cities.forEach(city => {
      console.log(city.get('name'));
      eventCitySelect.innerHTML += `<option value="${city.get('name')}">${city.get('name')}</option>`;
    });
  }
}

async function populateAreaDropdown(selectedCity) {
  const eventAreaSelect = document.getElementById('event-area');
  eventAreaSelect.innerHTML = '<option value="" default>Select Area</option>';

  let areas = [];

  try {
    areas = await getAreasByCity(selectedCity);
  } catch (error) {
    console.error('Error fetching areas:', error);
    showError('Failed to load areas.');
  } finally {
    if (areas.length === 0) {
      eventAreaSelect.innerHTML = '<option value="" default>No areas found.</option>';
      return;
    }
    areas.forEach(area => {
      console.log(area);
      eventAreaSelect.innerHTML += `<option value="${area}">${area}</option>`;
    });
  }
}

async function addEventAction(user) {
  const title = document.getElementById('event-title').value.trim();
  const description = document.getElementById('event-description').value.trim();
  const date = document.getElementById('event-date').value;
  const category = document.getElementById('event-category').value;
  const city = document.getElementById('event-city').value;
  const area = document.getElementById('event-area').value;
  const startTime = document.getElementById('event-start-time').value;
  const endTime = document.getElementById('event-end-time').value;

  if (endTime < startTime) {
    showError('End time cannot be before start time.');
    return;
  }

  if (!title || !description || !date || !category || !city || !area) {
    showError('All fields are required.');
    return;
  }

  // Optional: Validate that the date is not in the past
  const eventDate = new Date(date);
  const today = new Date();
  today.setHours(0, 0, 0, 0); // Reset time for accurate comparison

  if (eventDate < today) {
    showError('Event date cannot be in the past.');
    return;
  }

  try {
    await addEvent({
      title,
      description,
      date,
      category,
      city,
      area,
      startTime,
      endTime,
      created_by: user.uid,
      created_at: new Date().toISOString()
    });
    showSuccess('Event created successfully.');
    loadMyEvents(user); // Optionally, redirect to My Events
  } catch (error) {
    console.error('Error creating event:', error);
    showError('Failed to create event. Please try again.');
  }
}

// Function to load and edit user profile
export async function loadUserProfile(user) {
  const profileContent = document.getElementById('profile');
  profileContent.innerHTML = `
    <div class="container mt-4">
      <h3>User Profile</h3>
      <form id="profile-form">
        <div class="form-group">
          <label for="profile-name">Name</label>
          <input type="text" class="form-control" id="profile-name" required>
        </div>
        <div class="form-group">
          <label for="profile-email">Email</label>
          <input type="email" class="form-control" id="profile-email" disabled>
        </div>
        <div class="form-group">
         <label for="city">City</label>
          <select class="form-control" id="profile-city" required>
            <!-- Cities will be populated here -->
          </select>
        </div>
        <div class="form-group">
          <label for="area">Area</label>
          <select class="form-control" id="profile-area" required>
          </select>
        <button type="submit" class="btn btn-primary">Update Profile</button>
      </form>
    </div>
  `;

  showUserProfile(user);
}

async function showUserProfile(user) {
  let userData = {};
  try {
    userData = await getUserProfile(user.uid);
  } catch (error) {
    console.error('Error fetching profile:', error);
    showError('Failed to load profile.');
    return;
  } finally {
    displayUserProfile(userData);
  }
}

async function displayUserProfile(Data) {
  console.log(Data.get('u'));
  const userData = Data.get('u');
  // const name = Data.properties.Name;
  console.log(userData.properties.Name);
  var city = null;
  var area = null;
  try{
    city = Data.get('c').properties.CityName;
    area = Data.get('a').properties.AreaName;
  }
  catch (error) {
    console.error('Error fetching profile:', error);
  }
  document.getElementById('profile-name').value = userData.properties.Name || '';
  document.getElementById('profile-email').value = userData.properties.Email || '';

  // Handle form submission
  const profileForm = document.getElementById('profile-form');

  const cities = await getCities();
  console.log(cities);
  const citySelect = document.getElementById('profile-city');
  citySelect.innerHTML = '<option value="" default>Select City</option>';
  cities.forEach(city => {
    const city_name = city.get('name');
    citySelect.innerHTML += `<option value="${city_name}">${city_name}</option>`;
  });

  if (city) {
    // make it default
    citySelect.value = city;
    const areas = await getAreasByCity(city);
    const areaSelect = document.getElementById('profile-area');
    areaSelect.innerHTML = '<option value="" default>Select Area</option>';
    areas.forEach(area => {
      console.log(area);
      // const area_name = area.get('name');
      areaSelect.innerHTML += `<option value="${area}">${area}</option>`;
    });
    if (area) {
      // make it default
      areaSelect.value = area;
    }
  }

// on city change or
  citySelect.addEventListener('change', async (e) => {
    const selectedCity = e.target.value;
    const areas = await getAreasByCity(selectedCity);
    const areaSelect = document.getElementById('profile-area');
    areaSelect.innerHTML = '<option value="" default>Select Area</option>';
    areas.forEach(area => {
      console.log(area);
      // const area_name = area.get('name');
      areaSelect.innerHTML += `<option value="${area}">${area}</option>`;
    });
    if (area) {
      // make it default
      areaSelect.value = area;
    }
  });

  profileForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    console.log(userData.properties.uid);
    updateUserProfileAction(userData.properties.uid);
  }, { once: true });
}

async function updateUserProfileAction(userId) {
  const newName = document.getElementById('profile-name').value.trim();
  const newCity = document.getElementById('profile-city').value;
  const newArea = document.getElementById('profile-area').value;

  if (newName === '') {
    showError('Name cannot be empty.');
    return;
  }

  try {
    await updateUserProfile(userId, { Name: newName, City: newCity, Area: newArea });
    showSuccess('Profile updated successfully.');
  } catch (error) {
    console.error('Error updating profile:', error);
    showError('Failed to update profile.');
  }
}

// Function to handle editing an event
async function editEventAction(eventId) {
  // Fetch the event details
  let event = null;
  try {
    event = await getEventById(eventId);
  } catch (error) {
    console.error('Error fetching event:', error);
    showError('Failed to fetch event details.');
    return;
  }

  // Display edit form (simplified for this example)
  console.log(event);
  // display edit form
  const editEventContent = document.getElementById('my-events');
  editEventContent.innerHTML = `
    <div class="container mt-4">
      <h3>Edit Event</h3>
      <form id="edit-event-form">
        <div class="form-group">  
          <label for="event-title">Title</label>
          <input type="text" class="form-control" id="event-title" value="${event.EventTitle}" required>
        </div>
        <div class="form-group">
          <label for="event-description">Description</label>
          <textarea class="form-control" id="event-description" rows="4" required>${event.Description}</textarea>
        </div>
        <div class="form-group">
          <label for="event-date">Date</label>
          <input type="date" class="form-control" id="event-date" value="${event.Date}" required>
        </div>

        <div class="form-group">
          <label for="event-start-time">Start Time</label>
          <input type="time" class="form-control" id="event-start-time" value="${event.startTime}" required>
        </div>
        <div class="form-group">
          <label for="event-end-time">End Time</label>
          <input type="time" class="form-control" id="event-end-time" value="${event.endTime}" required>
        </div>
        <button type="submit" class="btn btn-primary">Update Event</button>
      </form>
    </div>
  `;

  // Attach the form submission handler
  const editEventForm = document.getElementById('edit-event-form');
  editEventForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const newTitle = document.getElementById('event-title').value.trim();
    const newDescription = document.getElementById('event-description').value.trim();
    const newDate = document.getElementById('event-date').value;
    const newStartTime = document.getElementById('event-start-time').value;
    const newEndTime = document.getElementById('event-end-time').value;
    // const newCategory = document.getElementById('event-category').value;
    // const newCity = document.getElementById('event-city').value;
    // const newArea = document.getElementById('event-area').value;
    event.title = newTitle;
    event.description = newDescription;
    event.date = newDate;
    event.startTime = newStartTime;
    event.endTime = newEndTime;
    editEvent(eventId, event);
  }, { once: true });

  // if (newTitle || newDescription) {
  //   try {
  //     await editEvent(eventId, { title: newTitle, description: newDescription });
  //     showSuccess('Event updated successfully.');
  //     loadMyEvents({ uid: event.created_by }); // Reload events to reflect changes
  //   } catch (error) {
  //     console.error('Error updating event:', error);
  //     showError('Failed to update event.');
  //   }
  // } else {
  //   showError('No changes made.');
  // }
}

// Function to handle deleting an event
async function deleteEventActionUser(eventId) {
  if (confirm('Are you sure you want to delete this event?')) {
    try {
      await deleteEventUser(eventId);
      showSuccess('Event deleted successfully.');
      loadMyEvents({ uid: auth.currentUser.uid }); // Reload events to reflect changes
    } catch (error) {
      console.error('Error deleting event:', error);
      showError('Failed to delete event.');
    }
  }
}

// Function to handle showing interestees
async function showInteresteesAction(eventId, contentId) {
  const content = document.getElementById(contentId);
  content.innerHTML = '<p>Loading Interestees...</p>';

  try {
    const interestees = await getInterestees(eventId);
    displayInterestees(interestees, content);
  } catch (error) {
    console.error('Error fetching interestees:', error);
    showError('Failed to load interestees.');
  }
}

function displayInterestees(interestees, content) {
  content.innerHTML = '';

  if (interestees.length === 0) {
    content.innerHTML = '<p>No users have expressed interest in this event yet.</p>';
    return;
  } 

  interestees.forEach(user => {
    content.innerHTML += `
      <div class="list-group-item">
        <h5 class="mb-1">${user.name}</h5>
        <p class="mb-1">${user.email}</p>
      </div>
    `;
  });
}

export async function loadFindEmptyTimings(user, sortedEvents=[], intervals=[]) {
  console.log(user);
  console.log(user.uid);
  const findEmptyTimingsContent = document.getElementById('find-empty-timings');
  findEmptyTimingsContent.innerHTML = `
    <div class="container mt-4">
      <h3>Find Empty Timings</h3>
      <form id="find-empty-timings-form">
        <div class="form-group">
          <label for="city">City</label>
          <select class="form-control" id="city" required>
            <!-- Cities will be populated here -->
          </select>
        </div>
        <div class="form-group
          <label for="area">Area</label>
          <select class="form-control" id="area">
          </select>
        </div>
        <div class="form-group">
          <label for="sport">Sport</label>
          <select class="form-control" id="sport" required>
            <!-- Sports will be populated here -->
          </select>
        </div>
        <div class="form-group">
          <label for="start-date">Start Date</label>
          <input type="date" class="form-control" id="start-date">
        </div>
        <div class="form-group">
          <label for="end-date">End Date</label>
          <input type="date" class="form-control" id="end-date">
        </div>
        <button type="submit" class="btn btn-primary">Find Empty Timings</button>
      </form>
    </div>
    <div class="container mt-4" id="empty-timings-list">
    </div>

  `;
  // Populate city dropdown
  const citySelect = document.getElementById('city');
  const cities = await getCities();
  citySelect.innerHTML = '<option value="" default>Select City</option>';
  cities.forEach(city => {
    const city_name = city.get('name');
    citySelect.innerHTML += `<option value="${city_name}">${city_name}</option>`;
  });

  // Handle city change to populate areas

  citySelect.addEventListener('change', async (e) => {
    const selectedCity = e.target.value;
    const areas = await getAreasByCity(selectedCity);
    const areaSelect = document.getElementById('area');
    areaSelect.innerHTML = '<option value="" default>Select Area</option>';
    areas.forEach(area => {
      areaSelect.innerHTML += `<option value="${area}">${area}</option>`;
    });
  });

  // Populate sport dropdown
  const sportSelect = document.getElementById('sport');
  const sports = await getCategories();
  sportSelect.innerHTML = '<option value="" default>Select Sport</option>';
  sports.forEach(sport => {
    const sport_name = sport.properties.SportsName;
    sportSelect.innerHTML += `<option value="${sport_name}">${sport_name}</option>`;
  });

  // display events
  const eventsList = document.getElementById('events-list');
  eventsList.innerHTML = `
    <h4>Events:</h4>
    ${sortedEvents.length === 0 ? '<p>No events found.</p>' : ''}
    ${sortedEvents.map(event => `
      <div class="list-group-item">
        <h5 class="mb-1">${event.EventTitle}</h5>
        <p class="mb-1">${event.Description}</p>
        <small>Date: ${event.Date}</small><br>
        <small>Category: ${event.category}</small><br>
        <small>City: ${event.city}</small><br>
        <small>Area: ${event.area}</small><br>
        <small>Start Time: ${event.startTime}</small><br>
        <small>End Time: ${event.endTime}</small><br>
        <small> Created By: ${event.createdBy}</small><br>
      </div>
    `).join('')}
  `;

  // Sort events by start time
  
  // console.log('Sorted Events:', sortedEvents);

  // Apply Interval Scheduling to find empty timings
  // const intervals = findEmptyIntervals(sortedEvents);

  // Display results
  console.log('Empty Timings:', intervals);
  console.log('Sorted Events:', sortedEvents);
  displayEmptyTimings(sortedEvents, intervals);

  // Attach the form submission handler
  const findEmptyTimingsForm = document.getElementById('find-empty-timings-form');

  findEmptyTimingsForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const city = document.getElementById('city').value;
    var area = document.getElementById('area').value;
    const sport = document.getElementById('sport').value;
    const startDateInput = document.getElementById('start-date').value;
    const endDateInput = document.getElementById('end-date').value;
    console.log(city, area, sport, startDateInput, endDateInput);

    let startDate, endDate;
    try {
      startDate = new Date(startDateInput);
      // startDate.setHours(0, 0, 0, 0);
      if (isNaN(startDate)) throw new Error('Invalid date');
    } catch (error) {
      startDate = new Date(1970, 0, 1); // Default to 1 Jan 1970
    }
    finally{
      // console.log(startDate.toISOString());
      startDate = startDate.toISOString().split('T')[0];
      // console.log(startDate);
    }

    try {
      endDate = new Date(endDateInput);
      if (isNaN(endDate)) throw new Error('Invalid date');
    }
    catch (error) {
      endDate = new Date(2100, 0, 1, 5, 30); // Default to 1 Jan 2100
    }
    finally{
      // console.log(endDate);
      endDate = endDate.toISOString().split('T')[0];
      // console.log(endDate);
    }

    console.log(startDate, endDate);
    if (endDate < startDate) {
      showError('End date cannot be before the start date.');
    }
    // console.log(startDate, endDate);
    console.log(city, area, sport, startDate, endDate);
    if (area === "") {
      area = null;
      // console.log(city, area, sport, startDate, endDate);
    }

    const events1 = await getEventsByCriteria(city, area, sport, startDate, endDate);
    const intervals = findEmptyIntervals(events1, startDate, endDate);
    console.log('Fetched Events:', events1);
    try {
      
      loadFindEmptyTimings(user, events1, intervals);
      
    } catch (error) {
      console.error('Error finding empty timings:', error);
      showError('Failed to find empty timings. Please try again.');
    }
  });

}

function findEmptyIntervals(eventss, startDate, endDate) {
  console.log("FIND EMPTY INTERVALS");
  const events = eventss.sort((a, b) => {
    const y1 = Number(a.Date.year);
    const y2 = Number(b.Date.year);
    const m1 = Number(a.Date.month);
    const m2 = Number(b.Date.month);
    const d1 = Number(a.Date.day);
    const d2 = Number(b.Date.day);
    const dateA = new Date(y1, m1, d1);
    const dateB = new Date(y2, m2, d2);
    
    if (dateA.getTime() !== dateB.getTime()) {
      return dateA - dateB; // Sort by eventDate
    }

    const endA = new Date(`1970-01-01T${a.endTime}:00`);
    const endB = new Date(`1970-01-01T${b.endTime}:00`);
    if (endA.getTime() !== endB.getTime()) {
      return endA - endB; // Sort by endTime
    }

    const startA = new Date(`1970-01-01T${a.startTime}:00`);
    const startB = new Date(`1970-01-01T${b.startTime}:00`);
    return startA - startB; // Sort by startTime
  });
  const emptyIntervals = [];
  const [startYear, startMonth, startDay] = startDate.split('-');
  const [endYear, endMonth, endDay] = endDate.split('-');
  // console.log(startDate);
  // console.log(endDate);
  const startDate1 = new Date(startYear, startMonth, startDay);
  // take it one month back
  startDate1.setMonth(startDate1.getMonth() - 1);
  const endDate1 = new Date(endYear, endMonth, endDay);
  endDate1.setMonth(endDate1.getMonth() - 1);

  // console.log(startDate1);
  // console.log(endDate1);
  // console.log(events);
  // if (events.length === 0) {
  //   return emptyIntervals;
  // }

  // const m1 = Number(events[0].Date.month);
  // const y1 = Number(events[0].Date.year);
  // const d1 = Number(events[0].Date.day);

  // const y2 = Number(events[events.length - 1].Date.year);
  // const m2 = Number(events[events.length - 1].Date.month);
  // const d2 = Number(events[events.length - 1].Date.day);

  // console.log(y1, m1, d1);
  // console.log(y2, m2, d2);
  // const startDate = new Date(y1, m1, d1);
  // const endDate = new Date(y2, m2, d2);

  // console.log(startDate.toISOString().split('T')[0]);
  // console.log(endDate.toISOString());
  let previousEnd = startDate1;
  // console.log(typeof previousEnd);
  previousEnd.setHours(0, 0, 0, 0);

  events.forEach(event => {
    console.log(event); 
    console.log(previousEnd)
    // Parse event's start and end times
    console.log(typeof (event.startTime))
    // console.log
    if (typeof (event.startTime) === 'string') {
      event.startTime = event.startTime.split(':');
      event.endTime = event.endTime.split(':');
      console.log(event.startTime);
      console.log(event.endTime);

      event.startTime = event.startTime[0] + ':' + event.startTime[1];
      event.endTime = event.endTime[0] + ':' + event.endTime

      console.log(event.startTime);
      console.log(event.endTime);
    }
    if (typeof (event.startTime) === 'object') {
      var startH = event.startTime.Hour;
      var startM = event.startTime.Minute;
      var endH = event.endTime.Hour;
      var endM = event.endTime.Minute;
      event.startTime = `${startH}:${startM}`;
      event.endTime = `${endH}:${endM}`;
    }
    const eventStart = new Date(`${event.Date}T${event.startTime}:00`);
    console.log(eventStart);
    const eventEnd = new Date(`${event.Date}T${event.endTime}:00`);
    console.log(eventEnd);

    // Check for a gap between the previous end and the current event's start
    if (eventStart > previousEnd) {
      emptyIntervals.push({
        start: new Date(previousEnd), // Start of the gap
        end: new Date(eventStart),   // Start of the current event
      });
    }

    // Update the previousEnd to the latest end time of the current event
    if (eventEnd > previousEnd) {
      previousEnd = new Date(eventEnd);
    }
  });

  // Check for a gap between the last event and the overall end date
  if (previousEnd < new Date(endDate1)) {
    emptyIntervals.push({
      start: new Date(previousEnd),
      end: new Date(endDate1),
    });
  }

  return emptyIntervals;
}

function displayEmptyTimings(events, emptyTimings) {
  // console.log(events);
  // console.log(emptyTimings);
  const emptyTimingsList = document.getElementById('empty-timings-list');
  emptyTimingsList.innerHTML = `
    <h4>Existing Events:</h4>
    ${events.length === 0 ? '<p>No events found.</p>' : ''}
    ${events.map(event => `
      <div class="list-group-item">
        <h5 class="mb-1">${event.EventTitle}</h5>
        <p class="mb-1">${event.Description}</p>
        <small>Date: ${new Date(event.Date).toLocaleString()}</small><br>
        <small>Category: ${event.category}</small><br>
        <small>City: ${event.city}</small><br>
        <small>Area: ${event.area}</small><br>
        <small>Created By: ${event.createdBy}</small><br>
      </div>
    `).join('')}

    <h4 class="mt-4">Available Time Slots:</h4>
    ${emptyTimings.length === 0 ? '<p>No available time slots.</p>' : ''}
    ${emptyTimings.map(interval => `
      <div class="list-group-item">
        <p><strong>From:</strong> ${interval.start.toLocaleString()}</p>
        <p><strong>To:</strong> ${interval.end.toLocaleString()}</p>
      </div>
    `).join('')}
  `;
}

export async function loadMatching(user) {
  const matchingContent = document.getElementById('matching');
  matchingContent.innerHTML = `
    <div class="container mt-4">
      <h3>Find Matching Users</h3>
      <form id="matching-form">
        <div class="form-group
          <label for="city">City</label>
          <select class="form-control" id="city" required>
            <!-- Cities will be populated here -->
          </select>
        </div>
        <div class="form-group">
          <label for="area">Area</label>
          <select class="form-control" id="area">
          </select>
        </div>
        <button type="submit" class="btn btn-primary">Find Matching Users</button>
      </form>
    </div>
    <div class="container mt-4" id="matching-users-list">
    </div>
  `;

  // Populate city dropdown
  const citySelect = document.getElementById('city');
  const cities = await getCities();
  citySelect.innerHTML = '<option value="" default>Select City</option>';
  cities.forEach(city => {
    const city_name = city.get('name');
    citySelect.innerHTML += `<option value="${city_name}">${city_name}</option>`;
  });

  // Handle city change to populate areas
  citySelect.addEventListener('change', async (e) => {
    const selectedCity = e.target.value;
    const areas = await getAreasByCity(selectedCity);
    const areaSelect = document.getElementById('area');
    areaSelect.innerHTML = '<option value="" default>Select Area</option>';
    areas.forEach(area => {
      areaSelect.innerHTML += `<option value="${area}">${area}</option>`;
    });
  });

  // // Populate sport dropdown
  // const sportSelect = document.getElementById('sport');
  // const sports = await getCategories();
  // sportSelect.innerHTML = '<option value="" default>Select Sport</option>';
  // sports.forEach(sport => {
  //   const sport_name = sport.properties.SportsName;
  //   sportSelect.innerHTML += `<option value="${sport_name}">${sport_name}</option>`;
  // });

  // Attach the form submission handler
  const matchingForm = document.getElementById('matching-form');
  matchingForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const city = document.getElementById('city').value;
    var area = document.getElementById('area').value;
    console.log(city, area);

    if (area === "") {
      area = null;
    }

    const users = await getMatchingUsers(city, area);
    try {
      console.log(users);
      displayMatchingUsers(users);
    } catch (error) {
      console.error('Error fetching matching users:', error);
      showError('Failed to find matching users. Please try again.');
    }
  });
}

function displayMatchingUsers(users) {
  const matchingUsersList = document.getElementById('matching-users-list');
  matchingUsersList.innerHTML = '';

  if (users.length === 0) {
    matchingUsersList.innerHTML = '<p>No matching users found.</p>';
    return;
  }

  users.forEach(user => {
    console.log(user);
    matchingUsersList.innerHTML += `
      <div class="list-group-item">
        <h5 class="mb-1">${user.Name}</h5>
        <p class="mb-1">${user.Email}</p>
        <p class="mb-1">City: ${user.city}</p>
        <p class="mb-1">Area: ${user.area}</p>
      </div>
    `;
  });
}

// async function findEmptyTimingsAction(user) {
//   // Fetch form data
//   console.log("Find Empty Timings");
  
// } 

// Expose functions to global scope if necessary
window.loadShowEvents = loadShowEvents;
window.loadMyEvents = loadMyEvents;
window.loadCreateEvent = loadCreateEvent;
window.loadUserProfile = loadUserProfile;
window.showInterestAction = showInterestAction;
window.editEventAction = editEventAction;
window.deleteEventActionUser = deleteEventActionUser;
window.showInteresteesAction = showInteresteesAction;
// window.findEmptyTimingsAction = findEmptyTimingsAction;