
# To-Do List Management System using Eisenhower Matrix

## Overview

This project is a backend-based To-Do List Management System that allows users to create, view, update, delete and complete tasks. It uses the Eisenhower Matrix to categorize tasks according to their priority and importance.

The application is developed using Node.js, Express.js, MongoDB and EJS.

## Aim

To develop a task management application using Express.js and MongoDB that performs CRUD operations and organizes tasks using the Eisenhower Matrix.

## Features

- Add new tasks with priority and importance.
- Categorize tasks into four quadrants.
- View all available tasks.
- Edit existing task details.
- Delete unwanted tasks.
- Mark tasks as completed.
- Retrieve task information in JSON format.
- Store task information permanently in MongoDB.

## Technologies Used

| Technology | Purpose |
|------------|---------|
| Node.js | Backend runtime environment |
| Express.js | Server creation and routing |
| MongoDB | Database management |
| EJS | Dynamic webpage rendering |
| HTML | Webpage structure |
| CSS | Webpage styling |

## Prerequisites

Before performing this experiment, ensure that the following software is installed:

- Node.js and npm
- Visual Studio Code
- MongoDB Community Server
- MongoDB Compass (Optional)
- Web Browser

Verify the Node.js and npm installation:

```bash
node -v
npm -v
```

## Project Structure

```text
labviva1/
│
├── node_modules/
├── public/
│   ├── index.html
│   └── style.css
│
├── views/
│   ├── edit.ejs
│   ├── matrix.ejs
│   └── tasks.ejs
│
├── labviva.js
├── package.json
├── package-lock.json
└── README.md
```

## File Description

| File | Description |
|------|-------------|
| labviva.js | Main backend file containing server configuration, database connection and application routes. |
| index.html | Static HTML page of the application. |
| style.css | Contains the styling of the application. |
| matrix.ejs | Displays tasks using the Eisenhower Matrix. |
| tasks.ejs | Displays all stored tasks. |
| edit.ejs | Provides an interface for updating existing tasks. |
| package.json | Contains project information and required dependencies. |
| package-lock.json | Maintains exact versions of installed dependencies. |
| node_modules | Contains installed npm packages. |

## Installation and Setup

### Step 1: Open the Project

Download or clone the repository and open the `labviva1` folder in Visual Studio Code.

Open the integrated terminal using:

```text
Ctrl + `
```

Make sure the terminal is pointing to the project directory.

### Step 2: Initialize the Project (For New Projects Only)

If creating the project from scratch, initialize Node.js using:

```bash
npm init -y
```

This generates the `package.json` file.

Skip this step if the project already contains `package.json`.

### Step 3: Install Dependencies

For the existing project, execute:

```bash
npm install
```

If creating the project from scratch, install the required packages using:

```bash
npm install express mongodb ejs
```

The required dependencies are:

- **Express:** Handles HTTP requests and routing.
- **MongoDB:** Connects the application to the database.
- **EJS:** Generates dynamic HTML pages.

### Step 4: Configure MongoDB

Make sure MongoDB Community Server is installed and running on your system.

The application uses the following database configuration:

| Configuration | Value |
|---------------|-------|
| Connection URL | mongodb://127.0.0.1:27017 |
| Database | todo_lab |
| Collection | tasks |
| Server Port | 3000 |

On Windows, MongoDB can be started by following these steps:

1. Press Windows + R.
2. Enter `services.msc`.
3. Locate MongoDB Server.
4. Right-click and select Start if the service is stopped.

The database and collection are automatically created when the first task is inserted.

## Implementation Procedure

### Step 1: Create the Express Server

Use the `labviva.js` file to configure the Express server.

Import the required packages and initialize the Express application.

Configure the server to listen on port 3000.

### Step 2: Configure Middleware

Configure the following middleware in `labviva.js`:

- `express.static()` to serve static files from the public folder.
- `express.urlencoded()` to process HTML form data.
- `express.json()` to process JSON request bodies.

Set EJS as the template engine for rendering dynamic webpages.

### Step 3: Connect to MongoDB

Use MongoClient to establish a connection with the local MongoDB server.

Select the `todo_lab` database and access the `tasks` collection.

Start the Express server after the database connection is established.

### Step 4: Create Task Operations

Define the Express routes for performing the following operations:

- Insert a new task using `insertOne()`.
- Retrieve all tasks using `find()`.
- Retrieve a particular task using `findOne()`.
- Modify task details using `updateOne()`.
- Delete a task using `deleteOne()`.

Use MongoDB ObjectId to uniquely identify individual tasks.

### Step 5: Create Dynamic Webpages

Create the `views` folder and configure the following EJS templates:

- `matrix.ejs` for displaying the Eisenhower Matrix.
- `tasks.ejs` for displaying all tasks.
- `edit.ejs` for modifying existing tasks.

Pass task information from the Express server to EJS templates using `res.render()`.

### Step 6: Configure Static Files

Create the `public` folder containing `index.html` and `style.css`.

Use HTML to provide webpage structure and CSS to style the application.

## Eisenhower Matrix

The Eisenhower Matrix is a task management technique that categorizes tasks based on their urgency and importance. In this application, priority represents urgency.

| Quadrant | Priority | Importance | Action |
|----------|----------|------------|--------|
| Quadrant 1 | High | Important | Do First |
| Quadrant 2 | Low | Important | Schedule |
| Quadrant 3 | High | Not Important | Delegate |
| Quadrant 4 | Low | Not Important | Eliminate |

```text
+----------------------+----------------------+
|       DO FIRST       |       SCHEDULE       |
|                      |                      |
| Urgent & Important   | Important but        |
|                      | Not Urgent           |
+----------------------+----------------------+
|       DELEGATE       |      ELIMINATE       |
|                      |                      |
| Urgent but           | Not Urgent &         |
| Not Important        | Not Important        |
+----------------------+----------------------+
```

## Database Structure

Each task stored in the MongoDB collection contains the following fields:

| Field | Data Type | Description |
|-------|-----------|-------------|
| _id | ObjectId | Unique task identifier |
| title | String | Name of the task |
| priority | String | Priority of the task |
| importance | String | Importance of the task |
| completed | Boolean | Completion status |

By default, the completion status of a newly created task is false.

MongoDB automatically generates a unique ObjectId for every task.

## CRUD Operations

| Operation | MongoDB Method | Function |
|-----------|----------------|----------|
| Create | insertOne() | Adds a new task |
| Read | find() | Retrieves all tasks |
| Read | findOne() | Retrieves a specific task |
| Update | updateOne() | Updates task details or completion status |
| Delete | deleteOne() | Removes a task |

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | / | Redirects to the matrix through the home route |
| GET | /matrix | Displays the Eisenhower Matrix |
| GET | /tasks | Retrieves tasks in JSON format |
| POST | /tasks | Creates a new task |
| GET | /view-tasks | Displays all tasks |
| GET | /tasks/edit/:id | Opens the task editing page |
| POST | /tasks/edit/:id | Updates a specific task |
| POST | /tasks/complete/:id | Marks a task as completed |
| POST | /tasks/delete/:id | Deletes a specific task |

Here, `:id` represents the unique MongoDB ObjectId of a task.

## Application Workflow

```text
          User
            |
            v
       Web Browser
            |
            v
      Express Server
            |
            v
      MongoDB Database
            |
            v
     Retrieve Task Data
            |
            v
       EJS Templates
            |
            v
      Display Results
