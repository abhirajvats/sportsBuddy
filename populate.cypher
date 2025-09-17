CREATE (:User {Name: "Amit Kumar", Email: "amit.kumar@example.com"});
CREATE (:User {Name: "Sneha Roy", Email: "sneha.roy@example.com"});
CREATE (:User {Name: "Rajesh Singh", Email: "rajesh.singh@example.com"});
CREATE (:User {Name: "Pooja Iyer", Email: "pooja.iyer@example.com"});
CREATE (:User {Name: "Aditya Menon", Email: "aditya.menon@example.com"});
CREATE (:User {Name: "Shreya Gupta", Email: "shreya.gupta@example.com"});
CREATE (:User {Name: "Vikram Patel", Email: "vikram.patel@example.com"});
CREATE (:User {Name: "Nikita Joshi", Email: "nikita.joshi@example.com"});
CREATE (:User {Name: "Karan Sharma", Email: "karan.sharma@example.com"});
CREATE (:User {Name: "Alok Verma", Email: "alok.verma@example.com"});
CREATE (:User {Name: "Priya Das", Email: "priya.das@example.com"});
CREATE (:User {Name: "Harsha Nair", Email: "harsha.nair@example.com"});
CREATE (:User {Name: "Manish Chawla", Email: "manish.chawla@example.com"});
CREATE (:User {Name: "Neha Jain", Email: "neha.jain@example.com"});
CREATE (:User {Name: "Siddharth Rao", Email: "siddharth.rao@example.com"});
CREATE (:User {Name: "Divya Kapoor", Email: "divya.kapoor@example.com"});
CREATE (:User {Name: "Arjun Kulkarni", Email: "arjun.kulkarni@example.com"});
CREATE (:User {Name: "Rohit Malhotra", Email: "rohit.malhotra@example.com"});
CREATE (:User {Name: "Ankita Bhatia", Email: "ankita.bhatia@example.com"});
CREATE (:User {Name: "Ishita Aggarwal", Email: "ishita.aggarwal@example.com"});

CREATE (:City {CityName: "Mumbai"});
CREATE (:City {CityName: "Delhi"});
CREATE (:City {CityName: "Chennai"});
CREATE (:City {CityName: "Kolkata"});
CREATE (:City {CityName: "Bangalore"});
CREATE (:City {CityName: "Hyderabad"});
CREATE (:City {CityName: "Ahmedabad"});
CREATE (:City {CityName: "Pune"});
CREATE (:City {CityName: "Jaipur"});
CREATE (:City {CityName: "Lucknow"});
CREATE (:City {CityName: "Indore"});
CREATE (:City {CityName: "Chandigarh"});
CREATE (:City {CityName: "Bhopal"});
CREATE (:City {CityName: "Guwahati"});
CREATE (:City {CityName: "Patna"});
CREATE (:City {CityName: "Surat"});
CREATE (:City {CityName: "Nagpur"});
CREATE (:City {CityName: "Coimbatore"});
CREATE (:City {CityName: "Thiruvananthapuram"});
CREATE (:City {CityName: "Kochi"});

CREATE (:Area {AreaName: "Andheri"});
CREATE (:Area {AreaName: "Bandra"});
CREATE (:Area {AreaName: "Powai"});
CREATE (:Area {AreaName: "Connaught Place"});
CREATE (:Area {AreaName: "Chandni Chowk"});
CREATE (:Area {AreaName: "Velachery"});
CREATE (:Area {AreaName: "T. Nagar"});
CREATE (:Area {AreaName: "Koramangala"});
CREATE (:Area {AreaName: "Indiranagar"});
CREATE (:Area {AreaName: "Salt Lake"});
CREATE (:Area {AreaName: "Park Street"});
CREATE (:Area {AreaName: "Vile Parle"});
CREATE (:Area {AreaName: "Malad"});
CREATE (:Area {AreaName: "Jayanagar"});
CREATE (:Area {AreaName: "Whitefield"});
CREATE (:Area {AreaName: "Hitech City"});
CREATE (:Area {AreaName: "Satellite"});
CREATE (:Area {AreaName: "Kothrud"});
CREATE (:Area {AreaName: "Pink City"});
CREATE (:Area {AreaName: "Hazratganj"});

// Establish City-Area Relationships
MATCH (a:Area {AreaName: "Andheri"}), (c:City {CityName: "Mumbai"}) MERGE (a)-[:IS_IN]->(c);
MATCH (a:Area {AreaName: "Bandra"}), (c:City {CityName: "Mumbai"}) MERGE (a)-[:IS_IN]->(c);
MATCH (a:Area {AreaName: "Powai"}), (c:City {CityName: "Mumbai"}) MERGE (a)-[:IS_IN]->(c);
MATCH (a:Area {AreaName: "Vile Parle"}), (c:City {CityName: "Mumbai"}) MERGE (a)-[:IS_IN]->(c);
MATCH (a:Area {AreaName: "Malad"}), (c:City {CityName: "Mumbai"}) MERGE (a)-[:IS_IN]->(c);

MATCH (a:Area {AreaName: "Connaught Place"}), (c:City {CityName: "Delhi"}) MERGE (a)-[:IS_IN]->(c);
MATCH (a:Area {AreaName: "Chandni Chowk"}), (c:City {CityName: "Delhi"}) MERGE (a)-[:IS_IN]->(c);
MATCH (a:Area {AreaName: "Hazratganj"}), (c:City {CityName: "Lucknow"}) MERGE (a)-[:IS_IN]->(c);

MATCH (a:Area {AreaName: "Velachery"}), (c:City {CityName: "Chennai"}) MERGE (a)-[:IS_IN]->(c);
MATCH (a:Area {AreaName: "T. Nagar"}), (c:City {CityName: "Chennai"}) MERGE (a)-[:IS_IN]->(c);

MATCH (a:Area {AreaName: "Salt Lake"}), (c:City {CityName: "Kolkata"}) MERGE (a)-[:IS_IN]->(c);
MATCH (a:Area {AreaName: "Park Street"}), (c:City {CityName: "Kolkata"}) MERGE (a)-[:IS_IN]->(c);

MATCH (a:Area {AreaName: "Koramangala"}), (c:City {CityName: "Bangalore"}) MERGE (a)-[:IS_IN]->(c);
MATCH (a:Area {AreaName: "Indiranagar"}), (c:City {CityName: "Bangalore"}) MERGE (a)-[:IS_IN]->(c);
MATCH (a:Area {AreaName: "Jayanagar"}), (c:City {CityName: "Bangalore"}) MERGE (a)-[:IS_IN]->(c);
MATCH (a:Area {AreaName: "Whitefield"}), (c:City {CityName: "Bangalore"}) MERGE (a)-[:IS_IN]->(c);

MATCH (a:Area {AreaName: "Hitech City"}), (c:City {CityName: "Hyderabad"}) MERGE (a)-[:IS_IN]->(c);

MATCH (a:Area {AreaName: "Satellite"}), (c:City {CityName: "Ahmedabad"}) MERGE (a)-[:IS_IN]->(c);

MATCH (a:Area {AreaName: "Kothrud"}), (c:City {CityName: "Pune"}) MERGE (a)-[:IS_IN]->(c);

