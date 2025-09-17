// Clear existing data
MATCH (n) DETACH DELETE n;

// Constraints for uniqueness
CREATE CONSTRAINT user_email_unique IF NOT EXISTS FOR (u:User) REQUIRE u.Email IS UNIQUE;
CREATE CONSTRAINT sports_name_unique IF NOT EXISTS FOR (s:Sports) REQUIRE s.SportsName IS UNIQUE;
CREATE CONSTRAINT event_title_unique IF NOT EXISTS FOR (e:Event) REQUIRE e.EventTitle IS UNIQUE;
CREATE CONSTRAINT city_name_unique IF NOT EXISTS FOR (c:City) REQUIRE c.CityName IS UNIQUE;
CREATE CONSTRAINT area_name_unique IF NOT EXISTS FOR (a:Area) REQUIRE a.AreaName IS UNIQUE;


// Constraints for uniqueness and data integrity
CREATE CONSTRAINT FOR (u:User) REQUIRE u.Email IS UNIQUE;
CREATE CONSTRAINT FOR (s:Sports) REQUIRE s.SportsName IS UNIQUE;
CREATE CONSTRAINT FOR (e:Event) REQUIRE e.EventTitle IS UNIQUE;
CREATE CONSTRAINT FOR (c:City) REQUIRE c.CityName IS UNIQUE;
CREATE CONSTRAINT FOR (a:Area) REQUIRE a.AreaName IS UNIQUE;


// Verify node counts
MATCH (n) RETURN labels(n), count(n);

// Verify relationships
MATCH ()-[r]->() RETURN type(r), count(r);
