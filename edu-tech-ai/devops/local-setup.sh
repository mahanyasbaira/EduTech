#!/bin/bash

# EduTech AI - Local Setup Script
# This script sets up the development environment for the EduTech AI platform

set -e  # Exit on error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Project root directory
PROJECT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

echo -e "${BLUE}========================================${NC}"
echo -e "${BLUE}EduTech AI - Local Development Setup${NC}"
echo -e "${BLUE}========================================${NC}\n"

# Function to print colored messages
print_success() {
    echo -e "${GREEN}✓ $1${NC}"
}

print_error() {
    echo -e "${RED}✗ $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}⚠ $1${NC}"
}

print_info() {
    echo -e "${BLUE}ℹ $1${NC}"
}

# Function to check if a command exists
command_exists() {
    command -v "$1" >/dev/null 2>&1
}

# Function to check version
check_version() {
    local tool=$1
    local required=$2
    local current=$3
    
    print_info "Checking $tool version: $current (required: $required)"
}

# Step 1: Check required tools
echo -e "\n${BLUE}[1/7] Checking required tools...${NC}\n"

# Check Node.js
if command_exists node; then
    NODE_VERSION=$(node --version)
    print_success "Node.js installed: $NODE_VERSION"
    if [[ ! "$NODE_VERSION" =~ ^v(18|20|21|22) ]]; then
        print_warning "Node.js version should be 18+ for best compatibility"
    fi
else
    print_error "Node.js is not installed. Please install Node.js 18+ from https://nodejs.org"
    exit 1
fi

# Check npm
if command_exists npm; then
    NPM_VERSION=$(npm --version)
    print_success "npm installed: v$NPM_VERSION"
else
    print_error "npm is not installed"
    exit 1
fi

# Check Python
if command_exists python3; then
    PYTHON_VERSION=$(python3 --version)
    print_success "Python installed: $PYTHON_VERSION"
else
    print_error "Python 3 is not installed. Please install Python 3.9+ from https://python.org"
    exit 1
fi

# Check pip
if command_exists pip3; then
    PIP_VERSION=$(pip3 --version)
    print_success "pip installed: $PIP_VERSION"
else
    print_error "pip3 is not installed"
    exit 1
fi

# Check Docker
if command_exists docker; then
    DOCKER_VERSION=$(docker --version)
    print_success "Docker installed: $DOCKER_VERSION"
else
    print_warning "Docker is not installed. Docker is required for full-stack local development"
    print_info "Install from: https://www.docker.com/get-started"
fi

# Check Docker Compose
if command_exists docker-compose || docker compose version >/dev/null 2>&1; then
    if command_exists docker-compose; then
        COMPOSE_VERSION=$(docker-compose --version)
    else
        COMPOSE_VERSION=$(docker compose version)
    fi
    print_success "Docker Compose installed: $COMPOSE_VERSION"
else
    print_warning "Docker Compose is not installed"
fi

# Check Flutter
if command_exists flutter; then
    FLUTTER_VERSION=$(flutter --version | head -n 1)
    print_success "Flutter installed: $FLUTTER_VERSION"
else
    print_warning "Flutter is not installed. Required for mobile app development"
    print_info "Install from: https://flutter.dev/docs/get-started/install"
fi

# Check Git
if command_exists git; then
    GIT_VERSION=$(git --version)
    print_success "Git installed: $GIT_VERSION"
else
    print_error "Git is not installed"
    exit 1
fi

# Step 2: Create required directories
echo -e "\n${BLUE}[2/7] Creating required directories...${NC}\n"

mkdir -p "$PROJECT_ROOT/logs"
print_success "Created logs directory"

mkdir -p "$PROJECT_ROOT/tmp"
print_success "Created tmp directory"

mkdir -p "$PROJECT_ROOT/devops/docker/volumes/postgres-data"
mkdir -p "$PROJECT_ROOT/devops/docker/volumes/mongo-data"
mkdir -p "$PROJECT_ROOT/devops/docker/volumes/redis-data"
mkdir -p "$PROJECT_ROOT/devops/docker/volumes/minio-data"
print_success "Created Docker volume directories"

mkdir -p "$PROJECT_ROOT/ai-engine/models"
print_success "Created AI models directory"

mkdir -p "$PROJECT_ROOT/backend/uploads"
print_success "Created backend uploads directory"

# Step 3: Install Backend Dependencies
echo -e "\n${BLUE}[3/7] Installing Backend dependencies...${NC}\n"

if [ -f "$PROJECT_ROOT/backend/package.json" ]; then
    cd "$PROJECT_ROOT/backend"
    print_info "Running npm install in backend..."
    npm install
    print_success "Backend dependencies installed"
else
    print_warning "Backend package.json not found, skipping..."
fi

# Step 4: Install AI Engine Dependencies
echo -e "\n${BLUE}[4/7] Installing AI Engine dependencies...${NC}\n"

