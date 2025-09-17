// js/adminDashboard.js

// import { auth, db } from './firebase.js';
// import { doc, getDoc, setDoc, updateDoc, deleteDoc, collection, query, where, getDocs, addDoc } from 'firebase/firestore';
import { showError, showSuccess } from '../app.js'; // Ensure the correct path
import { addCategory, getCategories, editCategory, deleteCategory } from './admin.js';  // CRUD categroies
import { addCity, getCities, editCity, deleteCity } from './admin.js';  // CRUD cities
import { addArea, getAreas, editArea, deleteArea } from './admin.js';  // CRUD areas
// import { deleteEvent } from './event.js';  // Delete events
// import {}


export function loadAdminDashboard() {
  const dashboardContent = document.getElementById('dashboard-content');

  dashboardContent.innerHTML = `
    <h2>Admin Dashboard</h2>
    <ul class="nav nav-tabs" id="adminDashboardTabs" role="tablist">
      <li class="nav-item">
        <a class="nav-link active" id="manage-categories-tab" data-toggle="tab" href="#manage-categories" role="tab">Manage Categories</a>
      </li>
      <li class="nav-item">
        <a class="nav-link" id="manage-cities-tab" data-toggle="tab" href="#manage-cities" role="tab">Manage Cities</a>
      </li>
      <li class="nav-item">
        <a class="nav-link" id="manage-areas-tab" data-toggle="tab" href="#manage-areas" role="tab">Manage Areas</a>
      </li>
      <li class="nav-item">
        <a class="nav-link" id="delete-events-tab" data-toggle="tab" href="#delete-events" role="tab">Delete Events</a>
      </li>
    </ul>
    <div class="tab-content" id="adminDashboardTabContent">
      <div class="tab-pane fade show active" id="manage-categories" role="tabpanel">
        <!-- Manage sports categories -->
      </div>
      <div class="tab-pane fade" id="manage-cities" role="tabpanel">
        <!-- Manage cities -->
      </div>
      <div class="tab-pane fade" id="manage-areas" role="tabpanel">
        <!-- Manage areas -->
      </div>
      <div class="tab-pane fade" id="delete-events" role="tabpanel">
        <!-- Delete events -->
      </div>
    </div>
  `;

  const manageCategoriesTab = document.getElementById('manage-categories-tab');
  const manageCitiesTab = document.getElementById('manage-cities-tab');
  const manageAreasTab = document.getElementById('manage-areas-tab');
  const deleteEventsTab = document.getElementById('delete-events-tab');

  manageCategoriesTab.addEventListener('click', function (e) {
    e.preventDefault();
    loadManageCategories();
  });
  manageCitiesTab.addEventListener('click', function (e) {
    e.preventDefault();
    loadManageCities();
  });
  manageAreasTab.addEventListener('click', function (e) {
    e.preventDefault();
    loadManageAreas();
  });
  deleteEventsTab.addEventListener('click', function (e) {
    e.preventDefault();
    loadDeleteEvents();
  });

  loadManageCategories(); // Load categories by default
}


// // Function to load and manage sports categories
export async function loadManageCategories() {
  const manageCategoriesContent = document.getElementById('manage-categories');
  console.log("Loading manage categories");
  manageCategoriesContent.innerHTML = `
    <div class="container mt-4">
      <h3>Manage Sports Categories</h3>
      
      <!-- Form to Add New Category -->

      <form id="add-category-form" class="mb-4">
        <div class="form-group">
          <label for="category-name">Category Name</label>
          <input type="text" class="form-control" id="category-name" placeholder="Enter category name" required>
        </div>
        <button type="submit" class="btn btn-primary">Add Category</button>
      </form>
      
      <!-- List of Existing Categories -->

      <table class="table table-bordered" id="categories-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <!-- Categories will be populated here -->
        </tbody>
      </table>
    </div>
  `;

  showCategories();

  const addCategoryForm = document.getElementById('add-category-form');
  addCategoryForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    addCategoryAction();
  }, { once: true });
}


