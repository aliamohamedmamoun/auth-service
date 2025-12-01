# 🔐 Auth Service – NestJS + MongoDB

This repository contains the **authentication service** that can be used as an authentication microservice.  
The service provides secure user authentication using **JWT Access Tokens** and **HttpOnly, Secure cookies**.

The service includes user management, login, signup, logout, password hashing, API documentation, and logging.


## 🗄️ Connecting to MongoDB Atlas (Free Tier)

This authentication service uses **MongoDB Atlas** as the database.  
Follow the steps below to configure your cluster and connect the NestJS service.

#### ✅ 1. Create a Free MongoDB Atlas Account.
#### ✅ 2. Create a Database User.
#### ✅ 3. Copy the Connection String.
#### ✅ 4. Add Connection String to `.env`.

# 🛠️ Installation & Running the Project

### ✔ Recommended Node.js Version
**Node.js ≥ 20.x**  
(Using `nvm` to manage versions is recommended.)


#### 1. Clone the Repository
```bash
git clone https://github.com/aliamohamedmamoun/auth-service.git
```
#### 2. Install Dependencies
```bash
npm install
```
#### 3. Run the development server
```bash
npm run start:dev
```

#### 📘 API Documentation - Swagger:
Auto-genrated using Nets's Swagger module.

##### Access Swagger UI at :
```bash
http://localhost:8000/api

```

# Additional Enhancements (Future Improvements)
#### ✔️ 1. Implement Test-Driven Development (TDD)
Add full automated test coverage using:
- **Unit Tests** with Jest.
- **Integration Tests**.
- **E2E Tests** using Supertest.
- Mocking database operations for faster execution.

#### ✔️ 2. Add CI/CD Pipeline
Introduce automated workflows to improve deployment and code quality:
- **GitHub Actions** or **GitLab CI** to run tests and linting on every push.
- Automated Docker image builds for staging/production.

#### ✔️ 3. Improve Global Exception Filters
Refine and extend the current global exception handling system:
- Standardize response format for all errors .  
- Implement custom exceptions. (e.g., `UserAlreadyExistsException`)  
- Improve security sanitization to avoid leaking internal system information.




