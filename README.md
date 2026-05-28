# AWS Three-Tier Architecture Demo

![Docker CI](https://github.com/francisrachal-byte/aws-three-tier-architecture-demo/actions/workflows/docker-ci.yml/badge.svg)

This project is a polished Node.js and Express dashboard application designed to demonstrate a production-style AWS three-tier architecture.

The app is containerized with Docker and tested through a GitHub Actions CI workflow.

## Project Overview

The application includes a dashboard page and API routes used to verify application health, database connectivity, and version information.

Current routes:

- `/` - dashboard page
- `/health` - application health check
- `/db` - placeholder database connectivity check
- `/version` - application version information

## Technologies Used

- Node.js
- Express
- Docker
- GitHub Actions
- Git and GitHub

## Current Architecture

```text
Developer
   |
   v
GitHub Repository
   |
   v
GitHub Actions
   |
   v
Docker image build and container health test