// Function to load and manage cities
export async function loadManageCities() {
  const manageCitiesContent = document.getElementById('manage-cities');
  manageCitiesContent.innerHTML = `
    <div class="container mt-4">
      <h3>Manage Cities</h3>
      
      <!-- Form to Add New City -->
      <form id="add-city-form" class="mb-4">
        <div class="form-group">
          <label for="city-name">City Name</label>
          <input type="text" class="form-control" id="city-name" placeholder="Enter city name" required>
        </div>
        <button type="submit" class="btn btn-primary">Add City</button>
      </form>
      
      <!-- List of Existing Cities -->
      <table class="table table-bordered" id="cities-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <!-- Cities will be populated here -->
        </tbody>
      </table>
    </div>
  `;

  showCities();

  const addCityForm = document.getElementById('add-city-form');
  addCityForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    addCityAction();
    
  }, { once: true });
}


// Function to load and manage areas
export async function loadManageAreas() {
  const manageAreasContent = document.getElementById('manage-areas');

  manageAreasContent.innerHTML = `
    <div class="container mt-4">
      <h3>Manage Areas</h3>
      
      <!-- Form to Add New Area -->
      <form id="add-area-form" class="mb-4">
        <div class="form-group">
          <label for="area-name">Area Name</label>
          <input type="text" class="form-control" id="area-name" placeholder="Enter area name" required>
        </div>
        <div class="form-group">
          <label for="area-city">Select City</label>
          <select class="form-control" id="area-city" required>
            <!-- Cities will be populated here from cities list -->
          </select>
        </div>
        <button type="submit" class="btn btn-primary">Add Area</button>
      </form>
      
      <!-- List of Existing Areas -->
      <table class="table table-bordered" id="areas-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>City</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <!-- Areas will be populated here -->
        </tbody>
      </table>
    </div>
  `;

  const addAreaForm = document.getElementById('add-area-form');
  const areasTableBody = document.querySelector('#areas-table tbody');
  // const areaCitySelect = document.getElementById('area-city');

  await populateDropdown();

  showAreas();

  // Handle Add Area Form Submission
  addAreaForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    addAreaAction();
  }, { once: true });
}


// Function to load and manage (delete) events
export async function loadDeleteEvents() {
  const deleteEventsContent = document.getElementById('delete-events');
  deleteEventsContent.innerHTML = `
    <div class="container mt-4">
      <h3>Delete Events</h3>
      
      <!-- List of Events with Delete Option -->
      <table class="table table-bordered" id="delete-events-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Description</th>
            <th>Date</th>
            <th>Created By</th>
            <th>Created At</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <!-- Events will be populated here -->
        </tbody>
      </table>
    </div>
  `;

  showDeleteEvents();
}




async function showCategories(){
  var categories = [];
  // Fetch and display existing categories
  try {
    categories = await getCategories();
  } catch (error) {
    console.error('Error fetching categories:', error);
    showError('Failed to load categories.');
  }
  finally{
    displayCategories(categories);
  }
}

async function displayCategories(categories){
  const categoriesTableBody = document.getElementById('categories-table');
  categoriesTableBody.innerHTML = '';
  if (categories.length === 0) {
    categoriesTableBody.innerHTML = '<tr><td colspan="3">No categories found.</td></tr>';
    return;
  }
  categories.forEach(category => {
    categoriesTableBody.innerHTML += `
    <tr>
      <td id="${category.elementId}">${(category.properties.SportsName)}</td>
      <td>
        <button class="btn btn-sm btn-info" onclick="editCategoryAction('${category.properties.SportsName}')">Edit</button>
        <button class="btn btn-sm btn-danger" onclick="deleteCategoryAction('${category.properties.SportsName}')">Delete</button>
      </td>
      </tr>
    `;
  });
}

async function addCategoryAction(){
  const categoryNameInput = document.getElementById('category-name');
  const categoryName = categoryNameInput.value.trim();

  if (!categoryName) {
    showError('Category name cannot be empty.');
    return;
  }
  console.log("Adding category");
  console.log(categoryName);
  try {
    await addCategory(categoryName);
    showSuccess('Category added successfully.');
    loadManageCategories(); // Reload categories
  } catch (error) {
    console.error('Error adding category:', error);
    showError('Failed to add category. Please try again.');
  }
  loadManageCategories();
}

async function showCities(){
  var cities = [];
  try {
    cities = await getCities();
  } catch (error) {
    console.error('Error fetching cities:', error);
    showError('Failed to load cities.');
  }
  finally{
    displayCities(cities);
  }
}