MATCH (a:Area {AreaName: "Pink City"}), (c:City {CityName: "Jaipur"}) MERGE (a)-[:IS_IN]->(c);

MATCH (a:Area {AreaName: "Jayanagar"}), (c:City {CityName: "Bangalore"}) MERGE (a)-[:IS_IN]->(c);
MATCH (a:Area {AreaName: "Whitefield"}), (c:City {CityName: "Bangalore"}) MERGE (a)-[:IS_IN]->(c);

CREATE (:Sports {SportsName: "Cricket"});
CREATE (:Sports {SportsName: "Football"});
CREATE (:Sports {SportsName: "Badminton"});
CREATE (:Sports {SportsName: "Hockey"});
CREATE (:Sports {SportsName: "Kabaddi"});
CREATE (:Sports {SportsName: "Table Tennis"});
CREATE (:Sports {SportsName: "Tennis"});
CREATE (:Sports {SportsName: "Basketball"});
CREATE (:Sports {SportsName: "Volleyball"});
CREATE (:Sports {SportsName: "Athletics"});
CREATE (:Sports {SportsName: "Chess"});
CREATE (:Sports {SportsName: "Swimming"});
CREATE (:Sports {SportsName: "Boxing"});
CREATE (:Sports {SportsName: "Weightlifting"});
CREATE (:Sports {SportsName: "Cycling"});
CREATE (:Sports {SportsName: "Judo"});
CREATE (:Sports {SportsName: "Wrestling"});
CREATE (:Sports {SportsName: "Shooting"});
CREATE (:Sports {SportsName: "Archery"});
CREATE (:Sports {SportsName: "Rowing"});

MATCH (u1:User {Name: "Amit Kumar"}), (a1:Area {AreaName: "Andheri"})
CREATE (e1:Event {EventTitle: "Mumbai Cricket Championship", Description: "Exciting cricket match in Mumbai", Date: date("2024-01-10")})
SET e1.id = ID(e1)
SET e1.startTime = time("09:00:00")
SET e1.endTime = time("17:00:00")

MERGE (u1)-[:CREATED_BY]->(e1)
MERGE (e1)-[:IS_IN]->(a1)
MERGE (s1:Sports {SportsName: "Cricket"})  // MERGE the existing Cricket node or create one
MERGE (e1)-[:IS_OF]->(s1);

MATCH (u2:User {Name: "Sneha Roy"}), (a2:Area {AreaName: "Bandra"})
CREATE (e2:Event {EventTitle: "Bandra Football Fiesta", Description: "An exciting football event in Bandra", Date: date("2024-01-12")})
SET e2.id = ID(e2)
SET e2.startTime = time("09:00:00")
SET e2.endTime = time("17:00:00")

MERGE (u2)-[:CREATED_BY]->(e2)
MERGE (e2)-[:IS_IN]->(a2)
MERGE (s2:Sports {SportsName: "Football"})  // MERGE the existing Football node or create one
MERGE (e2)-[:IS_OF]->(s2);

MATCH (u3:User {Name: "Rajesh Singh"}), (a3:Area {AreaName: "Powai"})
CREATE (e3:Event {EventTitle: "Powai Badminton Challenge", Description: "A thrilling badminton event in Powai", Date: date("2024-01-15")})
SET e3.id = ID(e3)
SET e3.startTime = time("09:00:00")
SET e3.endTime = time("17:00:00")

MERGE (u3)-[:CREATED_BY]->(e3)
MERGE (e3)-[:IS_IN]->(a3)
MERGE (s3:Sports {SportsName: "Badminton"})  // MERGE the existing Badminton node or create one
MERGE (e3)-[:IS_OF]->(s3);


MATCH (u5:User {Name: "Aditya Menon"}), (a5:Area {AreaName: "Chandni Chowk"})
CREATE (e5:Event {EventTitle: "Chandni Chowk Cricket Bonanza", Description: "A city-wide cricket event in Chandni Chowk", Date: date("2024-01-22")})
SET e5.id = ID(e5)
SET e5.startTime = time("09:00:00")
SET e5.endTime = time("17:00:00")

MERGE (u5)-[:CREATED_BY]->(e5)
MERGE (e5)-[:IS_IN]->(a5)
MERGE (s5:Sports {SportsName: "Cricket"})  // MERGE the existing Cricket node or create one
MERGE (e5)-[:IS_OF]->(s5);

MATCH (u6:User {Name: "Shreya Gupta"}), (a6:Area {AreaName: "Velachery"})
CREATE (e6:Event {EventTitle: "Chennai Football League", Description: "Competitive football league in Velachery", Date: date("2024-01-25")})
SET e6.id = ID(e6)
SET e6.startTime = time("09:00:00")
SET e6.endTime = time("17:00:00")

MERGE (u6)-[:CREATED_BY]->(e6)
MERGE (e6)-[:IS_IN]->(a6)
MERGE (s6:Sports {SportsName: "Football"})  // MERGE the existing Football node or create one
MERGE (e6)-[:IS_OF]->(s6);

MATCH (u7:User {Name: "Vikram Patel"}), (a7:Area {AreaName: "T. Nagar"})
CREATE (e7:Event {EventTitle: "Chennai Badminton Masters", Description: "National-level badminton tournament in T. Nagar", Date: date("2024-01-28")})
SET e7.id = ID(e7)
SET e7.startTime = time("09:00:00")
SET e7.endTime = time("17:00:00")

MERGE (u7)-[:CREATED_BY]->(e7)
MERGE (e7)-[:IS_IN]->(a7)
MERGE (s7:Sports {SportsName: "Badminton"})  // MERGE the existing Badminton node or create one
MERGE (e7)-[:IS_OF]->(s7);

MATCH (u8:User {Name: "Nikita Joshi"}), (a8:Area {AreaName: "Salt Lake"})
CREATE (e8:Event {EventTitle: "Kolkata Hockey League", Description: "Kolkata’s premier hockey competition in Salt Lake", Date: date("2024-02-02")})
SET e8.id = ID(e8)
SET e8.startTime = time("09:00:00")
SET e8.endTime = time("17:00:00")

MERGE (u8)-[:CREATED_BY]->(e8)
MERGE (e8)-[:IS_IN]->(a8)
MERGE (s8:Sports {SportsName: "Hockey"})  // MERGE the existing Hockey node or create one
MERGE (e8)-[:IS_OF]->(s8);

MATCH (u9:User {Name: "Karan Sharma"}), (a9:Area {AreaName: "Park Street"})
CREATE (e9:Event {EventTitle: "Park Street Kabaddi Clash", Description: "Exciting Kabaddi event in Kolkata", Date: date("2024-02-05")})
SET e9.id = ID(e9)
SET e9.startTime = time("09:00:00")
SET e9.endTime = time("17:00:00")

MERGE (u9)-[:CREATED_BY]->(e9)
MERGE (e9)-[:IS_IN]->(a9)
MERGE (s9:Sports {SportsName: "Kabaddi"})  // MERGE the existing Kabaddi node or create one
MERGE (e9)-[:IS_OF]->(s9);

