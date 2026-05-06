const fs = require("fs");
const path = require("path");
const db = require("./database.cjs");

// Change this path if your places file has a different name/location
const DATA_FILE = path.join(__dirname, "../src/data/places.ts");

function p(
  title,
  category,
  location,
  description,
  tags,
  facilities = [],
  image = ""
) {
  return {
    title,
    category,
    location,
    description,
    tags,
    facilities,
    image,
    status: "approved",
  };
}

const fileContent = fs.readFileSync(DATA_FILE, "utf8");

const match = fileContent.match(
  /export const INITIAL_PLACES[^=]*=\s*\[([\s\S]*)\];/
);

if (!match) {
  console.error("Could not find INITIAL_PLACES array in your data file.");
  process.exit(1);
}

const placesArrayText = `[${match[1]}]`;

let places;

try {
  places = Function("p", `return ${placesArrayText};`)(p);
} catch (error) {
  console.error("Could not convert places data:", error);
  process.exit(1);
}

db.serialize(() => {
  db.run("DELETE FROM places");
  db.run("DELETE FROM sqlite_sequence WHERE name = 'places'");

  const stmt = db.prepare(`
    INSERT INTO places
    (title, description, category, location, image, tags, facilities, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);

  places.forEach((place) => {
    stmt.run(
      place.title,
      place.description,
      place.category,
      place.location,
      place.image,
      JSON.stringify(place.tags || []),
      JSON.stringify(place.facilities || []),
      place.status || "approved"
    );
  });

  stmt.finalize(() => {
    console.log(`${places.length} places imported successfully`);

    db.get("SELECT COUNT(*) AS total FROM places", [], (err, row) => {
      if (err) {
        console.error(err.message);
      } else {
        console.log(`Database now contains ${row.total} places`);
      }

      db.close();
    });
  });
});