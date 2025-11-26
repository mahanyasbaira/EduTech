#!/bin/bash

# EduTech AI - Phase 4 Validation Script
# Verifies all required files are present

set -e

GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

PROJECT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

echo -e "${BLUE}========================================${NC}"
echo -e "${BLUE}Phase 4 - Validation Check${NC}"
echo -e "${BLUE}========================================${NC}\n"

TOTAL_FILES=0
PRESENT_FILES=0
MISSING_FILES=()

check_file() {
    local file=$1
    local description=$2
    
    TOTAL_FILES=$((TOTAL_FILES + 1))
    
    if [ -f "$PROJECT_ROOT/$file" ]; then
        echo -e "${GREEN}✓${NC} $description"
        PRESENT_FILES=$((PRESENT_FILES + 1))
    else
        echo -e "${RED}✗${NC} $description"
        MISSING_FILES+=("$file")
    fi
}

echo -e "${YELLOW}Step 1: Environment Files${NC}"
check_file "backend/.env.example" "Backend environment template"
check_file "ai-engine/.env.example" "AI Engine environment template"
check_file "devops/docker/.env.example" "Docker environment template"
check_file "admin-dashboard/.env.local.example" "Admin Dashboard environment template"
check_file "frontend-flutter/lib/env.dart.example" "Flutter environment template"

echo -e "\n${YELLOW}Step 2: Setup Scripts${NC}"
check_file "devops/local-setup.sh" "Local setup script"

echo -e "\n${YELLOW}Step 3: Docker Configuration${NC}"
check_file "devops/docker/docker-compose.yml" "Main Docker Compose"
check_file "devops/docker/docker-compose.infra.yml" "Infrastructure Docker Compose"
check_file "devops/docker/Dockerfile.backend" "Backend Dockerfile"
check_file "devops/docker/Dockerfile.ai-engine" "AI Engine Dockerfile"
check_file "devops/docker/Dockerfile.admin" "Admin Dashboard Dockerfile"
check_file "devops/docker/Dockerfile.flutter-web" "Flutter Web Dockerfile"
check_file "devops/docker/nginx/nginx.conf" "Nginx main configuration"
check_file "devops/docker/nginx/conf.d/default.conf" "Nginx default configuration"
check_file "devops/docker/init-scripts/postgres/01-init.sql" "PostgreSQL init script"

echo -e "\n${YELLOW}Step 4: Run Scripts${NC}"
check_file "devops/local-run.sh" "Local run script"
check_file "ai-engine/main.py" "AI Engine main file"

echo -e "\n${YELLOW}Step 5: Testing Files${NC}"
check_file "docs/local-test-api.http" "API test requests"

echo -e "\n${YELLOW}Step 6: Utilities${NC}"
check_file "backend/src/utils/aiClient.ts" "AI Client utility"
check_file "backend/src/routes/health.ts" "Health route"

echo -e "\n${YELLOW}Step 7: Documentation${NC}"
check_file "README.md" "Main README"
check_file "docs/QUICKSTART.md" "Quick start guide"
check_file "docs/PHASE4-SUMMARY.md" "Phase 4 summary"

echo -e "\n${YELLOW}Additional Files${NC}"
check_file "devops/health-check.sh" "Health check script"
check_file ".dockerignore" "Docker ignore file"

echo -e "\n${BLUE}========================================${NC}"
echo -e "${BLUE}Validation Results${NC}"
echo -e "${BLUE}========================================${NC}\n"

echo -e "Files present: ${GREEN}$PRESENT_FILES${NC}/$TOTAL_FILES"

if [ ${#MISSING_FILES[@]} -eq 0 ]; then
    echo -e "\n${GREEN}✓ All Phase 4 files are present!${NC}\n"
    
    echo -e "${YELLOW}Next Steps:${NC}"
    echo "1. Configure environment variables:"
    echo "   - Copy .env.example files to .env"
    echo "   - Add your Firebase, OpenAI, and other API keys"
    echo ""
    echo "2. Run the setup script:"
    echo "   ./devops/local-setup.sh"
    echo ""
    echo "3. Start the services:"
    echo "   ./devops/local-run.sh"
    echo ""
    echo "4. Or use Docker:"
    echo "   cd devops/docker && docker compose up --build"
    echo ""
    
    exit 0
else
    echo -e "\n${RED}✗ Missing files:${NC}"
    for file in "${MISSING_FILES[@]}"; do
        echo "  - $file"
    done
    echo ""
    exit 1
fi
