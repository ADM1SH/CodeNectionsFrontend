# CodeNection Workshops

## Project Overview
CodeNection Workshops is a full-stack web application designed to facilitate interactive coding workshops. The project consists of a frontend built with Vite and React, providing a fast and modern user interface, and a backend powered by FastAPI, offering a robust and efficient API for managing workshop data and interactions.

## Frontend (Vite + React)
The frontend uses Vite as the build tool and React for building the user interface. Vite enables fast development startup and hot module replacement, ensuring a smooth developer experience. React is used for creating dynamic and responsive components.

## Backend (FastAPI)
The backend is developed using FastAPI, a modern, fast (high-performance) web framework for building APIs with Python 3.7+ based on standard Python type hints. It provides automatic interactive API documentation and is easy to deploy.

## Setup Instructions

### Prerequisites
- Node.js (version 16 or higher recommended)
- Python 3.7 or higher
- pip (Python package installer)

### Frontend Setup
1. Navigate to the frontend directory (if applicable).
2. Install dependencies:
   ```
   npm install
   ```
3. Start the development server:
   ```
   npm run dev
   ```

### Backend Setup
1. Navigate to the backend directory (if applicable).
2. Create and activate a virtual environment (optional but recommended):
   ```
   python -m venv venv
   source venv/bin/activate   # On Windows use `venv\Scripts\activate`
   ```
3. Install dependencies:
   ```
   pip install -r requirements.txt
   ```
4. Run the FastAPI server:
   ```
   uvicorn main:app --reload
   ```

## Running the Project
- Start the backend server first to ensure the API is available.
- Then start the frontend development server.
- Open your browser and navigate to the frontend URL (usually http://localhost:5173) to access the application.

Feel free to contribute or raise issues for any bugs or feature requests.
