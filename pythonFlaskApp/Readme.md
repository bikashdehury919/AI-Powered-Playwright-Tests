# Flask User Management System

This is a simple Flask web application for user management with functionalities such as registration, login, adding/editing/deleting user profiles and listing users. The app includes a database backed by SQLite and uses SQLAlchemy for ORM operations.

## Features

- **User Authentication**: Users can register, login, and logout.
- **User Profile**: After login, users can add, edit, and view their profile details.
- **Search Functionality**: Search for users by first or last name.
- **Pagination**: Users are listed with pagination for easier browsing.
- **Flash Messages**: Inform users about the success or failure of their actions.

## Technologies Used

- **Backend**: Flask, Python
- **Database**: SQLite, SQLAlchemy
- **Authentication**: Flask-Login, Werkzeug for password hashing
- **Frontend**: HTML, Jinja2 templates

## Requirements

Make sure to have Python 3.x installed. You can install the required dependencies with the following:

```bash
pip install -r requirements.txt