```

1. The user submits task details through the application.
2. Express receives the request and processes the submitted data.
3. MongoDB performs the required database operation.
4. Express retrieves the updated task information.
5. EJS renders the webpage using the retrieved data.
6. Tasks are displayed according to their priority and importance.

## How to Run the Application

### Step 1: Start MongoDB

Ensure that the MongoDB server is running on port 27017.

### Step 2: Start the Express Server

Open the project terminal and execute:

```bash
node labviva.js
```

Expected terminal output:

```text
Connected to MongoDB
Server running at http://localhost:3000
```

### Step 3: Open the Application

Open a web browser and visit:

http://localhost:3000/matrix

The Eisenhower Matrix page will be displayed.

### Step 4: Add a Task

Enter the task title, select its priority and importance, and submit the form.

The task will be stored in MongoDB and displayed in its corresponding quadrant.

### Step 5: View All Tasks

Visit:

http://localhost:3000/view-tasks

This page displays all the tasks stored in the database.

### Step 6: Update a Task

Select an existing task and open its edit page.

Modify the required details and submit the changes.

The updated task information will be stored in MongoDB.

### Step 7: Complete a Task

Use the completion option to mark a task as completed.

Its completion status in the database changes from false to true.

### Step 8: Delete a Task

Delete an existing task from the application.

The selected task will be permanently removed from the database.

### Step 9: View JSON Data

Visit:

http://localhost:3000/tasks

All stored tasks will be displayed in JSON format.

### Step 10: Stop the Server

Press `Ctrl + C` in the terminal to stop the server.

## Testing the Application

Add the following sample tasks to test the four quadrants:

| Task | Priority | Importance | Expected Quadrant |
|------|----------|------------|-------------------|
| Submit Assignment | High | Important | Do First |
| Prepare for Exam | Low | Important | Schedule |
| Reply to Messages | High | Not Important | Delegate |
| Browse Social Media | Low | Not Important | Eliminate |

Perform the following operations to verify the application:

- Add a new task and check its quadrant.
- Edit the priority or importance and verify the updated category.
- Mark a task as completed.
- Delete a task and verify its removal.
- Refresh the webpage and check whether the remaining tasks are retained.
- Verify the stored records using MongoDB Compass or the JSON endpoint.

## Troubleshooting

| Error | Solution |
|-------|----------|
| Cannot find module | Execute `npm install`. |
| MongoDB connection refused | Ensure the MongoDB service is running. |
| Port 3000 already in use | Stop the existing server using that port. |
| Failed to lookup view | Check whether the EJS files are inside the views folder. |
| CSS not loading | Check the public folder and stylesheet path. |
| Node command not recognized | Install Node.js and restart the terminal. |

## Expected Result

The application should allow users to successfully create, view, update, delete and complete tasks.

Tasks should be categorized into the four quadrants of the Eisenhower Matrix, and all changes should be reflected in the MongoDB database.

## Conclusion

This experiment demonstrates backend development using Node.js, Express.js, MongoDB and EJS. It provides practical knowledge of database connectivity, HTTP routing, middleware, CRUD operations and dynamic webpage rendering through a task management application.
