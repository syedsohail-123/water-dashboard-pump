# AWS Team Dashboard

A React frontend dashboard with a Node.js/Express backend, integrated with AWS DynamoDB. Supports both **production** and **local development** environments.

## 🖥️ Local Development Setup

### 1. Clone the Repository
```bash
git clone https://github.com/Flostat/aws-team-dashboard.git
cd aws-team-dashboard

```

### 2. Install Frontend Dependencies
```bash
npm install
# or
yarn install

```
### 3. Setup Server Dependencies
```bash
cd server
npm install

```


### 4. Configure DynamoDB
You can use either **production AWS DynamoDB** or a **local DynamoDB instance**. For production, set environment variables in your `.env` file: `AWS_REGION=<your-aws-region> DYNAMODB_LOCAL_ENDPOINT=` (leave empty for prod). For local development, make sure **Docker** is installed and running, then start the local DynamoDB container by running `cd server && docker-compose up`.
#### Use Production aws DynamoDB 
```bash
set environment variables in your `.env` file: 
AWS_REGION=<your-aws-region>
DYNAMODB_LOCAL_ENDPOINT= <production-dynamodb-endpoint>
    
    or
make sure the docker is installed and running
then in ``server`` folder 
run -> docker-compose up 

```
### 5. Run the Backend Server
```bash
cd server
npm run start

```
### 6. Run the Frontend 
```bash
cd ..
npm run start

```
# water-dashboard-pump
