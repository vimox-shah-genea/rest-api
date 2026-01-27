# Notes App - Basic CRUD API

A simple, modern, and high-performance Notes application built with **Node.js**, **Express**, and **Vanilla JS**. This project demonstrates basic CRUD (Create, Read, Update, Delete) operations using an in-memory data store.

## Features
- **Create**: Add new notes with a title and content.
- **Read**: View all existing notes in a clean grid layout.
- **Update**: Modify existing notes with a smooth editing experience.
- **Delete**: Remove notes with a single click.
- **Premium UI**: Dark mode, smooth transitions, and responsive design.

## Tech Stack
- **Backend**: Node.js & Express
- **Frontend**: Vanilla HTML5, CSS3, and Javascript
- **Styling**: Modern CSS with CSS Variables and Google Fonts (Outfit)
- **API**: RESTful architecture

## Prerequisites
- **Node.js** (v14 or higher recommended)
- **npm** (comes with Node.js)

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the server**:
   ```bash
   npm start
   ```
   *Note: If `npm start` is not defined, you can run `node index.js`.*

3. **Access the application**:
   Open your browser and navigate to `http://localhost:3000`.

## Running Tests
This project includes a comprehensive suite of unit tests using **Mocha**, **Chai**, and **Supertest**.

To run the tests, use:
```bash
npm test
```


## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/notes` | Retrieve all notes |
| `GET` | `/notes/:id` | Retrieve a specific note by ID |
| `POST` | `/notes` | Create a new note |
| `PUT` | `/notes/:id` | Update an existing note |
| `DELETE` | `/notes/:id` | Delete a note |

## Project Structure
- `index.js`: Main Express server and API implementation.
- `public/`: Contains the frontend assets.
  - `index.html`: The monolithic frontend file (Styles + Markup + Logic).
- `package.json`: Project metadata and dependencies.

## Design Aesthetics
- **Color Palette**: Sleek dark mode using Slate and Indigo.
- **Typography**: Utilizing the "Outfit" font for a clean, professional look.
- **Interactions**: Subtle hover effects and grid animations for a premium feel.

## AWS Deployment Guide

To host this application on AWS and access it via a custom DNS, follow these steps:

### 1. Architecture Overview
The application is deployed within a VPC, utilizing an Application Load Balancer to distribute traffic across EC2 instances in an Auto Scaling Group.

![AWS Architecture Diagram](./aws_architecture_diagram.png)

### 2. Infrastructure Setup
- **VPC & Subnets**: Create a VPC with public subnets for the Load Balancer and private subnets for the EC2 instances.
- **EC2 Instances**: Launch EC2 instances with Node.js installed. Use a User Data script to clone the repository and run `npm start`.
- **Target Group**: Create a target group that includes your EC2 instances on port 3000.
- **Application Load Balancer (ALB)**: Create an ALB in the public subnets and route traffic from port 80 (HTTP) or 443 (HTTPS) to the target group.

### 3. DNS Configuration (Route 53)
1. **Purchase/Register Domain**: Use AWS Route 53 to register a domain (e.g., `mynotesapp.com`).
2. **Create Alias Record**: In the Route 53 Hosted Zone, create a new record:
   - **Record Name**: `notes.mynotesapp.com` (or leave blank for root).
   - **Record Type**: `A - Alias to Application/Classic Load Balancer`.
   - **Value**: Select the region and the ALB created in Step 2.

### 4. SSL/TLS (Optional but Recommended)
1. **Request Certificate**: Use **AWS Certificate Manager (ACM)** to request a free public certificate for your domain.
2. **Update ALB Listener**: Add a listener on port 443 (HTTPS) to your ALB and attach the ACM certificate. Ensure port 80 redirects to 443.

### 5. Deployment Automation (CI/CD)
Use **AWS CodePipeline** and **AWS CodeDeploy** to automatically push changes from your repository to the EC2 instances whenever you commit code.