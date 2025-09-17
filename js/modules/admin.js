// js/modules/admin.js

// import { driver } from "neo4j-driver";

// import { db } from './firebase.js';
import { driver, showError, showSuccess } from "../app.js";

export async function addCategory(name) {
  const session = driver.session();
  try {
    // Check if the category already exists
    const checkResult = await session.run(
      "MATCH (s:Sports {SportsName: $name}) RETURN s",
      { name }
    );
    if (checkResult.records.length > 0) {
      //   showError("Category already exists");
      throw new Error("Category already exists");
    }

    await session.run("CREATE (:Sports {SportsName: $name})", { name });
    showSuccess("Category added successfully");
  } catch (error) {
    console.error(error);
    showError("Error adding category");
  } finally {
    await session.close();
  }
}

// Function to edit a sports category
export async function editCategory(oldName, newName) {
  const session = driver.session();
  try {
    // Check if the new category name already exists
    const checkResult = await session.run(
      "MATCH (s:Sports {SportsName: $newName}) RETURN s",
      { newName }
    );
    if (checkResult.records.length > 0) {
      throw new Error("Category already exists");
    }

    // Update the category
    const result = await session.run(
      "MATCH (s:Sports {SportsName: $oldName}) SET s.SportsName = $newName RETURN s",
      { oldName, newName }
    );

    if (result.records.length > 0) {
      showSuccess("Category updated successfully");
    } else {
      throw new Error("Category not found");
    }
  } catch (error) {
    console.error(error);
    showError("Error updating category");
  } finally {
    await session.close();
  }
}

// Function to delete a sports category
export async function deleteCategory(categoryName) {
  const session = driver.session();
  try {
    // Check if there are any events linked to the category
    const eventsResult = await session.run(
      "MATCH (:Sports {SportsName: $categoryName})<-[:IS_OF]-(e:Event) RETURN e",
      { categoryName }
    );

    if (eventsResult.records.length > 0) {
      // Delete linked events first
      await session.run(
        "MATCH (:Sports {SportsName: $categoryName})<-[:IS_OF]-(e:Event) DETACH DELETE e",
        { categoryName }
      );
      showSuccess("Events in the category deleted successfully");
    }

    // Delete the category
    const result = await session.run(
      "MATCH (s:Sports {SportsName: $categoryName}) DETACH DELETE s",
      { categoryName }
    );

    if (result.summary.counters.updates().nodesDeleted > 0) {
      showSuccess("Category deleted successfully");
    } else {
      throw new Error("Category not found");
    }
  } catch (error) {
    console.error(error);
    showError("Error deleting category");
  } finally {
    await session.close();
  }
}

// Function to get all sports categories
export async function getCategories() {
  const session = driver.session();
  var cats = [];
  try {
    const result = await session.run("MATCH (s:Sports) RETURN s");
    cats = result.records.map((record) => record.get("s"));
  } catch (error) {
    console.error(error);
    showError("Error getting categories");
  } finally {
    await session.close();
    return cats;
  }
}

// Function to add a new area to a city
export async function addArea(cityName, areaName) {
  const session = driver.session();
  try {
    // Ensure the city exists
    const cityResult = await session.run(
      "MATCH (c:City {CityName: $cityName}) RETURN c",
      { cityName }
    );
    if (cityResult.records.length === 0) {
      throw new Error("City not found");
    }

    // Check if the area already exists
    const areaResult = await session.run(
      "MATCH (c:City {CityName: $cityName})<-[:IS_IN]-(a:Area {AreaName: $areaName}) RETURN a",
      { cityName, areaName }
    );
    if (areaResult.records.length > 0) {
      throw new Error("Area already exists");
    }

    // Create the area and link it to the city
    await session.run(
      "MATCH (c:City {CityName: $cityName}) CREATE (c)<-[:IS_IN]-(:Area {AreaName: $areaName})",
      { cityName, areaName }
    );

    showSuccess("Area added successfully");
  } catch (error) {
    console.error(error);
    showError("Error adding area");
  } finally {
    await session.close();
  }
}

