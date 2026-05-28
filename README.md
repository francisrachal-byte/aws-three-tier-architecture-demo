# AWS Three-Tier Architecture Demo

![Docker CI](https://github.com/francisrachal-byte/aws-three-tier-architecture-demo/actions/workflows/docker-ci.yml/badge.svg)

This project demonstrates a production-style three-tier AWS architecture using a containerized Node.js application, Amazon ECS Fargate, an Application Load Balancer, Amazon RDS PostgreSQL, AWS Secrets Manager, CloudWatch, and Terraform.

The application was designed as a polished architecture status dashboard and deployed to AWS to verify end-to-end connectivity across the web, application, and database tiers.

## Project Overview

The project includes a Node.js and Express dashboard application that runs inside a Docker container. The app is deployed to ECS Fargate behind an Application Load Balancer and connects to a private RDS PostgreSQL database.

The goal of this project is to demonstrate Solutions Architect-level cloud design concepts, including public/private subnet separation, least-privilege security group design, managed database placement, container deployment, secrets handling, logging, and cost-aware infrastructure management.

## Architecture Verified

This project was successfully deployed to AWS and verified end-to-end.

```text
Public Internet
   ↓
Application Load Balancer
   ↓
ECS Fargate container in private app subnets
   ↓
RDS PostgreSQL database in private database subnets
```

The `/db` endpoint performs a real PostgreSQL query against the RDS database and returns a successful connection response.

Example verified response:

```json
{
  "database": "postgresql",
  "status": "connected",
  "message": "Successfully connected to RDS PostgreSQL.",
  "db_host": "three-tier-architecture-demo-postgres.cwho6kggakjb.us-east-1.rds.amazonaws.com",
  "db_name": "appdb",
  "current_time": "2026-05-28T23:14:15.092Z"
}
```

## AWS Services Used

* Amazon VPC
* Public and private subnets
* Internet Gateway
* Application Load Balancer
* Amazon ECS Fargate
* Amazon ECR
* Amazon RDS PostgreSQL
* AWS Secrets Manager
* Amazon CloudWatch Logs
* IAM roles and policies
* VPC endpoints
* Security groups
* Terraform

## Application Routes

| Route      | Purpose                                   |
| ---------- | ----------------------------------------- |
| `/`        | Displays the architecture dashboard       |
| `/health`  | Confirms the application is running       |
| `/db`      | Tests real PostgreSQL connectivity to RDS |
| `/version` | Returns application version information   |

## Application Features

* Polished dashboard UI for screenshots and portfolio presentation
* Health check endpoint for load balancer and container validation
* Real RDS PostgreSQL database connectivity test
* Environment-variable based configuration
* Secrets Manager integration for database password handling
* Dockerized Node.js application
* GitHub Actions CI workflow for Docker build and container testing

## Infrastructure Design

The Terraform configuration provisions a three-tier architecture:

```text
VPC
├── Public Subnets
│   └── Application Load Balancer
├── Private App Subnets
│   └── ECS Fargate Service
└── Private DB Subnets
    └── RDS PostgreSQL
```

Security groups are designed so that traffic flows only between required layers:

```text
Internet → ALB on port 80
ALB → ECS tasks on port 3000
ECS tasks → RDS PostgreSQL on port 5432
```

The ECS tasks run without public IP addresses. VPC endpoints provide private access to AWS services such as ECR, CloudWatch Logs, Secrets Manager, and S3-backed image layer retrieval.

## Screenshots

### Architecture Dashboard

![Architecture Dashboard](screenshots/dashboard.png)

### Health Check

![Health Check](screenshots/health-check.png)

### RDS PostgreSQL Connection Verified

![Database Connection Verified](screenshots/db-connected.png)

### ECS Service Running

![ECS Service Running](screenshots/ecs-running.png)

### Target Group Healthy

![Target Group Healthy](screenshots/target-group-healthy.png)

### RDS Available

![RDS Available](screenshots/rds-available.png)

## Local Development

Install dependencies:

```bash
npm install
```

Run the app locally:

```bash
npm start
```

Open the dashboard:

```text
http://localhost:3000
```

Test the health endpoint:

```bash
curl http://localhost:3000/health
```

Test the database endpoint:

```bash
curl http://localhost:3000/db
```

## Docker Usage

Build the Docker image:

```bash
docker build -t aws-three-tier-architecture-demo .
```

Run the container locally:

```bash
docker run -d --name three-tier-demo-container -p 3000:3000 aws-three-tier-architecture-demo
```

Check running containers:

```bash
docker ps
```

View container logs:

```bash
docker logs three-tier-demo-container
```

Test the containerized app:

```bash
curl http://localhost:3000/health
```

Stop and remove the container:

```bash
docker stop three-tier-demo-container
docker rm three-tier-demo-container
```

## GitHub Actions CI

This project includes a GitHub Actions workflow that automatically:

1. Checks out the repository
2. Builds the Docker image
3. Runs the container
4. Tests the `/health` endpoint
5. Displays container logs
6. Cleans up the container

This confirms that the Docker image builds and runs successfully in a clean CI environment.

## Terraform Deployment

Terraform code is stored in the `terraform/` directory.

Initialize Terraform:

```bash
cd terraform
terraform init
```

Validate the configuration:

```bash
terraform validate
```

Preview infrastructure changes:

```bash
terraform plan
```

Apply the infrastructure:

```bash
terraform apply
```

After Terraform creates the ECR repository, build and push the Docker image to ECR:

```bash
docker build -t aws-three-tier-architecture-demo .

docker tag aws-three-tier-architecture-demo:latest 856898221075.dkr.ecr.us-east-1.amazonaws.com/three-tier-architecture-demo:latest

docker push 856898221075.dkr.ecr.us-east-1.amazonaws.com/three-tier-architecture-demo:latest
```

Force ECS to deploy the latest image:

```bash
aws ecs update-service \
  --cluster three-tier-architecture-demo-cluster \
  --service three-tier-architecture-demo-service \
  --force-new-deployment \
  --region us-east-1
```

Test the deployed application:

```bash
curl http://three-tier-architecture-demo-alb-2132809393.us-east-1.elb.amazonaws.com/health
curl http://three-tier-architecture-demo-alb-2132809393.us-east-1.elb.amazonaws.com/db
```

## Cost-Control Note

This project uses billable AWS resources, including:

* Application Load Balancer
* RDS PostgreSQL
* ECS Fargate
* VPC interface endpoints
* CloudWatch logs
* ECR storage

The infrastructure is managed with Terraform so it can be created and destroyed consistently.

To remove the deployed AWS resources:

```bash
cd terraform
terraform destroy
```

## Skills Demonstrated

* Designed a three-tier AWS architecture
* Built public and private subnet separation
* Deployed containers using ECS Fargate
* Used an Application Load Balancer for public traffic
* Deployed RDS PostgreSQL in private database subnets
* Integrated Secrets Manager for database credentials
* Configured CloudWatch logging for containers
* Used VPC endpoints for private AWS service access
* Created security groups between architecture tiers
* Built and tested Docker containers locally
* Created a GitHub Actions CI workflow
* Used Terraform for Infrastructure as Code
* Troubleshot ECS-to-RDS connectivity and PostgreSQL SSL requirements
* Practiced cost-aware cloud deployment and teardown

## Project Status

Verified successfully.

The application was deployed to AWS, accessed through the Application Load Balancer, and confirmed to connect from ECS Fargate to RDS PostgreSQL using the `/db` endpoint.