async function displayCities(cities){
  citiesTableBody = document.getElementById('cities-table');
  citiesTableBody.innerHTML = '';
  if (cities.length === 0) {
    citiesTableBody.innerHTML = '<tr><td colspan="3">No cities found.</td></tr>';
    return;
  }
  cities.forEach(city => {
      const cityId = city.elementId;
      const name = city.get('name');
      citiesTableBody.innerHTML += `
        <tr>
          <td id="${name}">${(name)}</td>
          <td>
            <button class="btn btn-sm btn-info" onclick="editCityAction('${name}')">Edit</button>
            <button class="btn btn-sm btn-danger" onclick="deleteCityAction('${name}')">Delete</button>
          </td>
        </tr>
      `;});
}

async function addCityAction(){
  const cityNameInput = document.getElementById('city-name');
  const cityName = cityNameInput.value.trim();

  if (!cityName) {
    showError('City name cannot be empty.');
    return;
  }

  try {
    await addCity(cityName);
    showSuccess('City added successfully.');
    loadManageCities(); // Reload cities
  } catch (error) {
    console.error('Error adding city:', error);
    showError('Failed to add city. Please try again.');
  }
  loadManageCities();
}

async function populateDropdown(){
  // Fetch and populate cities in the dropdown
  const areaCitySelect = document.getElementById('area-city');
  var cities = [];
  try {
    cities = await getCities();
    
  } 
  catch (error) {
    console.error('Error fetching cities for areas:', error);
    showError('Failed to load cities. Please try again.');
  }
  finally{
    if (cities.length === 0) {
      areaCitySelect.innerHTML = '<option value="" default>No cities found.</option>';
      return;
    }
    areaCitySelect.innerHTML += '<option value="" default>Select a city</option>';
    cities.forEach(city => {
      // console.log(city, city.get('name'));
      var name = city.get('name');
      areaCitySelect.innerHTML += `<option value="${name}">${name}</option>`;
    });
  }
}

async function showAreas(){
  var areas = [];
  try {
    areas = await getAreas();
  } catch (error) {
    console.error('Error fetching areas:', error);
    showError('Failed to load areas.');
  }
  finally{
    displayAreas(areas);
  }
}

async function displayAreas(areas){
  areasTableBody = document.getElementById('areas-table');
  areasTableBody.innerHTML = '';
  if (areas.length === 0) {
    areasTableBody.innerHTML = '<tr><td colspan="4">No areas found.</td></tr>';
    return;
  }
  // console.log(areas);
  areas.forEach(area => {
    // const areaId = area.elementId;
    const areaName = area.get('area');
    const cityName = area.get('city');
    areasTableBody.innerHTML += `
      <tr>
        <td>${(areaName)}</td>
        <td>${(cityName)}</td>
        <td>
          <button class="btn btn-sm btn-info" onclick="editAreaAction('${areaName}', '${cityName}')">Edit</button>
          <button class="btn btn-sm btn-danger" onclick="deleteAreaAction('${areaName}', '${cityName}')">Delete</button>
        </td>
      </tr>
    `;
  });
}

async function addAreaAction(){
  const areaNameInput = document.getElementById('area-name');
  const areaCitySelect = document.getElementById('area-city');
  const areaName = areaNameInput.value.trim();
  const cityName = areaCitySelect.value;
  console.log("Adding area", areaName, cityName);

  if (!areaName || !cityName) {
    showError('All fields are required.');
    return;
  }

  try {
    await addArea(cityName, areaName);
    showSuccess('Area added successfully.');
    areaNameInput.value = ''; // Reset form
    loadManageAreas(); // Reload areas
  } catch (error) {
    console.error('Error adding area:', error);
    showError('Failed to add area. Please try again.');
  }
  loadManageAreas();
}
  
async function showDeleteEvents(){
  var events = [];
  try {
    events = await getDeleteEvents();
  } catch (error) {
    console.error('Error fetching events:', error);
    showError('Failed to load events.');
  }
  finally{
    displayDeleteEvents(events);
  }
}