MATCH (u10:User {Name: "Alok Verma"}), (a10:Area {AreaName: "Koramangala"})
CREATE (e10:Event {EventTitle: "Bangalore Tennis Open", Description: "International tennis tournament in Koramangala", Date: date("2024-02-10")})
SET e10.id = ID(e10)
SET e10.startTime = time("09:00:00")
SET e10.endTime = time("17:00:00")

MERGE (u10)-[:CREATED_BY]->(e10)
MERGE (e10)-[:IS_IN]->(a10)
MERGE (s10:Sports {SportsName: "Tennis"})  // MERGE the existing Tennis node or create one
MERGE (e10)-[:IS_OF]->(s10);

MATCH (u11:User {Name: "Priya Das"}), (a11:Area {AreaName: "Indiranagar"})
CREATE (e11:Event {EventTitle: "Indiranagar Basketball League", Description: "Basketball league in Indiranagar", Date: date("2024-02-12")})
SET e11.id = ID(e11)
SET e11.startTime = time("09:00:00")
SET e11.endTime = time("17:00:00")

MERGE (u11)-[:CREATED_BY]->(e11)
MERGE (e11)-[:IS_IN]->(a11)
MERGE (s11:Sports {SportsName: "Basketball"})  // MERGE the existing Basketball node or create one
MERGE (e11)-[:IS_OF]->(s11);

MATCH (u12:User {Name: "Harsha Nair"}), (a12:Area {AreaName: "Vile Parle"})
CREATE (e12:Event {EventTitle: "Mumbai Hockey Cup", Description: "Mumbai's biggest hockey event in Vile Parle", Date: date("2024-02-15")})
SET e12.id = ID(e12)
SET e12.startTime = time("09:00:00")
SET e12.endTime = time("17:00:00")

MERGE (u12)-[:CREATED_BY]->(e12)
MERGE (e12)-[:IS_IN]->(a12)
MERGE (s12:Sports {SportsName: "Hockey"})  // MERGE the existing Hockey node or create one
MERGE (e12)-[:IS_OF]->(s12);

MATCH (u13:User {Name: "Manish Chawla"}), (a13:Area {AreaName: "Malad"})
CREATE (e13:Event {EventTitle: "Malad Kabaddi Championship", Description: "Kabaddi tournament in Malad", Date: date("2024-02-20")})
SET e13.id = ID(e13)
SET e13.startTime = time("09:00:00")
SET e13.endTime = time("17:00:00")

MERGE (u13)-[:CREATED_BY]->(e13)
MERGE (e13)-[:IS_IN]->(a13)
MERGE (s13:Sports {SportsName: "Kabaddi"})  // MERGE the existing Kabaddi node or create one
MERGE (e13)-[:IS_OF]->(s13);

MATCH (u14:User {Name: "Neha Jain"}), (a14:Area {AreaName: "Jayanagar"})
CREATE (e14:Event {EventTitle: "Bangalore Swimming Championship", Description: "State-level swimming competition in Jayanagar", Date: date("2024-02-25")})
SET e14.id = ID(e14)
SET e14.startTime = time("09:00:00")
SET e14.endTime = time("17:00:00")

MERGE (u14)-[:CREATED_BY]->(e14)
MERGE (e14)-[:IS_IN]->(a14)
MERGE (s14:Sports {SportsName: "Swimming"})  // MERGE the existing Swimming node or create one
MERGE (e14)-[:IS_OF]->(s14);

MATCH (u15:User {Name: "Siddharth Rao"}), (a15:Area {AreaName: "Whitefield"})
CREATE (e15:Event {EventTitle: "Whitefield Chess Tournament", Description: "National chess event in Whitefield", Date: date("2024-03-01")})
SET e15.id = ID(e15)
SET e15.startTime = time("09:00:00")
SET e15.endTime = time("17:00:00")

MERGE (u15)-[:CREATED_BY]->(e15)
MERGE (e15)-[:IS_IN]->(a15)
MERGE (s15:Sports {SportsName: "Chess"})  // MERGE the existing Chess node or create one
MERGE (e15)-[:IS_OF]->(s15);

MATCH (u16:User {Name: "Divya Kapoor"}), (a16:Area {AreaName: "Hitech City"})
CREATE (e16:Event {EventTitle: "Hyderabad Weightlifting Open", Description: "State-level weightlifting event in Hitech City", Date: date("2024-03-05")})
SET e16.id = ID(e16)
SET e16.startTime = time("09:00:00")
SET e16.endTime = time("17:00:00")

MERGE (u16)-[:CREATED_BY]->(e16)
MERGE (e16)-[:IS_IN]->(a16)
MERGE (s16:Sports {SportsName: "Weightlifting"})  // MERGE the existing Weightlifting node or create one
MERGE (e16)-[:IS_OF]->(s16);

MATCH (u17:User {Name: "Arjun Kulkarni"}), (a17:Area {AreaName: "Satellite"})
CREATE (e17:Event {EventTitle: "Ahmedabad Boxing Cup", Description: "Boxing tournament in Satellite", Date: date("2024-03-08")})
SET e17.id = ID(e17)
SET e17.startTime = time("09:00:00")
SET e17.endTime = time("17:00:00")

MERGE (u17)-[:CREATED_BY]->(e17)
MERGE (e17)-[:IS_IN]->(a17)
MERGE (s17:Sports {SportsName: "Boxing"})  // MERGE the existing Boxing node or create one
MERGE (e17)-[:IS_OF]->(s17);

MATCH (u18:User {Name: "Rohit Malhotra"}), (a18:Area {AreaName: "Kothrud"})
CREATE (e18:Event {EventTitle: "Pune Volleyball Championship", Description: "Exciting volleyball match in Kothrud", Date: date("2024-03-12")})
SET e18.id = ID(e18)
SET e18.startTime = time("09:00:00")
SET e18.endTime = time("17:00:00")

MERGE (u18)-[:CREATED_BY]->(e18)
MERGE (e18)-[:IS_IN]->(a18)
MERGE (s18:Sports {SportsName: "Volleyball"})  // MERGE the existing Volleyball node or create one
MERGE (e18)-[:IS_OF]->(s18);

MATCH (u19:User {Name: "Ankita Bhatia"}), (a19:Area {AreaName: "Pink City"})
CREATE (e19:Event {EventTitle: "Jaipur Judo Championship", Description: "State-level Judo competition in Pink City", Date: date("2024-03-15")})
SET e19.id = ID(e19)
SET e19.startTime = time("09:00:00")
SET e19.endTime = time("17:00:00")

MERGE (u19)-[:CREATED_BY]->(e19)
MERGE (e19)-[:IS_IN]->(a19)
MERGE (s19:Sports {SportsName: "Judo"})  // MERGE the existing Judo node or create one
MERGE (e19)-[:IS_OF]->(s19);

MATCH (u20:User {Name: "Ishita Aggarwal"}), (a20:Area {AreaName: "Hazratganj"})
CREATE (e20:Event {EventTitle: "Lucknow Rowing Championship", Description: "Rowing competition in Hazratganj", Date: date("2024-03-18")})
SET e20.id = ID(e20)
SET e20.startTime = time("09:00:00")
SET e20.endTime = time("17:00:00")

