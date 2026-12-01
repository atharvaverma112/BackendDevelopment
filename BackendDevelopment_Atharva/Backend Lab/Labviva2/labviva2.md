# Notes Management Application – Docker

## 1. Application Description

This is a Notes Management Application that allows users to create, view, update and delete notes. It uses a JSON file to store notes and is containerized using Docker.

## 2. Technologies Used

- Frontend: HTML, CSS, JavaScript
- Backend: Node.js and Express.js
- Storage: JSON file
- Containerization: Docker

## 3. Project Structure

```text
Labviva2/
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
├── docker-data/
│   └── notes.json
├── server.js
├── package.json
├── package-lock.json
├── Dockerfile
├── .dockerignore
└── README.md
```

## 4. Local Setup Instructions

1. Install Node.js.
2. Open the project folder in the terminal.
3. Install dependencies:

```bash
npm install
```

4. Start the application:

```bash
node server.js
```

5. Open the application at:

`http://localhost:3000`

## 5. Docker Image Build

Build the Docker image using:

```bash
docker build -t notes-app:v1 .
```

## 6. Run Docker Container

Run the application inside a Docker container:

```powershell
docker run -d --name notes-container -p 8080:3000 -v "${PWD}/docker-data:/app/docker-data" notes-app:v1
```

## 7. Application URL

Open the application in your browser:

`http://localhost:8080`

## 8. Volume Mapping Explanation

The project uses a Docker bind mount to store application data outside the container.

```text
Local folder:     ./docker-data
Container folder: /app/docker-data
```

The volume mapping connects the local `docker-data` folder to the container's `/app/docker-data` directory.

Notes are stored in `notes.json`. Even if the container is stopped or removed, the data remains محفوظ in the local folder and can be accessed by a newly created container.

## 9. Data Persistence Test

1. Create a note using the application.
2. Verify that the note is saved in `docker-data/notes.json`.
3. Stop and remove the running container:

```bash
docker stop notes-container
docker rm notes-container
```

4. Create a new container using the same image and bind mount:

```powershell
docker run -d --name notes-container -p 8080:3000 -v "${PWD}/docker-data:/app/docker-data" notes-app:v1
```

5. Open `http://localhost:8080`.
6. Verify that the previously saved note is still available.

This confirms that data persists even after the original container is removed and recreated.

## 10. Useful Docker Commands

| Command | Purpose |
|---|---|
| `docker build -t notes-app:v1 .` | Build Docker image |
| `docker images` | List available images |
| `docker run` | Create and start a container |
| `docker ps` | List running containers |
| `docker logs notes-container` | View container logs |
| `docker stop notes-container` | Stop the container |
| `docker rm notes-container` | Remove the container |
| `docker exec -it notes-container sh` | Open container shell |
| `docker ps -a` | List all containers |

---

**Conclusion:** The Notes Management Application was successfully containerized using Docker. Port mapping makes the application accessible through a web browser, while bind mounting ensures that saved notes remain available even after the container is removed and recreated.