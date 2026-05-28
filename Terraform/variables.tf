variable "project_name" {
  description = "Name used to identify project resources"
  type        = string
  default     = "three-tier-architecture-demo"
}

variable "aws_region" {
  description = "AWS region for the deployment"
  type        = string
  default     = "us-east-1"
}

variable "container_port" {
  description = "Port the container listens on"
  type        = number
  default     = 3000
}

variable "task_cpu" {
  description = "CPU units for the ECS Fargate task"
  type        = number
  default     = 256
}

variable "task_memory" {
  description = "Memory for the ECS Fargate task in MB"
  type        = number
  default     = 512
}

variable "db_name" {
  description = "Initial database name"
  type        = string
  default     = "appdb"
}

variable "db_username" {
  description = "Database admin username"
  type        = string
  default     = "appuser"
}