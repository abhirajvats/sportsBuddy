// js/modules/user.js

import { query } from 'firebase/firestore';
import { driver } from '../app.js';
// import { db } from './firebase.js';
import { showError, showSuccess } from '../app.js';

// // Create or update user profile
// export function saveUserProfile(uid, data) {
//   return db.collection('users').doc(uid).set(data, { merge: true });
// }

// // Fetch user profile
// export function getUserProfile(uid) {
//   return db.collection('users').doc(uid).get();
// }


export async function getEvents(currentUserId) {
  // Implement function to get events not created by current user
  const session = driver.session();
  var events = [];
  console.log('Fetching events for user:', currentUserId);
  try {
    const result = await session.run(
      `
      MATCH (e:Event)-[:IS_OF]->(s:Sports)
      MATCH (e)-[:IS_IN]->(a:Area)-[:IS_IN]->(c:City)
      MATCH (e)<-[:CREATED_BY]-(u:User)
      WHERE NOT (e)<-[:CREATED_BY]-(:User {uid: $currentUserId})
      RETURN e {.*, category: s.SportsName, area : a.AreaName, city : c.CityName, createdBy : u.Email} AS event
      `,
      { currentUserId }
    );
    events = result.records.map(record => record.get('event'));
  } catch (error) {
    console.error('Error fetching events:', error);
    throw new Error('Failed to fetch events.');
  } finally {
    await session.close();
    console.log(events);
    return events;
  }
}

export async function showInterest(eventId, userId) {
  eventId = Number(eventId);
  const session = driver.session();
  console.log('Recording interest for event:', Number(eventId), 'by user:', userId);
  // const res = await session.run(
  //   `MATCH (u:User {uid: $userId}) RETURN u
  //   `, { userId });
  // console.log(res.records);
  try {

    // const res2 = await session.run(
    //   `
    //   MATCH (e:Event {id: $eventId})
    //   RETURN e
    //   `, { eventId });
    // console.log(res2.records);

    await session.run(
      `
      MATCH (u:User {uid: $userId}), (e:Event {id: $eventId})
      MERGE (u)-[:SHOWS_INTEREST]->(e)
      `,
      { eventId, userId }
    );
    console.log('Interest recorded successfully');
  } catch (error) {
    console.error('Error expressing interest:', error);
    throw new Error('Failed to record interest.');
  } finally {
    await session.close();
  }
}


export async function getMyEvents(userId) {
  const session = driver.session();
  try {
    const result = await session.run(
      `
      MATCH (u:User {uid: $userId})-[:CREATED_BY]->(e:Event)-[:IS_OF]->(s:Sports)
      MATCH (e)-[:IS_IN]->(a:Area)-[:IS_IN]->(c:City)
      RETURN e {.*, category: s.SportsName, area : a.AreaName, city : c.CityName} AS event
      `,
      { userId }
    );
    console.log(result.records.map(record => record.get('event')));
    return result.records.map(record => record.get('event'));
  } catch (error) {
    console.error('Error fetching user events:', error);
    throw new Error('Failed to fetch user events.');
  } finally {
    await session.close();
  }
}




export async function getInterestees(eventId) {
  eventId = Number(eventId);
  console.log('Fetching interestees for event:', eventId);
  const session = driver.session();
  try {
    const result = await session.run(
      `
      MATCH (u:User)-[:SHOWS_INTEREST]->(e:Event {id: $eventId})
      RETURN u {id: u.uid, name: u.Name, email: u.Email} AS user
      `,
      { eventId }
    );
    console.log(result.records.map(record => record.get('user')));
    return result.records.map(record => record.get('user'));
  } catch (error) {
    console.error('Error fetching interestees:', error);
    throw new Error('Failed to fetch interestees.');
  } finally {
    await session.close();
  }
}


