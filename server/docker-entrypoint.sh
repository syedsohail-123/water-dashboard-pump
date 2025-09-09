#!/bin/bash
# wait for DynamoDB Local to start
echo "Starting DynamoDB Local..."
java -jar DynamoDBLocal.jar -sharedDb -dbPath /home/dynamodblocal/data &

# wait a few seconds for DynamoDB Local to be ready
sleep 5

# Create Users table if it doesn't exist
aws dynamodb create-table \
  --table-name Users \
  --attribute-definitions AttributeName=email,AttributeType=S \
  --key-schema AttributeName=email,KeyType=HASH \
  --provisioned-throughput ReadCapacityUnits=5,WriteCapacityUnits=5 \
  --endpoint-url http://localhost:8000 \
  --region local || echo "Users table already exists"

# Create OtpTable if it doesn't exist
aws dynamodb create-table \
  --table-name OtpTable \
  --attribute-definitions AttributeName=email,AttributeType=S \
  --key-schema AttributeName=email,KeyType=HASH \
  --provisioned-throughput ReadCapacityUnits=5,WriteCapacityUnits=5 \
  --endpoint-url http://localhost:8000 \
  --region local || echo "OtpTable already exists"

# Update time to live 
  aws dynamodb update-time-to-live ^
  --table-name OtpTable ^
  --time-to-live-specification "Enabled=true, AttributeName=expiresAt" ^
  --endpoint-url http://localhost:8000 ^
  --region local
# Keep the container running
wait