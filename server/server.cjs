const express = require("express");
const cors = require("cors");
const db = require("./database.cjs");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Get approved places
app.get("/api/places", (req, res) => {
  db.all("SELECT * FROM places WHERE status = 'approved'", [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    const places = rows.map((place) => ({
      ...place,
      tags: place.tags ? JSON.parse(place.tags) : [],
      facilities: place.facilities ? JSON.parse(place.facilities) : [],
    }));

    res.json(places);
  });
});

// Get pending places
app.get("/api/admin/pending-places", (req, res) => {
  db.all("SELECT * FROM places WHERE status = 'pending'", [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    const places = rows.map((place) => ({
      ...place,
      tags: place.tags ? JSON.parse(place.tags) : [],
      facilities: place.facilities ? JSON.parse(place.facilities) : [],
    }));

    res.json(places);
  });
});

// Add place as pending
app.post("/api/places", (req, res) => {
  const { title, description, category, location, image, tags, facilities } =
    req.body;

  db.run(
    `
    INSERT INTO places 
    (title, description, category, location, image, tags, facilities, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, 'pending')
    `,
    [
      title,
      description,
      category,
      location,
      image,
      JSON.stringify(tags || []),
      JSON.stringify(facilities || []),
    ],
    function (err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      res.json({
        message: "Place submitted for review",
        id: this.lastID,
      });
    }
  );
});

// Approve place
app.put("/api/admin/places/:id/approve", (req, res) => {
  const { id } = req.params;

  db.run("UPDATE places SET status = 'approved' WHERE id = ?", [id], function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.json({ message: "Place approved successfully" });
  });
});

// Delete place
app.delete("/api/admin/places/:id", (req, res) => {
  const { id } = req.params;

  db.run("DELETE FROM places WHERE id = ?", [id], function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.json({ message: "Place deleted successfully" });
  });
});

// Create or update user
app.post("/api/users", (req, res) => {
  const { id, username, email } = req.body;

  if (!id || !username || !email) {
    return res.status(400).json({ error: "Missing user information" });
  }

  db.run(
    `
    INSERT INTO users (id, username, email)
    VALUES (?, ?, ?)
    ON CONFLICT(id) DO UPDATE SET
      username = excluded.username,
      email = excluded.email
    `,
    [id, username, email],
    function (err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      res.json({ message: "User saved successfully" });
    }
  );
});

// Get users for admin dashboard
app.get("/api/admin/users", (req, res) => {
  db.all("SELECT * FROM users ORDER BY created_at DESC", [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.json(rows);
  });
});

// Like a place
app.post("/api/likes", (req, res) => {
  const { user_id, place_id } = req.body;

  db.run(
    "INSERT INTO likes (user_id, place_id) VALUES (?, ?)",
    [user_id, place_id],
    function (err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      res.json({ message: "Place liked" });
    }
  );
});

// Unlike a place
app.delete("/api/likes", (req, res) => {
  const { user_id, place_id } = req.body;

  db.run(
    "DELETE FROM likes WHERE user_id = ? AND place_id = ?",
    [user_id, place_id],
    function (err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      res.json({ message: "Place unliked" });
    }
  );
});

// Clear all likes for one user
app.delete("/api/likes/:user_id", (req, res) => {
  const { user_id } = req.params;

  db.run("DELETE FROM likes WHERE user_id = ?", [user_id], function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.json({ message: "All likes cleared for user" });
  });
});

// Save a place
app.post("/api/saved", (req, res) => {
  const { user_id, place_id } = req.body;

  db.run(
    "INSERT INTO saved_places (user_id, place_id) VALUES (?, ?)",
    [user_id, place_id],
    function (err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      res.json({ message: "Place saved" });
    }
  );
});

// Unsave a place
app.delete("/api/saved", (req, res) => {
  const { user_id, place_id } = req.body;

  db.run(
    "DELETE FROM saved_places WHERE user_id = ? AND place_id = ?",
    [user_id, place_id],
    function (err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      res.json({ message: "Place removed from saved" });
    }
  );
});

// Recommendation system
app.get("/api/recommendations/:user_id", (req, res) => {
  const { user_id } = req.params;

  db.all(
    `
    SELECT places.*
    FROM places
    JOIN likes ON places.id = likes.place_id
    WHERE likes.user_id = ?
    `,
    [user_id],
    (err, likedPlaces) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      const preferredTags = [];
      const preferredCategories = [];

      likedPlaces.forEach((place) => {
        preferredCategories.push(place.category);

        const tags = place.tags ? JSON.parse(place.tags) : [];
        preferredTags.push(...tags);
      });

      db.all("SELECT * FROM places WHERE status = 'approved'", [], (err, allPlaces) => {
        if (err) {
          return res.status(500).json({ error: err.message });
        }

        const recommendations = allPlaces
          .map((place) => {
            const tags = place.tags ? JSON.parse(place.tags) : [];
            let score = 0;

            if (preferredCategories.includes(place.category)) {
              score += 1;
            }

            tags.forEach((tag) => {
              if (preferredTags.includes(tag)) {
                score += 2;
              }
            });

            return {
              ...place,
              tags,
              facilities: place.facilities ? JSON.parse(place.facilities) : [],
              score,
            };
          })
          .filter((place) => place.score > 0)
          .sort((a, b) => b.score - a.score)
          .slice(0, 6);

        res.json(recommendations);
      });
    }
  );
});

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});