export async function getUserProfile(userId) {
  // Implement function to get user profile data
  const session = driver.session();
  try {
    // const result = await session.run(
    //   `MATCH (u:User {uid: $userId}) 
    //   RETURN u`,
    //   { userId }
    // );
    // if there exists a lives in relationship, then return the city and area
    const result = await session.run(
      `MATCH (u:User {uid: $userId})
      OPTIONAL MATCH (u)-[:LIVES_IN]->(a:Area)-[:IS_IN]->(c:City)
      RETURN u, a, c`,
      { userId }
    );
    console.log(result.records);
    if (result.records.length === 0) {
      return null;
    }
    return result.records[0];
  }
  catch (error) {
    console.error(error);
    throw new Error('Failed to fetch user profile');
  }
  finally {
    await session.close();
  }
}

export async function updateUserProfile(userId, updatedData) {
  // Implement function to update user profile
  const session = driver.session();
  console.log(updatedData);
  console.log(userId);
  try {
    console.log(updatedData);
    const area = updatedData.Area;
    const city = updatedData.City;
    console.log(updatedData.Name, updatedData.Area, updatedData.City);
    const result = await session.run(
      `MATCH (u:User {uid: $userId}), (a:Area {AreaName: $updatedData.Area}), (c:City {CityName: $updatedData.City})
// Remove all existing LIVES_IN relationships for the user
MATCH (u)-[r:LIVES_IN]->()
DELETE r

// Create the new LIVES_IN relationship
MERGE (u)-[:LIVES_IN]->(a)

// Set the updated name for the user
SET u.Name = $updatedData.Name

RETURN u, a, c`,
      { userId, updatedData }
    );
    console.log(result.records);
    showSuccess('Profile updated successfully');
  }
  catch (error) {
    console.error(error);
    showError('Failed to update profile');
  }
  finally {
    await session.close();
  }
}

export async function getAreasByCity(cityName) {
  // Implement function to get list of areas for a given city
  const session = driver.session();
  try {
    const result = await session.run(
      `
      MATCH (c:City {CityName: $cityName})<-[:IS_IN]-(a:Area)
      RETURN a.AreaName AS name
      `,
      { cityName }
    );
    return result.records.map(record => record.get('name'));
  } catch (error) {
    console.error('Error fetching areas:', error);
    throw new Error('Failed to fetch areas.');
  } finally {
    await session.close();
  }
}

export async function createUser(name, email, uid){
  // Implement function to create a new user
  const session = driver.session();

  const result = await session.run(
    'MATCH (u:User {Email: $email}) RETURN u',
    { email }
  );
  console.log(result.records);
  if (result.records.length > 0) {
    if (result.records[0].get('u').properties.uid === uid) {
      showSuccess('User already exists');
      return;
    }
    else{
      const result = await session.run(
        'MATCH (u:User {Email: $email}) SET u.uid = $uid RETURN u',
        { email, uid }
      );
      console.log("UID set");
      return;
    }
  }

  try {
    const result = await session.run(
      'CREATE (u:User {Name: $name, Email: $email, uid: $uid}) RETURN u',
      { name, email, uid }
    );
    showSuccess('User created successfully');
  }
  catch (error) {
    console.error(error);
    showError('Failed to create user');
  }
  finally {
    await session.close();
  }
}

export async function checkInterest(eventtitle, userId){
  const session = driver.session();
  try {
    const result = await session.run(
      `MATCH (u:User {uid: $userId})-[:SHOWS_INTEREST]->(e:Event {EventTitle: $eventtitle})
      RETURN u`,
      { eventtitle, userId }
    );
    // console.log(eventtitle);
    // console.log(result.records.length);
    if (result.records.length > 0) {
      return true;
    }
    else {
      return false;
    }
  }
  catch (error) {
    console.error(error);
    showError('Failed to check interest');
  }
  finally {
    await session.close();
  }
}

export async function addEvent(eventData) {
  const session = driver.session();
  console.log(eventData);
  try {
    await session.run(
      `
      MATCH (u:User {uid: $created_by}), (s:Sports {SportsName: $category}), (a:Area {AreaName: $area})
      CREATE (e:Event {
        id: randomUUID(),
        EventTitle: $title,
        Description: $description,
        Date: $date,
        startTime: $startTime,
        endTime: $endTime
      })<-[:CREATED_BY]-(u)
      MERGE (e)-[:IS_OF]->(s)
      MERGE (e)-[:IS_IN]->(a)
      `,
      eventData
    );
  } catch (error) {
    console.error('Error adding event:', error);
    throw new Error('Failed to add event.');
  } finally {
    await session.close();
  }
}

