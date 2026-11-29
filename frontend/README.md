# EduScale – Smart & Scalable College Innovation Platform

EduScale is a web-based college innovation platform designed to help students submit innovative project ideas, build teams, connect with faculty mentors, upload project documents, and track project progress.

The platform provides separate dashboards for students and faculty, making project collaboration and monitoring easier.

## Features

### Student Dashboard
- Student registration and login.
- Submit and manage innovation projects.
- View submitted projects and their status.
- Build project teams and manage team members.
- Request faculty mentorship.
- Track project milestones and progress.
- Upload project documents and reports.

### Faculty Dashboard
- Faculty login.
- View and manage mentor requests.
- Accept or reject mentorship requests.
- View assigned student projects.
- Access student-uploaded submissions.
- Monitor project progress.

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | React.js |
| Build Tool | Vite |
| Backend | Node.js |
| Backend Framework | Express.js |
| Database | MySQL 8.0 |
| Authentication | JWT |
| Password Security | bcrypt |
| File Uploads | Multer |
| Containerization | Docker |
| Container Management | Docker Compose |

## Project Structure

```text
Eduscale/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── uploads/
│   ├── Dockerfile
│   ├── .dockerignore
│   ├── .env
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── Dockerfile
│   ├── .dockerignore
│   └── package.json
│
├── docker-compose.yml
└── eduscale_final_backup.sql
```

## Running the Project Using Docker

### Prerequisites
- Docker Desktop
- Docker Compose

### Step 1: Clone or open the project

Open the project directory in your terminal.

### Step 2: Configure environment variables

Configure the backend environment file with the required database and JWT settings.

Do not share or commit secret credentials.

### Step 3: Build and start containers

```bash
docker compose up -d --build
```

### Step 4: Check running containers

```bash
docker compose ps
```

### Step 5: Access the application

- Frontend: http://localhost:5173
- Backend: http://localhost:5000
- Database: localhost:3307

### Step 6: Test database connectivity

Open:

```text
http://localhost:5000/api/test-db
```

A successful response confirms database connectivity.

## Useful Docker Commands

Start containers:

```bash
docker compose up -d
```

Stop containers:

```bash
docker compose stop
```

Rebuild backend:

```bash
docker compose up -d --build backend
```

View container logs:

```bash
docker compose logs --tail=50
```

Check container status:

```bash
docker compose ps
```

## Database Backup

A database backup can be created using:

```bash
docker exec eduscale-mysql mysqldump -uroot -peduscale123 --databases eduscale > eduscale_backup.sql
```

Keep database credentials private. Update the command if your database credentials change.

## Database Restoration

Restore a previously created SQL backup into the Docker database using:

```bash
docker exec -i eduscale-mysql mysql -uroot -p eduscale < eduscale_backup.sql
```

Enter the database password when prompted. Use this only when you intend to restore the backup into the database.

## Development

Frontend development server:

```bash
cd frontend
npm install
npm run dev
```

Backend development server:

```bash
cd backend
npm install
npm run dev
```

## Project Objective

EduScale aims to provide a centralized platform for college innovation activities by connecting students and faculty through project submission, team collaboration, mentorship, document sharing, and progress tracking.

## Future Scope

- Cloud deployment.
- Automated project progress analytics.
- Improved mentor-student collaboration.
- Notification and communication features.
- Scalable infrastructure for larger numbers of users.

---

**EduScale – Smart & Scalable College Innovation Platform**