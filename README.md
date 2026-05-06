WanderNest:
WanderNest is a web application designed to help users discover travel destinations across the United Kingdom. The platform focuses on small trips, peaceful locations, and nature-based exploration, making it easier for users to find places that match their personal preferences.

Project Overview:
The aim of WanderNest is to provide a personalised travel discovery experience. Users can explore different locations, interact with places by liking or saving them, and receive recommendations based on their interests.
This project was developed as part of a dissertation and focuses on simplicity, usability, and a basic AI-driven recommendation system.

Features:
User authentication (Sign up / Login)
Explore places across the UK
View detailed information about each place
Add new places (user-generated content)
Like and save/bookmark places
Personalised recommendations based on user preferences
Tag-based filtering (e.g. nature, quiet, urban)
Map integration for location visualisation
Admin-style approval system for new places

Recommendation System:
WanderNest uses a simple content-based recommendation system.
The system tracks places liked by the user
It extracts categories and tags from those places
It builds a preference profile
It recommends places with similar tags and categories

This approach allows the system to adapt to user interests without requiring complex machine learning models.

Dataset:
The application uses a manually curated dataset of approximately 100 UK locations.
Each place includes:
Title
Description
Category (e.g. park, cafe, nature)
Location (city)
Tags (e.g. quiet, scenic, urban)
Image (URL)
Facilities

Images are sourced from open platforms such as Unsplash and Pexels.

System Structure:
Main Pages
Explore Page – Displays all places and recommendations
Place Details Page – Shows full information about a place
Add Place Page – Allows users to submit new locations
Saved Page – Displays bookmarked places
Profile Page – Shows user information and liked places

Data & Moderation:
Newly added places are marked as **pending**
Only approved places are visible to users
This ensures content quality and consistency

UI Design:
The application uses a natural and calm colour palette:
Primary: #0F956A
Dark: #063728
Background: #C9CEBD
Secondary: #A49E8D
Accent: #504136

Technologies Used
Frontend: React (via Lovable)
Styling: Tailwind CSS
Backend/Data: Structured dataset (JSON / database)
Maps: Leaflet with OpenStreetMap
Development Tool: Lovable

Testing:
The system was tested using multiple user accounts to verify:
Like/save functionality
Recommendation accuracy
Data visibility (approved vs pending places)

Future Improvements
More advanced recommendation algorithms
Larger dataset
User reviews and ratings
Better filtering and search functionality

Author:
Developed as a dissertation project.

