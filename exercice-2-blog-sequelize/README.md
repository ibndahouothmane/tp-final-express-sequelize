# API Blog avec Sequelize

A RESTful blog API built with Express.js and Sequelize ORM, using MySQL as the database. The application is containerized with Docker Compose and includes phpMyAdmin for database management.

## Tech Stack

- **Runtime:** Node.js 20
- **Framework:** Express.js 5.2.1
- **ORM:** Sequelize 6.37.8
- **Database:** MySQL 8.0
- **Validation:** express-validator 7.3.2
- **Environment:** dotenv 17.4.2

## Project Structure

```
├── app.js                          # Application entry point
├── Dockerfile                      # Docker image definition
├── docker-compose.yml              # Multi-container orchestration
├── package.json                    # Dependencies
├── .env                            # Environment variables
├── .gitignore                      # Git ignore rules
├── src/
│   ├── config/
│   │   ├── sequelize.js           # Sequelize instance & connection
│   │   └── db.js                  # MySQL connection pool
│   ├── models/
│   │   ├── index.js               # Model associations
│   │   ├── user.js                # User model
│   │   ├── post.js                # Post model
│   │   └── comment.js             # Comment model
│   ├── controllers/
│   │   ├── posts.sequelize.js     # Post endpoints handlers
│   │   └── users.js               # User endpoints handlers
│   ├── routes/
│   │   ├── posts.js               # Post routes
│   │   └── users.js               # User routes
│   └── middlewares/
│       ├── validationResult.js    # Validation error handler
│       └── validators/
│           └── post.js            # Post input validation
```

## Quick Start

### Option 1: Docker Compose (Recommended)

#### Prerequisites
- Docker Desktop
- Docker Compose

#### Setup

1. Clone the repository:
```bash
git clone <repository-url>
cd api-blog-avec-sequelize
```

2. Create a `.env` file (or use the default values):
```env
DB_HOST=db
DB_PORT=3306
DB_NAME=blog_api_squelize
DB_USER=root
DB_PASSWORD=root
```

3. Start the stack:
```bash
docker compose up -d --build
```

This will start three services:
- **API Server**: http://localhost:3001
- **MySQL Database**: Internal service (port 3306)
- **phpMyAdmin**: http://localhost:8080

### Option 2: Local Development

#### Prerequisites
- Node.js 20+
- MySQL 8.0+ running on your machine

#### Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file:
```env
DB_HOST=localhost
DB_PORT=3306
DB_NAME=blog_api_squelize
DB_USER=root
DB_PASSWORD=root
```

3. Create the database:
```sql
CREATE DATABASE blog_api_squelize;
```

4. Start the server:
```bash
node app.js
```

The server will start on http://localhost:3000 and automatically sync the database schema.

## Docker Services

### MySQL Database
- **Service name**: `db`
- **Image**: mysql:8.0
- **Internal port**: 3306
- **Volume**: `mysql_data` (persistent storage)
- **Healthcheck**: Active (10s interval)

### Express App
- **Service name**: `app`
- **Host port**: 3001
- **Container port**: 3000
- **Dependencies**: Waits for MySQL healthcheck

### phpMyAdmin
- **Service name**: `phpmyadmin`
- **Host port**: 8080
- **Container port**: 80
- **Login**: username `root`, password from `DB_PASSWORD`

## API Endpoints

### Posts

#### GET /posts
Get all published posts with author information
```bash
curl http://localhost:3001/posts
```
**Response:** Array of published posts

#### GET /posts/:id
Get a single post by ID with comments and authors
```bash
curl http://localhost:3001/posts/1
```
**Response:** Post object with nested comments and users

#### POST /posts
Create a new post
```bash
curl -X POST http://localhost:3001/posts \
  -H "Content-Type: application/json" \
  -d '{
    "titre": "My First Post",
    "contenu": "This is the content",
    "publie": true,
    "userId": 1
  }'
```
**Validation:** titre and contenu are required

#### DELETE /posts/:id
Delete a post (only if no comments exist)
```bash
curl -X DELETE http://localhost:3001/posts/1
```
**Response:** 204 No Content on success

### Users

#### GET /users/:id/posts
Get all posts by a specific user
```bash
curl http://localhost:3001/users/1/posts
```
**Response:** Array of user's posts

#### POST /users
Create a new user
```bash
curl -X POST http://localhost:3001/users \
  -H "Content-Type: application/json" \
  -d '{
    "nom": "John Doe",
    "email": "john@example.com"
  }'
```

#### DELETE /users/:id
Delete a user
```bash
curl -X DELETE http://localhost:3001/users/1
```
**Response:** 204 No Content on success

## Database Schema

### Users Table
```sql
CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  nom VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Posts Table
```sql
CREATE TABLE posts (
  id INT PRIMARY KEY AUTO_INCREMENT,
  titre VARCHAR(255) NOT NULL,
  contenu TEXT NOT NULL,
  publie BOOLEAN DEFAULT false,
  user_id INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);
```

### Comments Table
```sql
CREATE TABLE comments (
  id INT PRIMARY KEY AUTO_INCREMENT,
  texte TEXT NOT NULL,
  user_id INT NOT NULL,
  post_id INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (post_id) REFERENCES posts(id)
);
```

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `DB_HOST` | `db` | Database hostname |
| `DB_PORT` | `3306` | Database port |
| `DB_NAME` | `blog_api_squelize` | Database name |
| `DB_USER` | `root` | Database username |
| `DB_PASSWORD` | `root` | Database password |
| `PORT` | `3000` | Application port |

## Docker Compose Commands

```bash
# Start all services
docker compose up -d --build

# Stop all services
docker compose down

# View logs
docker compose logs -f

# View specific service logs
docker compose logs -f app
docker compose logs -f db

# Execute command in container
docker compose exec app npm test

# Rebuild image
docker compose build app
```

## Model Relationships

- **User → Posts** (One-to-Many): A user can have many posts
- **User → Comments** (One-to-Many): A user can write many comments
- **Post → Comments** (One-to-Many): A post can have many comments
- **Post → User** (Many-to-One): Each post belongs to one user
- **Comment → User** (Many-to-One): Each comment belongs to one user
- **Comment → Post** (Many-to-One): Each comment belongs to one post

## Error Handling

The API includes comprehensive error handling:

- **400**: Foreign key constraint (invalid user ID)
- **400**: Unique constraint (email already exists)
- **404**: Resource not found
- **409**: Conflict (post has comments, cannot delete)
- **500**: Server error (generic fallback)

## Development

### Local Development with Hot Reload

Install nodemon for development:
```bash
npm install -D nodemon
```

Update package.json scripts:
```json
{
  "scripts": {
    "start": "node app.js",
    "dev": "nodemon app.js"
  }
}
```

Run:
```bash
npm run dev
```

### Database Access

#### Via phpMyAdmin
Open http://localhost:8080 and login with:
- Username: `root`
- Password: value of `DB_PASSWORD` env variable

#### Via MySQL CLI in Docker
```bash
docker compose exec db mysql -uroot -p -e "USE blog_api_squelize; SHOW TABLES;"
```

## Notes

- The database schema is automatically synchronized on application startup
- All timestamps use UTC timezone
- Foreign key constraints are enabled for data integrity
- The `publie` field in posts defaults to `false` (unpublished)
- The `updated_at` timestamp is disabled for all models
