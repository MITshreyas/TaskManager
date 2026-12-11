# Database Setup

## Overview

The TaskManager REST API uses MongoDB Atlas as its persistent
database and Mongoose for database connection, schema
definition, validation, and CRUD operations.

## Prerequisites

- Node.js
- npm
- MongoDB Atlas account
- Visual Studio Code
- REST Client extension

## Database Configuration

The database configuration used in this project is:

- Cluster: NodeJsLearning
- Database: taskmanager
- Collection: tasks

## MongoDB Atlas Setup

1. Log in to MongoDB Atlas.
2. Create a cluster or select an existing cluster.
3. Create a database user with read and write permissions.
4. Add your current IP address under Network Access.
5. Select Connect and choose Drivers.
6. Copy the MongoDB connection string.

## Environment Variables

Create a .env file in the root directory of the project.

```env
PORT=3000
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-address>/taskmanager?retryWrites=true&w=majority
```

Replace the placeholders with your actual database username,
password, and cluster address.

## Install Dependencies

```bash
npm install
```

## Start the Application

```bash
npm run dev
```

Expected terminal output:

```text
MongoDB connected
API running at http://localhost:3000
```

## Task Data Model

| Field | Data Type | Description |
|---|---|---|
| _id | ObjectId | Automatically generated unique identifier |
| title | String | Required, trimmed, maximum 100 characters |
| description | String | Optional task description |
| isCompleted | Boolean | Completion status, defaults to false |
| dueDate | Date | Optional task deadline |
| createdAt | Date | Automatically generated creation timestamp |
| updatedAt | Date | Automatically updated modification timestamp |

## API Testing

Open api.http in Visual Studio Code using the REST Client
extension.

The base API URL is:

http://localhost:3000/api/tasks

Run the create task request first, followed by the remaining
CRUD operations and validation tests.

## Database Persistence

Task records are stored in the tasks collection of the
taskmanager database.

The records remain available after stopping and restarting
the application server.

## Security

Database credentials are stored in environment variables.

The .env file and node_modules directory must be excluded
from version control using .gitignore.

Never upload actual database credentials to GitHub.

## Troubleshooting

- Verify the MongoDB connection string.
- Check the database username and password.
- Ensure the current IP address is allowed in MongoDB Atlas.
- Check whether port 3000 is already in use.
- Ensure all required dependencies are installed.