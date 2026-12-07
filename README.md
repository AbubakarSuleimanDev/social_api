# Social API

A backend API project built with Node.js, Express and MongoDB to explore server-side application architecture, authentication and social content management.

## Overview
The API is organised around user accounts and post-related operations, with separate route, controller, model and middleware layers.

## Technology
- Runtime: Node.js
- Framework: Express.js
- Database: MongoDB with Mongoose
- Authentication: JSON Web Tokens (JWT)
- Password utilities: bcryptjs
- Other tools: dotenv, Multer, CORS and Nodemon

## Project structure
- controllers/ — request handling and application operations
- middleware/ — authentication and upload middleware
- models/ — database models
- routes/ — API route definitions
- config/ — database configuration
- server.js — application entry point

## Run locally
1. Install a current Node.js LTS release.
2. Clone the repository and run npm install.
3. Create a local .env file based on the configuration expected by the application.
4. Set your MongoDB connection string and a strong JWT secret in the environment.
5. Start the development server using the script defined in package.json.

Do not commit .env files, database credentials, JWT secrets or private user uploads.

## Project status
This repository is a development project. Review available routes and implementation before using it in production. Automated test coverage and production readiness should be assessed separately.