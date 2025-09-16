import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient } from "@aws-sdk/lib-dynamodb";


const dbClient = new DynamoDBClient({
    region:process.env.AWS_REGION || "ap-south-1",
    endpoint:process.env.DYNAMODB_LOCAL_ENDPOINT
});

export const ddbDocClient = DynamoDBDocumentClient.from(dbClient);