// Function to get all areas
export async function getAreas() {
  const session = driver.session();
  var areas = [];
  try {
    const result = await session.run(
      "MATCH (c:City)<-[:IS_IN]-(a:Area) RETURN c.CityName AS city, a.AreaName AS area"
    );
    areas = result.records;
    showSuccess("Areas fetched successfully");
  } catch (error) {
    console.error(error);
    showError("Error getting areas");
  } finally {
    await session.close();
    return areas;
  }
}

// Function to edit an area in a city
export async function editArea(cityName, oldAreaName, newAreaName) {
  const session = driver.session();
  try {
    // Check if the city exists
    const cityResult = await session.run(
      "MATCH (c:City {CityName: $cityName}) RETURN c",
      { cityName }
    );
    if (cityResult.records.length === 0) {
      throw new Error("City not found");
    }

    // Check if the new area name already exists
    const areaResult = await session.run(
      "MATCH (c:City {CityName: $cityName})<-[:IS_IN]-(a:Area {AreaName: $newAreaName}) RETURN a",
      { cityName, newAreaName }
    );
    if (areaResult.records.length > 0) {
      throw new Error("New area name already exists");
    }

    // Update the area name
    const result = await session.run(
      "MATCH (c:City {CityName: $cityName})<-[:IS_IN]-(a:Area {AreaName: $oldAreaName}) " +
        "SET a.AreaName = $newAreaName RETURN a",
      { cityName, oldAreaName, newAreaName }
    );

    if (result.records.length > 0) {
      showSuccess("Area updated successfully");
    } else {
      throw new Error("Area not found");
    }
  } catch (error) {
    console.error(error);
    showError("Error updating area");
  } finally {
    await session.close();
  }
}

// Function to delete an area from a city
export async function deleteArea(cityName, areaName) {
    console.log("Deleting ", cityName, areaName);
  const session = driver.session();
  try {
    // Check if the area exists
    const areaResult = await session.run(
      "MATCH (c:City {CityName: $cityName})<-[:IS_IN]-(a:Area {AreaName: $areaName}) RETURN a",
      { cityName, areaName }
    );
    console.log(areaResult.records.length);
    if (areaResult.records.length === 0) {
      throw new Error("Area not found");
    }
    await session.run(
        `
        MATCH (c:City {CityName: $cityName})<-[:IS_IN]-(a:Area {AreaName: $areaName})
        OPTIONAL MATCH (a)<-[:LIVES_IN]-(u:User)-[:CREATED_BY]->(e:Event)
        DETACH DELETE e
        `,
        { cityName, areaName }
      );
    showSuccess("Events Created by users in that Area deleted successfully");
  
    // Delete users living in the area
    await session.run(
        `
        MATCH (c:City {CityName: $cityName})<-[:IS_IN]-(a:Area {AreaName: $areaName})
        OPTIONAL MATCH (a)<-[:LIVES_IN]-(u:User)
        DETACH DELETE u
        `,
        { cityName, areaName }
        );
    showSuccess("Users in that Area deleted successfully");

    // Delete events hosted by the area
    await session.run(
        `
        MATCH (c:City {CityName: $cityName})<-[:IS_IN]-(a:Area {AreaName: $areaName})
        OPTIONAL MATCH (a)<-[:IS_IN]-(e:Event)
        DETACH DELETE e
        `,
        { cityName, areaName }
        );
    showSuccess("Events in that Area deleted successfully");


    // Delete the area
    const result = await session.run(
      "MATCH (c:City {CityName: $cityName})<-[:IS_IN]-(a:Area {AreaName: $areaName}) DETACH DELETE a",
      { cityName, areaName }
    );

    if (result.summary.counters.updates().nodesDeleted > 0) {
      showSuccess("Area deleted successfully");
    } 
    else {
      throw new Error("Failed to delete area");
    }
  } catch (error) {
    console.error(error);
    showError("Error deleting area");
  } finally {
    await session.close();
  }
}

