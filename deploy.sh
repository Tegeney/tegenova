#!/bin/bash

# Portfolio Website Production Deployment Script
# This script helps deploy the portfolio website to production

echo "🚀 Starting Portfolio Website Deployment..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if required tools are installed
check_dependencies() {
    print_status "Checking dependencies..."
    
    if ! command -v node &> /dev/null; then
        print_error "Node.js is not installed. Please install Node.js 16+ first."
        exit 1
    fi
    
    if ! command -v npm &> /dev/null; then
        print_error "npm is not installed. Please install npm first."
        exit 1
    fi
    
    if ! command -v docker &> /dev/null; then
        print_warning "Docker is not installed. Docker deployment will not be available."
    fi
    
    print_success "Dependencies check completed."
}

# Setup backend
setup_backend() {
    print_status "Setting up backend..."
    
    cd backend
    
    # Install dependencies
    print_status "Installing backend dependencies..."
    npm install
    
    # Create .env file if it doesn't exist
    if [ ! -f .env ]; then
        print_status "Creating .env file..."
        cp env.example .env
        print_warning "Please edit backend/.env file with your configuration before running the application."
    fi
    
    cd ..
    print_success "Backend setup completed."
}

# Setup frontend
setup_frontend() {
    print_status "Setting up frontend..."
    
    # Check if frontend dependencies need to be installed
    if [ ! -d "node_modules" ]; then
        print_status "Installing frontend dependencies..."
        npm install
    fi
    
    print_success "Frontend setup completed."
}

# Build for production
build_production() {
    print_status "Building for production..."
    
    # Create production build directory
    mkdir -p dist
    
    # Copy frontend files
    cp -r *.html dist/
    cp -r css dist/
    cp -r js dist/
    cp -r images dist/ 2>/dev/null || true
    cp -r admin dist/
    cp -r tegene.jpg dist/ 2>/dev/null || true
    
    # Copy backend files
    cp -r backend dist/
    
    # Copy deployment files
    cp docker-compose.yml dist/ 2>/dev/null || true
    cp Dockerfile dist/ 2>/dev/null || true
    
    print_success "Production build completed."
}

# Deploy with Docker
deploy_docker() {
    print_status "Deploying with Docker..."
    
    if ! command -v docker &> /dev/null; then
        print_error "Docker is not available. Please install Docker first."
        return 1
    fi
    
    if ! command -v docker-compose &> /dev/null; then
        print_error "Docker Compose is not available. Please install Docker Compose first."
        return 1
    fi
    
    # Start services
    docker-compose up -d
    
    print_success "Docker deployment completed."
    print_status "Services are running on:"
    print_status "  - Backend API: http://localhost:5000"
    print_status "  - MongoDB: localhost:27017"
    print_status "  - Frontend: Open index.html in your browser"
}

# Deploy to VPS
deploy_vps() {
    print_status "Deploying to VPS..."
    
    read -p "Enter your VPS IP address: " VPS_IP
    read -p "Enter your VPS username: " VPS_USER
    read -p "Enter the deployment path on VPS: " DEPLOY_PATH
    
    print_status "Uploading files to VPS..."
    rsync -avz --exclude node_modules --exclude .git dist/ $VPS_USER@$VPS_IP:$DEPLOY_PATH/
    
    print_status "Installing dependencies on VPS..."
    ssh $VPS_USER@$VPS_IP "cd $DEPLOY_PATH/backend && npm install --production"
    
    print_status "Starting services on VPS..."
    ssh $VPS_USER@$VPS_IP "cd $DEPLOY_PATH && pm2 start backend/server.js --name portfolio-api"
    
    print_success "VPS deployment completed."
}

# Deploy to Heroku
deploy_heroku() {
    print_status "Deploying to Heroku..."
    
    if ! command -v heroku &> /dev/null; then
        print_error "Heroku CLI is not installed. Please install it first."
        return 1
    fi
    
    # Create Heroku apps
    print_status "Creating Heroku apps..."
    heroku create portfolio-backend-api
    heroku create portfolio-frontend
    
    # Add MongoDB addon
    print_status "Adding MongoDB addon..."
    heroku addons:create mongolab:sandbox --app portfolio-backend-api
    
    # Deploy backend
    print_status "Deploying backend..."
    cd backend
    git init
    git add .
    git commit -m "Initial backend deployment"
    git push heroku main
    
    # Deploy frontend
    print_status "Deploying frontend..."
    cd ..
    git init
    git add .
    git commit -m "Initial frontend deployment"
    git push heroku main
    
    print_success "Heroku deployment completed."
}

# Main deployment menu
main() {
    echo "Portfolio Website Deployment Script"
    echo "=================================="
    echo ""
    echo "Choose deployment method:"
    echo "1) Local development setup"
    echo "2) Docker deployment"
    echo "3) VPS deployment"
    echo "4) Heroku deployment"
    echo "5) Build for production only"
    echo ""
    
    read -p "Enter your choice (1-5): " choice
    
    case $choice in
        1)
            check_dependencies
            setup_backend
            setup_frontend
            print_success "Local development setup completed!"
            print_status "To start the backend: cd backend && npm run dev"
            print_status "To view the frontend: open index.html in your browser"
            ;;
        2)
            check_dependencies
            setup_backend
            build_production
            deploy_docker
            ;;
        3)
            check_dependencies
            setup_backend
            build_production
            deploy_vps
            ;;
        4)
            check_dependencies
            setup_backend
            deploy_heroku
            ;;
        5)
            check_dependencies
            setup_backend
            build_production
            print_success "Production build completed in dist/ directory"
            ;;
        *)
            print_error "Invalid choice. Please run the script again."
            exit 1
            ;;
    esac
}

# Run main function
main
