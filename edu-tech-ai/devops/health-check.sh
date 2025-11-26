#!/bin/bash

# EduTech AI - System Health Check Script
# Checks if all services are running and healthy

set -e

# Colors
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m'

echo -e "\n${YELLOW}EduTech AI - System Health Check${NC}\n"

# Function to check HTTP endpoint
check_endpoint() {
    local name=$1
    local url=$2
    local timeout=${3:-5}
    
    printf "%-25s" "$name:"
    
    if curl -sf --max-time $timeout "$url" > /dev/null 2>&1; then
        echo -e "${GREEN}✓ Healthy${NC}"
        return 0
    else
        echo -e "${RED}✗ Unhealthy${NC}"
        return 1
    fi
}

# Function to check port
check_port() {
    local name=$1
    local port=$2
    
    printf "%-25s" "$name:"
    
    if lsof -i :$port > /dev/null 2>&1; then
        echo -e "${GREEN}✓ Running (port $port)${NC}"
        return 0
    else
        echo -e "${RED}✗ Not running${NC}"
        return 1
    fi
}

# Check services
echo "Service Status:"
echo "-----------------------------------"

BACKEND_HEALTHY=0
AI_ENGINE_HEALTHY=0
ADMIN_HEALTHY=0
POSTGRES_RUNNING=0
MONGO_RUNNING=0
REDIS_RUNNING=0

check_endpoint "Backend API" "http://localhost:5000/health" && BACKEND_HEALTHY=1 || true
check_endpoint "AI Engine API" "http://localhost:8000/health" && AI_ENGINE_HEALTHY=1 || true
check_endpoint "AI Engine Docs" "http://localhost:8000/docs" || true
check_endpoint "Admin Dashboard" "http://localhost:3001" && ADMIN_HEALTHY=1 || true

echo ""
echo "Infrastructure:"
echo "-----------------------------------"

check_port "PostgreSQL" 5432 && POSTGRES_RUNNING=1 || true
check_port "MongoDB" 27017 && MONGO_RUNNING=1 || true
check_port "Redis" 6379 && REDIS_RUNNING=1 || true
check_port "MinIO" 9000 || true
check_port "Socket.IO" 5001 || true

# Summary
echo ""
echo "Summary:"
echo "-----------------------------------"

TOTAL_SERVICES=3
HEALTHY_SERVICES=$((BACKEND_HEALTHY + AI_ENGINE_HEALTHY + ADMIN_HEALTHY))

echo -e "Services: $HEALTHY_SERVICES/$TOTAL_SERVICES healthy"

if [ $HEALTHY_SERVICES -eq $TOTAL_SERVICES ]; then
    echo -e "${GREEN}✓ All services are running!${NC}"
    exit 0
elif [ $HEALTHY_SERVICES -gt 0 ]; then
    echo -e "${YELLOW}⚠ Some services are not running${NC}"
    exit 1
else
    echo -e "${RED}✗ No services are running${NC}"
    echo ""
    echo "To start services, run:"
    echo "  ./devops/local-run.sh"
    exit 1
fi