MERGE (u20)-[:CREATED_BY]->(e20)
MERGE (e20)-[:IS_IN]->(a20)
MERGE (s20:Sports {SportsName: "Rowing"})  // MERGE the existing Rowing node or create one
MERGE (e20)-[:IS_OF]->(s20);

MATCH (u1:User {Name: "Amit Kumar"}), (a1:Area {AreaName: "Andheri"})
CREATE (e1:Event {EventTitle: "Mumbai Cricket Championship 2", Description: "Another exciting cricket match in Mumbai", Date: date("2024-04-01")})
SET e1.id = ID(e1)
SET e1.startTime = time("09:00:00")
SET e1.endTime = time("17:00:00")

MERGE (u1)-[:CREATED_BY]->(e1)
MERGE (e1)-[:IS_IN]->(a1)
MERGE (s1:Sports {SportsName: "Cricket"})  // MERGE the existing Cricket node or create one
MERGE (e1)-[:IS_OF]->(s1);

MATCH (u2:User {Name: "Sneha Roy"}), (a2:Area {AreaName: "Bandra"})
CREATE (e2:Event {EventTitle: "Bandra Football Cup", Description: "High-energy football event in Bandra", Date: date("2024-04-05")})
SET e2.id = ID(e2)
SET e2.startTime = time("09:00:00")
SET e2.endTime = time("17:00:00")

MERGE (u2)-[:CREATED_BY]->(e2)
MERGE (e2)-[:IS_IN]->(a2)
MERGE (s2:Sports {SportsName: "Football"})  // MERGE the existing Football node or create one
MERGE (e2)-[:IS_OF]->(s2);

MATCH (u3:User {Name: "Rajesh Singh"}), (a3:Area {AreaName: "Powai"})
CREATE (e3:Event {EventTitle: "Powai Badminton Challenge 2", Description: "Exciting badminton event in Powai", Date: date("2024-04-10")})
SET e3.id = ID(e3)
SET e3.startTime = time("09:00:00")
SET e3.endTime = time("17:00:00")

MERGE (u3)-[:CREATED_BY]->(e3)
MERGE (e3)-[:IS_IN]->(a3)
MERGE (s3:Sports {SportsName: "Badminton"})  // MERGE the existing Badminton node or create one
MERGE (e3)-[:IS_OF]->(s3);

MATCH (u4:User {Name: "Pooja Iyer"}), (a4:Area {AreaName: "Connaught Place"})
CREATE (e4:Event {EventTitle: "Delhi Kabaddi League", Description: "A fun Kabaddi tournament in Connaught Place", Date: date("2024-04-15")})
SET e4.id = ID(e4)
SET e4.startTime = time("09:00:00")
SET e4.endTime = time("17:00:00")

MERGE (u4)-[:CREATED_BY]->(e4)
MERGE (e4)-[:IS_IN]->(a4)
MERGE (s4:Sports {SportsName: "Kabaddi"})  // MERGE the existing Kabaddi node or create one
MERGE (e4)-[:IS_OF]->(s4);

MATCH (u5:User {Name: "Aditya Menon"}), (a5:Area {AreaName: "Chandni Chowk"})
CREATE (e5:Event {EventTitle: "Chandni Chowk Cricket 2", Description: "City-wide cricket event in Chandni Chowk", Date: date("2024-04-18")})
SET e5.id = ID(e5)
SET e5.startTime = time("09:00:00")
SET e5.endTime = time("17:00:00")

MERGE (u5)-[:CREATED_BY]->(e5)
MERGE (e5)-[:IS_IN]->(a5)
MERGE (s5:Sports {SportsName: "Cricket"})  // MERGE the existing Cricket node or create one
MERGE (e5)-[:IS_OF]->(s5);

MATCH (u6:User {Name: "Shreya Gupta"}), (a6:Area {AreaName: "Velachery"})
CREATE (e6:Event {EventTitle: "Chennai Football Festival", Description: "A thrilling football event in Velachery", Date: date("2024-04-20")})
SET e6.id = ID(e6)
SET e6.startTime = time("09:00:00")
SET e6.endTime = time("17:00:00")

MERGE (u6)-[:CREATED_BY]->(e6)
MERGE (e6)-[:IS_IN]->(a6)
MERGE (s6:Sports {SportsName: "Football"})  // MERGE the existing Football node or create one
MERGE (e6)-[:IS_OF]->(s6);

MATCH (u7:User {Name: "Vikram Patel"}), (a7:Area {AreaName: "T. Nagar"})
CREATE (e7:Event {EventTitle: "Chennai Badminton Masters 2", Description: "Top-tier badminton competition in T. Nagar", Date: date("2024-04-25")})
SET e7.id = ID(e7)
SET e7.startTime = time("09:00:00")
SET e7.endTime = time("17:00:00")

MERGE (u7)-[:CREATED_BY]->(e7)
MERGE (e7)-[:IS_IN]->(a7)
MERGE (s7:Sports {SportsName: "Badminton"})  // MERGE the existing Badminton node or create one
MERGE (e7)-[:IS_OF]->(s7);

MATCH (u8:User {Name: "Nikita Joshi"}), (a8:Area {AreaName: "Salt Lake"})
CREATE (e8:Event {EventTitle: "Kolkata Hockey Clash", Description: "Premier hockey competition in Salt Lake", Date: date("2024-04-30")})
SET e8.id = ID(e8)
SET e8.startTime = time("09:00:00")
SET e8.endTime = time("17:00:00")

MERGE (u8)-[:CREATED_BY]->(e8)
MERGE (e8)-[:IS_IN]->(a8)
MERGE (s8:Sports {SportsName: "Hockey"})  // MERGE the existing Hockey node or create one
MERGE (e8)-[:IS_OF]->(s8);

MATCH (u9:User {Name: "Karan Sharma"}), (a9:Area {AreaName: "Park Street"})
CREATE (e9:Event {EventTitle: "Park Street Kabaddi League", Description: "Kolkata’s premier Kabaddi event", Date: date("2024-05-05")})
SET e9.id = ID(e9)
SET e9.startTime = time("09:00:00")
SET e9.endTime = time("17:00:00")

MERGE (u9)-[:CREATED_BY]->(e9)
MERGE (e9)-[:IS_IN]->(a9)
MERGE (s9:Sports {SportsName: "Kabaddi"})  // MERGE the existing Kabaddi node or create one
MERGE (e9)-[:IS_OF]->(s9);

MATCH (u10:User {Name: "Alok Verma"}), (a10:Area {AreaName: "Koramangala"})
CREATE (e10:Event {EventTitle: "Bangalore Tennis Championship", Description: "International tennis tournament in Koramangala", Date: date("2024-05-10")})
SET e10.id = ID(e10)
SET e10.startTime = time("09:00:00")
SET e10.endTime = time("17:00:00")

MERGE (u10)-[:CREATED_BY]->(e10)
MERGE (e10)-[:IS_IN]->(a10)
MERGE (s10:Sports {SportsName: "Tennis"})  // MERGE the existing Tennis node or create one
MERGE (e10)-[:IS_OF]->(s10);

MATCH (u11:User {Name: "Priya Das"}), (a11:Area {AreaName: "Indiranagar"})
CREATE (e11:Event {EventTitle: "Indiranagar Basketball Invitational", Description: "Basketball event in Indiranagar", Date: date("2024-05-12")})
SET e11.id = ID(e11)
SET e11.startTime = time("09:00:00")
SET e11.endTime = time("17:00:00")

