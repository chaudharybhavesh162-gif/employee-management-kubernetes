# Employee Management System | Docker & Kubernetes on AWS

A 3-Tier Employee Management System deployed on Kubernetes, using React, Node.js, MySQL and Docker. The application demonstrates containerization, Kubernetes orchestration, persistent storage, configuration management and ingress-based routing.

## Project Architecture

```text
                   Users
                     |
                     v
              AWS LoadBalancer
                     |
                     v
               NGINX Ingress
                 /       \
                /         \
               v           v
          Frontend       Backend
          React +        Node.js +
          NGINX          Express
                            |
                            v
                         MySQL
                        Database
                            |
                            v
                       Persistent
                        Storage
```

## Technologies Used

| Category | Technologies |
|---|---|
| Frontend | React, Vite, NGINX |
| Backend | Node.js, Express.js |
| Database | MySQL 8 |
| Containerization | Docker |
| Orchestration | Kubernetes |
| Cloud Platform | AWS |
| Networking | Kubernetes Services, NGINX Ingress |
| Configuration | ConfigMap, Secret |
| Storage | Persistent Volume Claim (PVC) |
| Version Control | Git, GitHub |

## Project Features

- React-based employee management frontend.
- Node.js REST API for employee operations.
- MySQL database integration.
- Docker images for frontend and backend.
- Kubernetes Deployments and Services.
- MySQL StatefulSet for database deployment.
- Persistent storage using PVC.
- ConfigMap for application configuration.
- Kubernetes Secret for sensitive credentials.
- NGINX Ingress for external application access.
- Separate frontend and API routing.

## Repository Structure

```text
employee-management-kubernetes/
│
├── backend/
│   ├── Dockerfile
│   ├── db.js
│   ├── package.json
│   └── server