export async function getEventById(eventId) {
  eventId = Number(eventId);
  const session = driver.session();
  try {
    const result = await session.run(
      `
      MATCH (e:Event {id: $eventId})-[:IS_OF]->(s:Sports)
      RETURN e {.*, category: s.SportsName} AS event
      `,
      { eventId }
    );
    return result.records[0]?.get('event') || null;
  } catch (error) {
    console.error('Error fetching event by ID:', error);
    throw new Error('Failed to fetch event details.');
  } finally {
    await session.close();
  }
}


export async function editEvent(eventId, updatedData) {
  eventId = Number(eventId);
  const session = driver.session();
  try {
    await session.run(
      `
      MATCH (e:Event {id: $eventId})
      SET e += $updatedData
      `,
      { eventId, updatedData }
    );
  } catch (error) {
    console.error('Error updating event:', error);
    throw new Error('Failed to update event.');
  } finally {
    await session.close();
  }
}


export async function deleteEventUser(eventId) {
  eventId = Number(eventId);
  const session = driver.session();
  try {
    console.log('Deleting event:', eventId);
    await session.run(
      `
      MATCH (e:Event {id: $eventId})
      DETACH DELETE e
      `,
      { eventId }
    );
  } catch (error) {
    console.error('Error deleting event:', error);
    throw new Error('Failed to delete event.');
  } finally {
    await session.close();
  }
}

export async function getEventsByCriteria(city, area, sport, startDate, endDate) {
  console.log('Fetching events by criteria:', city, area, sport, startDate, endDate);
  const session = driver.session();
  var events = [];
    var res1;
    if (area === null) {
      res1 = await session.run(`
      MATCH (e:Event)-[:IS_OF]->(s:Sports),
      (e)-[:IS_IN]->(a:Area)-[:IS_IN]->(c:City),
      (e)<-[:CREATED_BY]-(u:User)
      WHERE c.CityName = $city
      AND s.SportsName = $sport
      AND e.Date >= date($startDate)
      AND e.Date <= date($endDate)
      RETURN e {.*, category: s.SportsName, area: a.AreaName, city: c.CityName, createdBy: u.Email}
      `,
      {
        city,
        sport,
        startDate,
        endDate
      })
      ;
    }
    else {
    res1 = await session.run(`
    MATCH (e:Event)-[:IS_OF]->(s:Sports),
    (e)-[:IS_IN]->(a:Area)-[:IS_IN]->(c:City),
    (e)<-[:CREATED_BY]-(u:User)
    WHERE c.CityName = $city
    AND a.AreaName = $area
    AND s.SportsName = $sport
    AND e.Date >= date($startDate)
    AND e.Date <= date($endDate)
    RETURN e {.*, category: s.SportsName, area: a.AreaName, city: c.CityName, createdBy: u.Email}
    `,
      {
        city,
        area,
        sport,
        startDate,
        endDate
      }
    );
  }
    console.log("Result of get events by criteria");
    console.log(res1)
    events = res1.records.map(record => record.get('e'));
    console.log("Returning events");
    console.log(events);
    return events;
}

export async function getMatchingUsers(city, area) {
  console.log('Fetching matching users:', city, area);
  const session = driver.session();
  var users = [];
  var res1;
  if (area === null) {
    res1 = await session.run(`
    MATCH (u:User)-[:LIVES_IN]->(a:Area)-[:IS_IN]->(c:City)
    WHERE c.CityName = $city
    RETURN u {.*, area: a.AreaName, city: c.CityName}
    `,
      {
        city
      });
  }
  else {
    res1 = await session.run(`
    MATCH (u:User)-[:LIVES_IN]->(a:Area)-[:IS_IN]->(c:City)
    WHERE c.CityName = $city
    AND a.AreaName = $area
    RETURN u {.*, area: a.AreaName, city: c.CityName}
    `,
      {
        city,
        area
      }
    );
  }
  console.log("Result of get matching users");
  console.log(res1)
  users = res1.records.map(record => record.get('u'));
  console.log("Returning users");
  console.log(users);
  return users;
}