MERGE (u11)-[:CREATED_BY]->(e11)
MERGE (e11)-[:IS_IN]->(a11)
MERGE (s11:Sports {SportsName: "Basketball"})  // MERGE the existing Basketball node or create one
MERGE (e11)-[:IS_OF]->(s11);

MATCH (u12:User {Name: "Harsha Nair"}), (a12:Area {AreaName: "Vile Parle"})
CREATE (e12:Event {EventTitle: "Mumbai Hockey Masters", Description: "Exciting hockey event in Vile Parle", Date: date("2024-05-15")})
SET e12.id = ID(e12)
SET e12.startTime = time("09:00:00")
SET e12.endTime = time("17:00:00")

MERGE (u12)-[:CREATED_BY]->(e12)
MERGE (e12)-[:IS_IN]->(a12)
MERGE (s12:Sports {SportsName: "Hockey"})  // MERGE the existing Hockey node or create one
MERGE (e12)-[:IS_OF]->(s12);

MATCH (u13:User {Name: "Manish Chawla"}), (a13:Area {AreaName: "Malad"})
CREATE (e13:Event {EventTitle: "Malad Kabaddi Tournament", Description: "Citywide Kabaddi event in Malad", Date: date("2024-05-18")})
SET e13.id = ID(e13)
SET e13.startTime = time("09:00:00")
SET e13.endTime = time("17:00:00")

MERGE (u13)-[:CREATED_BY]->(e13)
MERGE (e13)-[:IS_IN]->(a13)
MERGE (s13:Sports {SportsName: "Kabaddi"})  // MERGE the existing Kabaddi node or create one
MERGE (e13)-[:IS_OF]->(s13);

MATCH (u14:User {Name: "Neha Jain"}), (a14:Area {AreaName: "Jayanagar"})
CREATE (e14:Event {EventTitle: "Bangalore Swimming Championship 2", Description: "A prestigious swimming competition in Jayanagar", Date: date("2024-05-20")})
SET e14.id = ID(e14)
SET e14.startTime = time("09:00:00")
SET e14.endTime = time("17:00:00")

MERGE (u14)-[:CREATED_BY]->(e14)
MERGE (e14)-[:IS_IN]->(a14)
MERGE (s14:Sports {SportsName: "Swimming"})  // MERGE the existing Swimming node or create one
MERGE (e14)-[:IS_OF]->(s14);

MATCH (u15:User {Name: "Siddharth Rao"}), (a15:Area {AreaName: "Whitefield"})
CREATE (e15:Event {EventTitle: "Whitefield Chess Championship", Description: "Exciting chess event in Whitefield", Date: date("2024-05-25")})
SET e15.id = ID(e15)
SET e15.startTime = time("09:00:00")
SET e15.endTime = time("17:00:00")

MERGE (u15)-[:CREATED_BY]->(e15)
MERGE (e15)-[:IS_IN]->(a15)
MERGE (s15:Sports {SportsName: "Chess"})  // MERGE the existing Chess node or create one
MERGE (e15)-[:IS_OF]->(s15);

MATCH (u16:User {Name: "Divya Kapoor"}), (a16:Area {AreaName: "Hitech City"})
CREATE (e16:Event {EventTitle: "Hyderabad Weightlifting Championship", Description: "Weightlifting competition in Hitech City", Date: date("2024-05-28")})
SET e16.id = ID(e16)
SET e16.startTime = time("09:00:00")
SET e16.endTime = time("17:00:00")

MERGE (u16)-[:CREATED_BY]->(e16)
MERGE (e16)-[:IS_IN]->(a16)
MERGE (s16:Sports {SportsName: "Weightlifting"})  // MERGE the existing Weightlifting node or create one
MERGE (e16)-[:IS_OF]->(s16);

MATCH (u17:User {Name: "Arjun Kulkarni"}), (a17:Area {AreaName: "Satellite"})
CREATE (e17:Event {EventTitle: "Ahmedabad Boxing Championship", Description: "Boxing event in Satellite", Date: date("2024-06-01")})
SET e17.id = ID(e17)
SET e17.startTime = time("09:00:00")
SET e17.endTime = time("17:00:00")

MERGE (u17)-[:CREATED_BY]->(e17)
MERGE (e17)-[:IS_IN]->(a17)
MERGE (s17:Sports {SportsName: "Boxing"})  // MERGE the existing Boxing node or create one
MERGE (e17)-[:IS_OF]->(s17);




// Linking Users to Sports with the "PLAYS" relationship

MATCH (u1:User {Name: "Aarav Sharma"}), (s1:Sports {SportsName: "Cricket"})
MERGE (u1)-[:PLAYS]->(s1);

MATCH (u2:User {Name: "Ananya Patel"}), (s2:Sports {SportsName: "Football"})
MERGE (u2)-[:PLAYS]->(s2);

MATCH (u3:User {Name: "Ishaan Gupta"}), (s3:Sports {SportsName: "Badminton"})
MERGE (u3)-[:PLAYS]->(s3);

MATCH (u4:User {Name: "Meera Nair"}), (s4:Sports {SportsName: "Hockey"})
MERGE (u4)-[:PLAYS]->(s4);

MATCH (u5:User {Name: "Kavya Singh"}), (s5:Sports {SportsName: "Kabaddi"})
MERGE (u5)-[:PLAYS]->(s5);

MATCH (u6:User {Name: "Arjun Mehta"}), (s6:Sports {SportsName: "Cricket"})
MERGE (u6)-[:PLAYS]->(s6);

MATCH (u7:User {Name: "Diya Iyer"}), (s7:Sports {SportsName: "Football"})
MERGE (u7)-[:PLAYS]->(s7);

MATCH (u8:User {Name: "Rohan Verma"}), (s8:Sports {SportsName: "Badminton"})
MERGE (u8)-[:PLAYS]->(s8);

MATCH (u9:User {Name: "Priya Desai"}), (s9:Sports {SportsName: "Hockey"})
MERGE (u9)-[:PLAYS]->(s9);

MATCH (u10:User {Name: "Nisha Agarwal"}), (s10:Sports {SportsName: "Kabaddi"})
MERGE (u10)-[:PLAYS]->(s10);

MATCH (u11:User {Name: "Amit Kumar"}), (s11:Sports {SportsName: "Cricket"})
MERGE (u11)-[:PLAYS]->(s11);

MATCH (u12:User {Name: "Sneha Roy"}), (s12:Sports {SportsName: "Football"})
MERGE (u12)-[:PLAYS]->(s12);

MATCH (u13:User {Name: "Rajesh Singh"}), (s13:Sports {SportsName: "Badminton"})
MERGE (u13)-[:PLAYS]->(s13);

MATCH (u14:User {Name: "Pooja Iyer"}), (s14:Sports {SportsName: "Hockey"})
MERGE (u14)-[:PLAYS]->(s14);

MATCH (u15:User {Name: "Aditya Menon"}), (s15:Sports {SportsName: "Kabaddi"})
MERGE (u15)-[:PLAYS]->(s15);

