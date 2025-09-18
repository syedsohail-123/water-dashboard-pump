#!/bin/bash
set -e

echo "Starting DynamoDB Local..."

# Ensure the data directory exists
mkdir -p /home/dynamodblocal/data

# Start DynamoDB Local in background
java -jar DynamoDBLocal.jar -sharedDb -dbPath /home/dynamodblocal/data &

# Wait a few seconds for DynamoDB Local to be ready
sleep 5

# Check AWS CLI version
aws --version

# AWS CLI command wrapper for local DynamoDB
AWS="aws --endpoint-url http://localhost:8000 --region $AWS_DEFAULT_REGION"

echo "command set"
# Create Users table if it doesn't exist
if ! $AWS dynamodb describe-table --table-name Users >/dev/null 2>&1; then
  echo "Creating Users table..."
  $AWS dynamodb create-table \
    --table-name Users \
    --attribute-definitions AttributeName=email,AttributeType=S \
    --key-schema AttributeName=email,KeyType=HASH \
    --billing-mode PAY_PER_REQUEST
else
  echo "Users table already exists"
fi

echo "Only one command"
# Create OtpTable if it doesn't exist
if ! $AWS dynamodb describe-table --table-name OtpTable >/dev/null 2>&1; then
  echo "Creating OtpTable..."
  $AWS dynamodb create-table \
    --table-name OtpTable \
    --attribute-definitions AttributeName=email,AttributeType=S \
    --key-schema AttributeName=email,KeyType=HASH \
    --billing-mode PAY_PER_REQUEST
else
  echo "OtpTable already exists"
fi

# Enable TTL on OtpTable
echo "Enabling TTL on OtpTable..."

$AWS dynamodb update-time-to-live \
  --table-name OtpTable \
  --time-to-live-specification "Enabled=true, AttributeName=expiresAt" \
  || echo "TTL already enabled or update failed"

if ! $AWS dynamodb describe-table --table-name UserOrgRole >/dev/null 2>&1; then 
  echo "Creating UserOrgRole..."
  $AWS dynamodb create-table \
      --table-name UserOrgRole \
      --attribute-definitions AttributeName=email,AttributeType=S \
                              AttributeName=org_id,AttributeType=S \
      --key-schema AttributeName=email,KeyType=HASH  \
                   AttributeName=org_id,KeyType=RANGE \
      --provisioned-throughput ReadCapacityUnits=5,WriteCapacityUnits=5
else
  echo "UserOrgRole table already exists"
fi

if ! $AWS dynamodb describe-table --table-name OrgTable >/dev/null 2>&1; then
  echo "Creating OrgTable..."
  $AWS dynamodb create-table \
      --table-name OrgTable \
      --attribute-definitions AttributeName=org_id,AttributeType=S \
      --key-schema AttributeName=org_id,KeyType=HASH \
      --provisioned-throughput ReadCapacityUnits=5,WriteCapacityUnits=5 
else 
  echo "OrgTable table already exists"

fi

if ! $AWS dynamodb describe-table --table-name BlockTable >/dev/null 2>&1; then
  echo "Creating BlockTable..."
  $AWS dynamodb create-table \
      --table-name BlockTable \
      --attribute-definitions AttributeName=block_id,AttributeType=S \
                              AttributeName=org_id,AttributeType=S \
      --key-schema AttributeName=block_id,KeyType=HASH \
                  AttributeName=org_id,KeyType=RANGE \
      --provisioned-throughput ReadCapacityUnits=5,WriteCapacityUnits=5 
else 
  echo "BlockTable table already exists"

fi

echo "Finished shell command"

# Keep the container running
wait
