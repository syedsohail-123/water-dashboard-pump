import {
  GetCommand,
  PutCommand,
  UpdateCommand,
  DeleteCommand,
  ScanCommand,
} from "@aws-sdk/lib-dynamodb";

export const createRepository = (tableName, client) => {
  const getById = async (key) => {
    const result = await client.send(
      new GetCommand({ TableName: tableName, Key: key })
    );
    return result.Item;
  };

  const create = async (item) => {
    await client.send(
      new PutCommand({ TableName: tableName, Item: item })
    );
    return item;
  };

  const update = async (key, updates) => {
    const updateExpression =
      "SET " +
      Object.keys(updates)
        .map((k, i) => `#${k} = :val${i}`)
        .join(", ");

    const expressionAttributeNames = Object.fromEntries(
      Object.keys(updates).map((k) => [`#${k}`, k])
    );
    const expressionAttributeValues = Object.fromEntries(
      Object.values(updates).map((v, i) => [`:val${i}`, v])
    );

    const result = await client.send(
      new UpdateCommand({
        TableName: tableName,
        Key: key,
        UpdateExpression: updateExpression,
        ExpressionAttributeNames: expressionAttributeNames,
        ExpressionAttributeValues: expressionAttributeValues,
        ReturnValues: "ALL_NEW",
      })
    );
    return result.Attributes;
  };

  const remove = async (key) => {
    await client.send(
      new DeleteCommand({ TableName: tableName, Key: key })
    );
    return true;
  };

  const getAll = async () => {
    const result = await client.send(new ScanCommand({ TableName: tableName }));
    return result.Items;
  };

  return { getById, create, update, remove, getAll };
};