// Function to add a new city
export async function addCity(cityName) {
  const session = driver.session();
  try {
    // Check if the city already exists
    const cityResult = await session.run(
      "MATCH (c:City {CityName: $cityName}) RETURN c",
      { cityName }
    );
    if (cityResult.records.length > 0) {
      throw new Error("City already exists");
    }

    // Create the city
    await session.run("CREATE (:City {CityName: $cityName})", { cityName });
    showSuccess("City added successfully");
  } catch (error) {
    console.error(error);
    showError("Error adding city");
  } finally {
    await session.close();
  }
}

// Function to get all cities
export async function getCities() {
  const session = driver.session();
  var cities = [];
  try {
    const result = await session.run(
      "MATCH (c:City) RETURN c.CityName AS name"
    );
    cities = result.records;
  } catch (error) {
    console.error(error);
    showError("Error getting cities");
    cities = [];
  } finally {
    await session.close();
    return cities;
  }
}

// Function to delete a city
export async function deleteCity(cityName) {
  const session = driver.session();
  try {
    // Check if the city exists
    const cityResult = await session.run(
      "MATCH (c:City {CityName: $cityName}) RETURN c",
      { cityName }
    );
    if (cityResult.records.length === 0) {
      throw new Error("City not found");
    }

    // list of areas in the city
    const areasResult = await session.run(
      "MATCH (c:City {CityName: $cityName})<-[:IS_IN]-(a:Area) RETURN a",
      { cityName }
    );
    if (areasResult.records.length > 0) {
        area_names = areasResult.records.map((record) => record.get("a").properties.AreaName);
        for (var i = 0; i < area_names.length; i++) {
            await deleteArea(cityName, area_names[i]);
        }
    }

    // Delete the city
    const result = await session.run(
      "MATCH (c:City {CityName: $cityName}) DETACH DELETE c",
      { cityName }
    );

    if (result.summary.counters.updates().nodesDeleted > 0) {
      showSuccess("City deleted successfully");
    } else {
      throw new Error("Failed to delete city");
    }
  } catch (error) {
    console.error(error);
    showError("Error deleting city");
  } finally {
    await session.close();
  }
}

// Function to edit a city name
export async function editCity(cityName, newCityName) {
  const session = driver.session();
  try {
    // Check if the new city name already exists
    const cityResult = await session.run(
      "MATCH (c:City {CityName: $newCityName}) RETURN c",
      { newCityName }
    );
    if (cityResult.records.length > 0) {
      throw new Error("New city name already exists");
    }

    // check if the city exists
    const checkResult = await session.run(
      "MATCH (c:City {CityName: $cityName}) RETURN c",
      { cityName }
    );
    if (checkResult.records.length === 0) {
        throw new Error("City not found");
        }


    // Update the city name
    const result = await session.run(
      "MATCH (c:City {CityName: $cityName}) SET c.CityName = $newCityName RETURN c",
      { cityName, newCityName }
    );

    if (result.records.length > 0) {
      showSuccess("City updated successfully");
    } else {
      throw new Error("City not found");
    }
  } catch (error) {
    console.error(error);
    showError("Error updating city");
  } finally {
    await session.close();
  }
}

// // Add a sports category
// export async function addCategory(name) {

// }

// Update a sports category
// export async function editCategory(categoryName, categoryName) {
//   //   if name already exists, return error
// }

// // Delete a sports category
// export async function deleteCategory(categoryName) {
//   //   if there are no events in the category, delete it
//   // else delete all events in the category, then delete the category
// }

// export async function getCategories() {}

// export async function addArea(cityName, areaName) {}

// export async function getAreas() {}

// export async function deleteArea(cityName, areaName) {}

// export async function editArea(cityName, areaName) {}

// export async function addCity(cityName) {}

// export async function getCities() {}

// export async function deleteCity(cityName) {}

// export async function editCity(cityName, newCityName) {}

// Similar functions for cities and areas can be added
