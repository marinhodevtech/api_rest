# Game Collection REST API

A RESTful API to manage a collection of games, built with Node.js and Express.

## Features
- **CRUD Operations**: Create, Read, Update, and Delete games.
- **Data Persistence**: Uses a local JSON file (`data/games.json`) for storage.
- **Security**: API Key authentication for write operations.
- **Input Validation**: Ensures data integrity.

## Technologies
- Node.js
- Express
- UUID
- CORS
- Dotenv

## Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/marinhodevtech/api_rest.git
    cd api_rest
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

3.  Configure Environment:
    Create a `.env` file in the root directory (optional, defaults provided):
    ```env
    PORT=3000
    API_KEY=mysecretkey
    ```

## Usage

### Start the Server
```bash
npm start
```
The server will run on `http://localhost:3000`.

### Run Tests
```bash
node test_api.js
```

## API Endpoints

### Authentication
All write operations (POST, PUT, DELETE) require the `x-api-key` header.
- **Header**: `x-api-key: mysecretkey`

### Games

| Method | Endpoint | Description | Auth Required | Body |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/games` | List all games | No | N/A |
| `GET` | `/games/:id` | Get game details | No | N/A |
| `POST` | `/games` | Create a new game | **Yes** | `{ "title": "String", "genre": "String", "platform": "String", "releaseYear": Number }` |
| `PUT` | `/games/:id` | Update a game | **Yes** | `{ "title": "String", ... }` |
| `DELETE` | `/games/:id` | Delete a game | **Yes** | N/A |

## Project Structure
- `src/app.js`: Entry point.
- `src/controllers`: Request handlers.
- `src/models`: Data access layer.
- `src/routes`: Route definitions.
- `src/middlewares`: Authentication middleware.
- `data/games.json`: Data storage.

---
Developed by Marinho Tech.