MATCH (u16:User {Name: "Shreya Gupta"}), (s16:Sports {SportsName: "Cricket"})
MERGE (u16)-[:PLAYS]->(s16);

MATCH (u17:User {Name: "Vikram Patel"}), (s17:Sports {SportsName: "Football"})
MERGE (u17)-[:PLAYS]->(s17);

MATCH (u18:User {Name: "Nikita Joshi"}), (s18:Sports {SportsName: "Badminton"})
MERGE (u18)-[:PLAYS]->(s18);

MATCH (u19:User {Name: "Karan Sharma"}), (s19:Sports {SportsName: "Hockey"})
MERGE (u19)-[:PLAYS]->(s19);

MATCH (u20:User {Name: "Alok Verma"}), (s20:Sports {SportsName: "Kabaddi"})
MERGE (u20)-[:PLAYS]->(s20);

// Add 40 more randomly distributed "PLAYS" relationships between users and sports
MATCH (u21:User {Name: "Priya Das"}), (s21:Sports {SportsName: "Cricket"})
MERGE (u21)-[:PLAYS]->(s21);

MATCH (u22:User {Name: "Harsha Nair"}), (s22:Sports {SportsName: "Football"})
MERGE (u22)-[:PLAYS]->(s22);

MATCH (u23:User {Name: "Manish Chawla"}), (s23:Sports {SportsName: "Badminton"})
MERGE (u23)-[:PLAYS]->(s23);

MATCH (u24:User {Name: "Neha Jain"}), (s24:Sports {SportsName: "Hockey"})
MERGE (u24)-[:PLAYS]->(s24);

MATCH (u25:User {Name: "Siddharth Rao"}), (s25:Sports {SportsName: "Kabaddi"})
MERGE (u25)-[:PLAYS]->(s25);

MATCH (u26:User {Name: "Divya Kapoor"}), (s26:Sports {SportsName: "Cricket"})
MERGE (u26)-[:PLAYS]->(s26);

MATCH (u27:User {Name: "Arjun Kulkarni"}), (s27:Sports {SportsName: "Football"})
MERGE (u27)-[:PLAYS]->(s27);

MATCH (u28:User {Name: "Rohit Malhotra"}), (s28:Sports {SportsName: "Badminton"})
MERGE (u28)-[:PLAYS]->(s28);

MATCH (u29:User {Name: "Ankita Bhatia"}), (s29:Sports {SportsName: "Hockey"})
MERGE (u29)-[:PLAYS]->(s29);

MATCH (u30:User {Name: "Ishita Aggarwal"}), (s30:Sports {SportsName: "Kabaddi"})
MERGE (u30)-[:PLAYS]->(s30);

MATCH (u31:User {Name: "Amit Kumar"}), (s31:Sports {SportsName: "Football"})
MERGE (u31)-[:PLAYS]->(s31);

MATCH (u32:User {Name: "Sneha Roy"}), (s32:Sports {SportsName: "Cricket"})
MERGE (u32)-[:PLAYS]->(s32);

MATCH (u33:User {Name: "Rajesh Singh"}), (s33:Sports {SportsName: "Hockey"})
MERGE (u33)-[:PLAYS]->(s33);

MATCH (u34:User {Name: "Pooja Iyer"}), (s34:Sports {SportsName: "Kabaddi"})
MERGE (u34)-[:PLAYS]->(s34);

MATCH (u35:User {Name: "Aditya Menon"}), (s35:Sports {SportsName: "Cricket"})
MERGE (u35)-[:PLAYS]->(s35);

MATCH (u36:User {Name: "Shreya Gupta"}), (s36:Sports {SportsName: "Football"})
MERGE (u36)-[:PLAYS]->(s36);

MATCH (u37:User {Name: "Vikram Patel"}), (s37:Sports {SportsName: "Badminton"})
MERGE (u37)-[:PLAYS]->(s37);

MATCH (u38:User {Name: "Nikita Joshi"}), (s38:Sports {SportsName: "Hockey"})
MERGE (u38)-[:PLAYS]->(s38);

MATCH (u39:User {Name: "Karan Sharma"}), (s39:Sports {SportsName: "Kabaddi"})
MERGE (u39)-[:PLAYS]->(s39);

MATCH (u40:User {Name: "Alok Verma"}), (s40:Sports {SportsName: "Cricket"})
MERGE (u40)-[:PLAYS]->(s40);

MATCH (u41:User {Name: "Priya Das"}), (s41:Sports {SportsName: "Football"})
MERGE (u41)-[:PLAYS]->(s41);

MATCH (u42:User {Name: "Harsha Nair"}), (s42:Sports {SportsName: "Badminton"})
MERGE (u42)-[:PLAYS]->(s42);

MATCH (u43:User {Name: "Manish Chawla"}), (s43:Sports {SportsName: "Hockey"})
MERGE (u43)-[:PLAYS]->(s43);

MATCH (u44:User {Name: "Neha Jain"}), (s44:Sports {SportsName: "Kabaddi"})
MERGE (u44)-[:PLAYS]->(s44);

MATCH (u45:User {Name: "Siddharth Rao"}), (s45:Sports {SportsName: "Cricket"})
MERGE (u45)-[:PLAYS]->(s45);

MATCH (u46:User {Name: "Divya Kapoor"}), (s46:Sports {SportsName: "Football"})
MERGE (u46)-[:PLAYS]->(s46);

MATCH (u47:User {Name: "Arjun Kulkarni"}), (s47:Sports {SportsName: "Badminton"})
MERGE (u47)-[:PLAYS]->(s47);

MATCH (u48:User {Name: "Rohit Malhotra"}), (s48:Sports {SportsName: "Hockey"})
MERGE (u48)-[:PLAYS]->(s48);

MATCH (u49:User {Name: "Ankita Bhatia"}), (s49:Sports {SportsName: "Kabaddi"})
MERGE (u49)-[:PLAYS]->(s49);

MATCH (u50:User {Name: "Ishita Aggarwal"}), (s50:Sports {SportsName: "Cricket"})
MERGE (u50)-[:PLAYS]->(s50);

MATCH (u51:User {Name: "Amit Kumar"}), (s51:Sports {SportsName: "Badminton"})
MERGE (u51)-[:PLAYS]->(s51);

MATCH (u52:User {Name: "Sneha Roy"}), (s52:Sports {SportsName: "Kabaddi"})
MERGE (u52)-[:PLAYS]->(s52);

MATCH (u53:User {Name: "Rajesh Singh"}), (s53:Sports {SportsName: "Football"})
MERGE (u53)-[:PLAYS]->(s53);

MATCH (u54:User {Name: "Pooja Iyer"}), (s54:Sports {SportsName: "Cricket"})
MERGE (u54)-[:PLAYS]->(s54);

MATCH (u55:User {Name: "Aditya Menon"}), (s55:Sports {SportsName: "Badminton"})
MERGE (u55)-[:PLAYS]->(s55);

MATCH (u56:User {Name: "Shreya Gupta"}), (s56:Sports {SportsName: "Kabaddi"})
MERGE (u56)-[:PLAYS]->(s56);

MATCH (u57:User {Name: "Vikram Patel"}), (s57:Sports {SportsName: "Cricket"})
MERGE (u57)-[:PLAYS]->(s57);