async function displayDeleteEvents(events){
  // display events             
  // <td>${(event.title)}</td>
  // <td>${(event.description)}</td>
  // <td>${eventDate}</td>
  // <td>${creatorName}</td>
  // <td>${createdAt}</td>
  // and sports etc with a delete button

  // const deleteEventsTableBody = document.querySelector('#delete-events-table tbody');

  // // Fetch and display all events
  // try {
  //   console.log("Fetching events");
  //   const eventsRef = collection(db, 'sports_events');
  //   const eventsSnapshot = await getDocs(eventsRef);
  //   console.log(eventsSnapshot);

  //   if (eventsSnapshot.empty) {
  //     deleteEventsTableBody.innerHTML = '<tr><td colspan="6">No events found.</td></tr>';
  //   } 
  //   else {
  //     for (const docSnap of eventsSnapshot.docs) {
  //       console.log(docSnap);
  //       const event = docSnap.data();
  //       const eventId = docSnap.id;
  //       console.log(event);
  //       const createdAt = new Date(event.created_at.seconds * 1000).toLocaleString();

  //       // Fetch creator's user data
  //       const userRef = doc(db, 'users', event.created_by);
  //       const userSnap = await getDoc(userRef);
  //       var creatorName;
  //       if (!userSnap.exists()) {
  //         console.error('User not found for event:', eventId);
  //         creatorName = 'Unknown';
  //       }
  //       else{
  //         creatorName = userSnap.data().name;
  //       }

  //       const eventDate = event.date instanceof Date ? event.date.toLocaleString() : (event.date);

  //       deleteEventsTableBody.innerHTML += `
  //         <tr>
  //           <td>${(event.title)}</td>
  //           <td>${(event.description)}</td>
  //           <td>${eventDate}</td>
  //           <td>${creatorName}</td>
  //           <td>${createdAt}</td>
  //           <td>
  //             <button class="btn btn-sm btn-danger" onclick="deleteEventAdmin('${eventId}')">Delete</button>
  //           </td>
  //         </tr>
  //       `;
  //     }
  //   }
  // } catch (error) {
  //   console.error('Error fetching events:', error);
  //   showError('Failed to load events.');
  // }
}

async function deleteEventAction(eventId){
  // Delete the event
  try {
    await deleteEvent(eventId);
    showSuccess('Event deleted successfully.');
    loadDeleteEvents(); // Reload events
  } catch (error) {
    console.error('Error deleting event:', error);
    showError('Failed to delete event. Please try again.');
  }
}

async function deleteCategoryAction(categoryName) {
  await deleteCategory(categoryName);
  showSuccess('Category deleted successfully.');
  loadManageCategories(); // Reload categories
}

async function editCategoryAction(categoryId) {
  const newCategoryName = prompt('Enter new category name:');
  if (!newCategoryName) {
    return;
  }
  await editCategory(categoryId, newCategoryName);
  showSuccess('Category updated successfully.');
  loadManageCategories(); // Reload categories

}

async function editAreaAction(areaName, cityName){
  const newAreaName = prompt('Enter new area name:');
  if (!newAreaName) {
    return;
  }
  await editArea(cityName, areaName, newAreaName);
  showSuccess('Area updated successfully.');
  loadManageAreas(); // Reload areas
}

export async function deleteAreaAction(areaName, cityName){
  try
  {
    console.log("Deleting area", areaName, cityName);
    await deleteArea(cityName, areaName);
    showSuccess('Area deleted successfully.');
    loadManageAreas(); // Reload areas
  }
  catch (error) {
    console.error('Error deleting area:', error);
    showError('Failed to delete area. Please try again.');
  }
}

async function editCityAction(cityName){
  const newCityName = prompt('Enter new city name:');
  if (!newCityName) {
    return;
  }
  await editCity(cityName, newCityName);
  showSuccess('City updated successfully.');
  loadManageCities(); // Reload cities
}

async function deleteCityAction(cityName){
  try
  {
    console.log("Deleting city", cityName);
    await deleteCity(cityName);
    showSuccess('City deleted successfully.');
    loadManageCities(); // Reload cities
  }
  catch (error) {
    console.error('Error deleting city:', error);
    showError('Failed to delete city. Please try again.');
  }
  
}

window.editCategoryAction = editCategoryAction;
window.deleteCategoryAction = deleteCategoryAction;
window.editCityAction = editCityAction;
window.deleteCityAction = deleteCityAction;
window.editAreaAction = editAreaAction;
window.deleteAreaAction = deleteAreaAction;
window.deleteEventAction = deleteEventAction;