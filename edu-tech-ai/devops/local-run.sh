#!/bin/bash

# EduTech AI - Local Run Script
# Start all services locally for development

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
CYAN='\033[0;36m'
NC='\033[0m' # No Color

# Project root directory
PROJECT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

# PID file locations
BACKEND_PID_FILE="/tmp/edutech-backend.pid"
AI_ENGINE_PID_FILE="/tmp/edutech-ai-engine.pid"
ADMIN_PID_FILE="/tmp/edutech-admin.pid"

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

print_header() {
    echo -e "${CYAN}$1${NC}"
}

# Function to check if a port is in use
check_port() {
    lsof -i :$1 >/dev/null 2>&1
    return $?
}

# Function to kill process on port
kill_port() {
    local port=$1
    print_warning "Killing process on port $port..."
    lsof -ti :$port | xargs kill -9 2>/dev/null || true
}

# Function to cleanup on exit
cleanup() {
    echo -e "\n${YELLOW}Stopping all services...${NC}"
    
    # Kill backend
    if [ -f "$BACKEND_PID_FILE" ]; then
        kill $(cat "$BACKEND_PID_FILE") 2>/dev/null || true
        rm "$BACKEND_PID_FILE"
    fi
    kill_port 5000
    kill_port 5001
    
    # Kill AI engine
    if [ -f "$AI_ENGINE_PID_FILE" ]; then
        kill $(cat "$AI_ENGINE_PID_FILE") 2>/dev/null || true
        rm "$AI_ENGINE_PID_FILE"
    fi
    kill_port 8000
    
    # Kill admin dashboard
    if [ -f "$ADMIN_PID_FILE" ]; then
        kill $(cat "$ADMIN_PID_FILE") 2>/dev/null || true
        rm "$ADMIN_PID_FILE"
    fi
    kill_port 3001
    
    print_success "All services stopped"
    exit 0
}

# Trap Ctrl+C and cleanup
trap cleanup INT TERM

echo -e "${CYAN}========================================${NC}"
echo -e "${CYAN}EduTech AI - Local Development${NC}"
echo -e "${CYAN}========================================${NC}\n"

# Check if .env files exist
print_header "Checking environment files..."

if [ ! -f "$PROJECT_ROOT/backend/.env" ]; then
    print_error "backend/.env not found"
    print_info "Run: cp backend/.env.example backend/.env"
    exit 1
fi

if [ ! -f "$PROJECT_ROOT/ai-engine/.env" ]; then
    print_error "ai-engine/.env not found"
    print_info "Run: cp ai-engine/.env.example ai-engine/.env"
    exit 1
fi

print_success "Environment files found\n"

# Check if ports are available
print_header "Checking ports..."

if check_port 5000; then
    print_warning "Port 5000 (Backend) is in use"
    kill_port 5000
fi

if check_port 5001; then
    print_warning "Port 5001 (Socket.IO) is in use"
    kill_port 5001
fi

if check_port 8000; then
    print_warning "Port 8000 (AI Engine) is in use"
    kill_port 8000
fi

if check_port 3001; then
    print_warning "Port 3001 (Admin Dashboard) is in use"
    kill_port 3001
fi

print_success "Ports are available\n"

# Start Backend Service
print_header "[1/3] Starting Backend Service..."
cd "$PROJECT_ROOT/backend"

if [ ! -d "node_modules" ]; then
    print_info "Installing backend dependencies..."
    npm install
fi

print_info "Starting backend on port 5000..."
npm run dev > "$PROJECT_ROOT/logs/backend.log" 2>&1 &
BACKEND_PID=$!
echo $BACKEND_PID > "$BACKEND_PID_FILE"
print_success "Backend started (PID: $BACKEND_PID)"

# Wait for backend to start
sleep 3

# Start AI Engine
print_header "\n[2/3] Starting AI Engine..."
cd "$PROJECT_ROOT/ai-engine"

# Check if virtual environment exists
if [ ! -d "venv" ]; then
    print_info "Creating Python virtual environment..."
    python3 -m venv venv
fi

# Activate virtual environment
source venv/bin/activate

# Install dependencies if needed
if [ ! -f "venv/installed" ]; then
    print_info "Installing AI engine dependencies..."
    pip install --upgrade pip
    pip install -r requirements.txt
    touch venv/installed
fi

print_info "Starting AI engine on port 8000..."
python main.py > "$PROJECT_ROOT/logs/ai-engine.log" 2>&1 &
AI_ENGINE_PID=$!
echo $AI_ENGINE_PID > "$AI_ENGINE_PID_FILE"
print_success "AI Engine started (PID: $AI_ENGINE_PID)"

# Deactivate virtual environment
deactivate

# Wait for AI engine to start
sleep 3

# Start Admin Dashboard
print_header "\n[3/3] Starting Admin Dashboard..."
cd "$PROJECT_ROOT/admin-dashboard"

if [ ! -d "node_modules" ]; then
    print_info "Installing admin dashboard dependencies..."
    npm install
fi

print_info "Starting admin dashboard on port 3001..."
npm run dev > "$PROJECT_ROOT/logs/admin-dashboard.log" 2>&1 &
ADMIN_PID=$!
echo $ADMIN_PID > "$ADMIN_PID_FILE"
print_success "Admin Dashboard started (PID: $ADMIN_PID)"

# Wait for services to be ready
sleep 5

# Print summary
echo -e "\n${GREEN}========================================${NC}"
echo -e "${GREEN}All Services Started Successfully!${NC}"
echo -e "${GREEN}========================================${NC}\n"

print_info "Service URLs:"
echo -e "  ${CYAN}Backend API:${NC}       http://localhost:5000"
echo -e "  ${CYAN}Backend Health:${NC}    http://localhost:5000/health"
echo -e "  ${CYAN}AI Engine API:${NC}     http://localhost:8000"
echo -e "  ${CYAN}AI Engine Health:${NC}  http://localhost:8000/health"
echo -e "  ${CYAN}AI Engine Docs:${NC}    http://localhost:8000/docs"
echo -e "  ${CYAN}Admin Dashboard:${NC}   http://localhost:3001"
echo -e "  ${CYAN}Socket.IO:${NC}         http://localhost:5001"

echo -e "\n${YELLOW}Logs:${NC}"
echo -e "  Backend:         tail -f $PROJECT_ROOT/logs/backend.log"
echo -e "  AI Engine:       tail -f $PROJECT_ROOT/logs/ai-engine.log"
echo -e "  Admin Dashboard: tail -f $PROJECT_ROOT/logs/admin-dashboard.log"

echo -e "\n${YELLOW}Press Ctrl+C to stop all services${NC}\n"

# Health check
print_header "Running health checks..."

sleep 2

# Check backend health
if curl -s http://localhost:5000/health >/dev/null 2>&1; then
    print_success "Backend is healthy"
else
    print_warning "Backend health check failed (may still be starting)"
fi

# Check AI engine health
if curl -s http://localhost:8000/health >/dev/null 2>&1; then
    print_success "AI Engine is healthy"
else
    print_warning "AI Engine health check failed (may still be starting)"
fi

echo -e "\n"

# Keep script running
while true; do
    sleep 1
done