MATCH (u58:User {Name: "Nikita Joshi"}), (s58:Sports {SportsName: "Football"})
MERGE (u58)-[:PLAYS]->(s58);

MATCH (u59:User {Name: "Karan Sharma"}), (s59:Sports {SportsName: "Hockey"})
MERGE (u59)-[:PLAYS]->(s59);

MATCH (u60:User {Name: "Alok Verma"}), (s60:Sports {SportsName: "Badminton"})
MERGE (u60)-[:PLAYS]->(s60);

// For the first 10 events
MATCH (u1:User {Name: "Amit Kumar"}), (e1:Event {EventTitle: "Mumbai Cricket Championship"})
WHERE NOT (u1)-[:CREATED_BY]->(e1)  // Ensure creator is not showing interest in their own event
MERGE (u1)-[:SHOWS_INTEREST]->(e1);

MATCH (u2:User {Name: "Sneha Roy"}), (e2:Event {EventTitle: "Bandra Football Fiesta"})
WHERE NOT (u2)-[:CREATED_BY]->(e2)
MERGE (u2)-[:SHOWS_INTEREST]->(e2);

MATCH (u3:User {Name: "Rajesh Singh"}), (e3:Event {EventTitle: "Powai Badminton Challenge"})
WHERE NOT (u3)-[:CREATED_BY]->(e3)
MERGE (u3)-[:SHOWS_INTEREST]->(e3);

MATCH (u4:User {Name: "Pooja Iyer"}), (e4:Event {EventTitle: "Delhi Kabaddi Showdown"})
WHERE NOT (u4)-[:CREATED_BY]->(e4)
MERGE (u4)-[:SHOWS_INTEREST]->(e4);

MATCH (u5:User {Name: "Aditya Menon"}), (e5:Event {EventTitle: "Chandni Chowk Cricket Bonanza"})
WHERE NOT (u5)-[:CREATED_BY]->(e5)
MERGE (u5)-[:SHOWS_INTEREST]->(e5);

MATCH (u6:User {Name: "Shreya Gupta"}), (e6:Event {EventTitle: "Chennai Football League"})
WHERE NOT (u6)-[:CREATED_BY]->(e6)
MERGE (u6)-[:SHOWS_INTEREST]->(e6);

MATCH (u7:User {Name: "Vikram Patel"}), (e7:Event {EventTitle: "Chennai Badminton Masters"})
WHERE NOT (u7)-[:CREATED_BY]->(e7)
MERGE (u7)-[:SHOWS_INTEREST]->(e7);

MATCH (u8:User {Name: "Nikita Joshi"}), (e8:Event {EventTitle: "Kolkata Hockey League"})
WHERE NOT (u8)-[:CREATED_BY]->(e8)
MERGE (u8)-[:SHOWS_INTEREST]->(e8);

MATCH (u9:User {Name: "Karan Sharma"}), (e9:Event {EventTitle: "Park Street Kabaddi Clash"})
WHERE NOT (u9)-[:CREATED_BY]->(e9)
MERGE (u9)-[:SHOWS_INTEREST]->(e9);

MATCH (u10:User {Name: "Alok Verma"}), (e10:Event {EventTitle: "Bangalore Tennis Open"})
WHERE NOT (u10)-[:CREATED_BY]->(e10)
MERGE (u10)-[:SHOWS_INTEREST]->(e10);

// For the next 40 events
MATCH (u11:User {Name: "Priya Das"}), (e11:Event {EventTitle: "Indiranagar Basketball League"})
WHERE NOT (u11)-[:CREATED_BY]->(e11)
MERGE (u11)-[:SHOWS_INTEREST]->(e11);

MATCH (u12:User {Name: "Harsha Nair"}), (e12:Event {EventTitle: "Mumbai Hockey Cup"})
WHERE NOT (u12)-[:CREATED_BY]->(e12)
MERGE (u12)-[:SHOWS_INTEREST]->(e12);

MATCH (u13:User {Name: "Manish Chawla"}), (e13:Event {EventTitle: "Malad Kabaddi Championship"})
WHERE NOT (u13)-[:CREATED_BY]->(e13)
MERGE (u13)-[:SHOWS_INTEREST]->(e13);

MATCH (u14:User {Name: "Neha Jain"}), (e14:Event {EventTitle: "Bangalore Swimming Championship"})
WHERE NOT (u14)-[:CREATED_BY]->(e14)
MERGE (u14)-[:SHOWS_INTEREST]->(e14);

MATCH (u15:User {Name: "Siddharth Rao"}), (e15:Event {EventTitle: "Whitefield Chess Tournament"})
WHERE NOT (u15)-[:CREATED_BY]->(e15)
MERGE (u15)-[:SHOWS_INTEREST]->(e15);

MATCH (u16:User {Name: "Divya Kapoor"}), (e16:Event {EventTitle: "Hyderabad Weightlifting Open"})
WHERE NOT (u16)-[:CREATED_BY]->(e16)
MERGE (u16)-[:SHOWS_INTEREST]->(e16);

MATCH (u17:User {Name: "Arjun Kulkarni"}), (e17:Event {EventTitle: "Ahmedabad Boxing Cup"})
WHERE NOT (u17)-[:CREATED_BY]->(e17)
MERGE (u17)-[:SHOWS_INTEREST]->(e17);

MATCH (u18:User {Name: "Rohit Malhotra"}), (e18:Event {EventTitle: "Pune Volleyball Championship"})
WHERE NOT (u18)-[:CREATED_BY]->(e18)
MERGE (u18)-[:SHOWS_INTEREST]->(e18);

MATCH (u19:User {Name: "Ankita Bhatia"}), (e19:Event {EventTitle: "Jaipur Judo Championship"})
WHERE NOT (u19)-[:CREATED_BY]->(e19)
MERGE (u19)-[:SHOWS_INTEREST]->(e19);

MATCH (u20:User {Name: "Ishita Aggarwal"}), (e20:Event {EventTitle: "Lucknow Rowing Championship"})
WHERE NOT (u20)-[:CREATED_BY]->(e20)
MERGE (u20)-[:SHOWS_INTEREST]->(e20);

MATCH (u21:User {Name: "Amit Kumar"}), (e21:Event {EventTitle: "Mumbai Cricket Championship"})
WHERE NOT (u21)-[:CREATED_BY]->(e21)
MERGE (u21)-[:SHOWS_INTEREST]->(e21);

MATCH (u22:User {Name: "Sneha Roy"}), (e22:Event {EventTitle: "Bandra Football Cup"})
WHERE NOT (u22)-[:CREATED_BY]->(e22)
MERGE (u22)-[:SHOWS_INTEREST]->(e22);

MATCH (u23:User {Name: "Rajesh Singh"}), (e23:Event {EventTitle: "Powai Badminton Challenge"})
WHERE NOT (u23)-[:CREATED_BY]->(e23)
MERGE (u23)-[:SHOWS_INTEREST]->(e23);

MATCH (u24:User {Name: "Pooja Iyer"}), (e24:Event {EventTitle: "Delhi Kabaddi League"})
WHERE NOT (u24)-[:CREATED_BY]->(e24)
MERGE (u24)-[:SHOWS_INTEREST]->(e24);

