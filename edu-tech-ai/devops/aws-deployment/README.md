# AWS Deployment

- Use ECR to host backend + AI images.
- Deploy backend via ECS Fargate using `ecs-task-definition.json`.
- Use Application Load Balancer in front of the service and map `/ws` path for WebSocket traffic.
- Integrate CloudWatch Logs retention and Grafana dashboards via CloudWatch data source.