if [ -f "$PROJECT_ROOT/ai-engine/requirements.txt" ]; then
    cd "$PROJECT_ROOT/ai-engine"
    print_info "Running pip install in ai-engine..."
    
    # Create virtual environment if it doesn't exist
    if [ ! -d "venv" ]; then
        print_info "Creating Python virtual environment..."
        python3 -m venv venv
        print_success "Virtual environment created"
    fi
    
    # Activate virtual environment and install dependencies
    source venv/bin/activate
    pip install --upgrade pip
    pip install -r requirements.txt
    print_success "AI Engine dependencies installed"
    deactivate
else
    print_warning "AI Engine requirements.txt not found, skipping..."
fi

# Step 5: Install Admin Dashboard Dependencies
echo -e "\n${BLUE}[5/7] Installing Admin Dashboard dependencies...${NC}\n"

if [ -f "$PROJECT_ROOT/admin-dashboard/package.json" ]; then
    cd "$PROJECT_ROOT/admin-dashboard"
    print_info "Running npm install in admin-dashboard..."
    npm install
    print_success "Admin Dashboard dependencies installed"
else
    print_warning "Admin Dashboard package.json not found, skipping..."
fi

# Step 6: Install Flutter Dependencies
echo -e "\n${BLUE}[6/7] Installing Flutter dependencies...${NC}\n"

if command_exists flutter && [ -f "$PROJECT_ROOT/frontend-flutter/pubspec.yaml" ]; then
    cd "$PROJECT_ROOT/frontend-flutter"
    print_info "Running flutter pub get..."
    flutter pub get
    print_success "Flutter dependencies installed"
else
    print_warning "Flutter not installed or pubspec.yaml not found, skipping..."
fi

# Step 7: Setup Environment Files
echo -e "\n${BLUE}[7/7] Setting up environment files...${NC}\n"

# Backend .env
if [ ! -f "$PROJECT_ROOT/backend/.env" ]; then
    if [ -f "$PROJECT_ROOT/backend/.env.example" ]; then
        cp "$PROJECT_ROOT/backend/.env.example" "$PROJECT_ROOT/backend/.env"
        print_success "Created backend/.env from .env.example"
        print_warning "Please update backend/.env with your actual credentials"
    fi
else
    print_info "backend/.env already exists"
fi

# AI Engine .env
if [ ! -f "$PROJECT_ROOT/ai-engine/.env" ]; then
    if [ -f "$PROJECT_ROOT/ai-engine/.env.example" ]; then
        cp "$PROJECT_ROOT/ai-engine/.env.example" "$PROJECT_ROOT/ai-engine/.env"
        print_success "Created ai-engine/.env from .env.example"
        print_warning "Please update ai-engine/.env with your actual credentials"
    fi
else
    print_info "ai-engine/.env already exists"
fi

# Docker .env
if [ ! -f "$PROJECT_ROOT/devops/docker/.env" ]; then
    if [ -f "$PROJECT_ROOT/devops/docker/.env.example" ]; then
        cp "$PROJECT_ROOT/devops/docker/.env.example" "$PROJECT_ROOT/devops/docker/.env"
        print_success "Created devops/docker/.env from .env.example"
    fi
else
    print_info "devops/docker/.env already exists"
fi

# Admin Dashboard .env.local
if [ ! -f "$PROJECT_ROOT/admin-dashboard/.env.local" ]; then
    if [ -f "$PROJECT_ROOT/admin-dashboard/.env.local.example" ]; then
        cp "$PROJECT_ROOT/admin-dashboard/.env.local.example" "$PROJECT_ROOT/admin-dashboard/.env.local"
        print_success "Created admin-dashboard/.env.local from .env.local.example"
        print_warning "Please update admin-dashboard/.env.local with your actual credentials"
    fi
else
    print_info "admin-dashboard/.env.local already exists"
fi

# Flutter env.dart
if [ ! -f "$PROJECT_ROOT/frontend-flutter/lib/env.dart" ]; then
    if [ -f "$PROJECT_ROOT/frontend-flutter/lib/env.dart.example" ]; then
        cp "$PROJECT_ROOT/frontend-flutter/lib/env.dart.example" "$PROJECT_ROOT/frontend-flutter/lib/env.dart"
        print_success "Created frontend-flutter/lib/env.dart from env.dart.example"
        print_warning "Please update frontend-flutter/lib/env.dart with your actual credentials"
    fi
else
    print_info "frontend-flutter/lib/env.dart already exists"
fi

# Final Summary
echo -e "\n${GREEN}========================================${NC}"
echo -e "${GREEN}Setup Complete!${NC}"
echo -e "${GREEN}========================================${NC}\n"

print_info "Next Steps:"
echo -e "  1. Update .env files with your actual credentials"
echo -e "  2. Start services with: ${YELLOW}./devops/local-run.sh${NC}"
echo -e "  3. Or use Docker: ${YELLOW}cd devops/docker && docker compose up --build${NC}"
echo -e "  4. Access the services at:"
echo -e "     - Backend API: ${YELLOW}http://localhost:5000${NC}"
echo -e "     - AI Engine: ${YELLOW}http://localhost:8000${NC}"
echo -e "     - Admin Dashboard: ${YELLOW}http://localhost:3001${NC}"
echo -e "     - Socket.IO: ${YELLOW}http://localhost:5001${NC}"
echo -e "\n  For more information, see: ${YELLOW}README.md${NC}\n"

cd "$PROJECT_ROOT"