MATCH (u25:User {Name: "Aditya Menon"}), (e25:Event {EventTitle: "Chandni Chowk Cricket 2"})
WHERE NOT (u25)-[:CREATED_BY]->(e25)
MERGE (u25)-[:SHOWS_INTEREST]->(e25);

MATCH (u26:User {Name: "Shreya Gupta"}), (e26:Event {EventTitle: "Chennai Football Festival"})
WHERE NOT (u26)-[:CREATED_BY]->(e26)
MERGE (u26)-[:SHOWS_INTEREST]->(e26);

MATCH (u27:User {Name: "Vikram Patel"}), (e27:Event {EventTitle: "Chennai Badminton Masters 2"})
WHERE NOT (u27)-[:CREATED_BY]->(e27)
MERGE (u27)-[:SHOWS_INTEREST]->(e27);

MATCH (u28:User {Name: "Nikita Joshi"}), (e28:Event {EventTitle: "Kolkata Hockey Clash"})
WHERE NOT (u28)-[:CREATED_BY]->(e28)
MERGE (u28)-[:SHOWS_INTEREST]->(e28);

MATCH (u29:User {Name: "Karan Sharma"}), (e29:Event {EventTitle: "Park Street Kabaddi League"})
WHERE NOT (u29)-[:CREATED_BY]->(e29)
MERGE (u29)-[:SHOWS_INTEREST]->(e29);

MATCH (u30:User {Name: "Alok Verma"}), (e30:Event {EventTitle: "Bangalore Tennis Championship"})
WHERE NOT (u30)-[:CREATED_BY]->(e30)
MERGE (u30)-[:SHOWS_INTEREST]->(e30);

MATCH (u31:User {Name: "Priya Das"}), (e31:Event {EventTitle: "Indiranagar Basketball Invitational"})
WHERE NOT (u31)-[:CREATED_BY]->(e31)
MERGE (u31)-[:SHOWS_INTEREST]->(e31);

MATCH (u32:User {Name: "Harsha Nair"}), (e32:Event {EventTitle: "Mumbai Hockey Masters"})
WHERE NOT (u32)-[:CREATED_BY]->(e32)
MERGE (u32)-[:SHOWS_INTEREST]->(e32);

MATCH (u33:User {Name: "Manish Chawla"}), (e33:Event {EventTitle: "Malad Kabaddi Tournament"})
WHERE NOT (u33)-[:CREATED_BY]->(e33)
MERGE (u33)-[:SHOWS_INTEREST]->(e33);

MATCH (u34:User {Name: "Neha Jain"}), (e34:Event {EventTitle: "Bangalore Swimming Championship 2"})
WHERE NOT (u34)-[:CREATED_BY]->(e34)
MERGE (u34)-[:SHOWS_INTEREST]->(e34);

MATCH (u35:User {Name: "Siddharth Rao"}), (e35:Event {EventTitle: "Whitefield Chess Championship"})
WHERE NOT (u35)-[:CREATED_BY]->(e35)
MERGE (u35)-[:SHOWS_INTEREST]->(e35);

MATCH (u36:User {Name: "Divya Kapoor"}), (e36:Event {EventTitle: "Hyderabad Weightlifting Championship"})
WHERE NOT (u36)-[:CREATED_BY]->(e36)
MERGE (u36)-[:SHOWS_INTEREST]->(e36);

MATCH (u37:User {Name: "Arjun Kulkarni"}), (e37:Event {EventTitle: "Ahmedabad Boxing Championship"})
WHERE NOT (u37)-[:CREATED_BY]->(e37)
MERGE (u37)-[:SHOWS_INTEREST]->(e37);

// Linking users to areas where they live
MATCH (u1:User {Name: "Amit Kumar"}), (a1:Area {AreaName: "Andheri"})
MERGE (u1)-[:LIVES_IN]->(a1);

MATCH (u2:User {Name: "Sneha Roy"}), (a2:Area {AreaName: "Bandra"})
MERGE (u2)-[:LIVES_IN]->(a2);

MATCH (u3:User {Name: "Rajesh Singh"}), (a3:Area {AreaName: "Powai"})
MERGE (u3)-[:LIVES_IN]->(a3);

MATCH (u4:User {Name: "Pooja Iyer"}), (a4:Area {AreaName: "Connaught Place"})
MERGE (u4)-[:LIVES_IN]->(a4);

MATCH (u5:User {Name: "Aditya Menon"}), (a5:Area {AreaName: "Chandni Chowk"})
MERGE (u5)-[:LIVES_IN]->(a5);

MATCH (u6:User {Name: "Shreya Gupta"}), (a6:Area {AreaName: "Velachery"})
MERGE (u6)-[:LIVES_IN]->(a6);

MATCH (u7:User {Name: "Vikram Patel"}), (a7:Area {AreaName: "T. Nagar"})
MERGE (u7)-[:LIVES_IN]->(a7);

MATCH (u8:User {Name: "Nikita Joshi"}), (a8:Area {AreaName: "Salt Lake"})
MERGE (u8)-[:LIVES_IN]->(a8);

MATCH (u9:User {Name: "Karan Sharma"}), (a9:Area {AreaName: "Park Street"})
MERGE (u9)-[:LIVES_IN]->(a9);

MATCH (u10:User {Name: "Alok Verma"}), (a10:Area {AreaName: "Koramangala"})
MERGE (u10)-[:LIVES_IN]->(a10);

MATCH (u11:User {Name: "Priya Das"}), (a11:Area {AreaName: "Indiranagar"})
MERGE (u11)-[:LIVES_IN]->(a11);

MATCH (u12:User {Name: "Harsha Nair"}), (a12:Area {AreaName: "Vile Parle"})
MERGE (u12)-[:LIVES_IN]->(a12);

MATCH (u13:User {Name: "Manish Chawla"}), (a13:Area {AreaName: "Malad"})
MERGE (u13)-[:LIVES_IN]->(a13);

MATCH (u14:User {Name: "Neha Jain"}), (a14:Area {AreaName: "Jayanagar"})
MERGE (u14)-[:LIVES_IN]->(a14);

MATCH (u15:User {Name: "Siddharth Rao"}), (a15:Area {AreaName: "Whitefield"})
MERGE (u15)-[:LIVES_IN]->(a15);

MATCH (u16:User {Name: "Divya Kapoor"}), (a16:Area {AreaName: "Hitech City"})
MERGE (u16)-[:LIVES_IN]->(a16);

MATCH (u17:User {Name: "Arjun Kulkarni"}), (a17:Area {AreaName: "Satellite"})
MERGE (u17)-[:LIVES_IN]->(a17);

MATCH (u18:User {Name: "Rohit Malhotra"}), (a18:Area {AreaName: "Kothrud"})
MERGE (u18)-[:LIVES_IN]->(a18);

MATCH (u19:User {Name: "Ankita Bhatia"}), (a19:Area {AreaName: "Pink City"})
MERGE (u19)-[:LIVES_IN]->(a19);

MATCH (u20:User {Name: "Ishita Aggarwal"}), (a20:Area {AreaName: "Hazratganj"})
MERGE (u20)-[:LIVES_IN]->(a20);
