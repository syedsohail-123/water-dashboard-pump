import {
  GetCommand,
  PutCommand,
  UpdateCommand,
  DeleteCommand,
  ScanCommand,
  QueryCommand,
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
  const deleteByTokenOrDeviceId = async (id) => {
  // Scan to find matching items
  const result = await client.send(
    new ScanCommand({
      TableName: tableName,
      FilterExpression: "#tid = :val OR #did = :val",
      ExpressionAttributeNames: {
        "#tid": "token_id",
        "#did": "device_id",
      },
      ExpressionAttributeValues: {
        ":val": id,
      },
    })
  );

  if (!result.Items || result.Items.length === 0) {
    return false; // nothing found
  }
  console.log("Cr: ",result.Items)
  // Delete each matching item using token_id (PK)
  for (const item of result.Items) {
    await client.send(
      new DeleteCommand({
        TableName: tableName,
        Key: { token_id: item.token_id },
      })
    );
  }

  return true;
};

  const getAll = async () => {
    const result = await client.send(new ScanCommand({ TableName: tableName }));
    return result.Items;
  };

   /**
   * Get all items where a given field matches a value.
   * Uses Query if possible (field is part of key schema), otherwise Scan + Filter.
   */
  const getByField = async (fieldName, value) => {
    try {
      // Try query first
      const result = await client.send(
        new QueryCommand({
          TableName: tableName,
          IndexName: undefined, // set a GSI name here if using one
          KeyConditionExpression: "#field = :val",
          ExpressionAttributeNames: { "#field": fieldName },
          ExpressionAttributeValues: { ":val": value },
        })
      );
      return result.Items;
    } catch (err) {
      // Fallback to scan + filter
      const result = await client.send(
        new ScanCommand({
          TableName: tableName,
          FilterExpression: "#field = :val",
          ExpressionAttributeNames: { "#field": fieldName },
          ExpressionAttributeValues: { ":val": value },
        })
      );
      return result.Items;
    }
  };

  /**
 * Get all items where given fields match values.
 * Uses Query if possible (when fields match key schema), otherwise Scan + Filter.
 *
 * @param {Object} fieldValues - key-value pairs of fields and values
 */
const getByFields = async (fieldValues) => {
  try {
    // Build KeyConditionExpression (only works if fields match a key or GSI)
    const expressions = [];
    const ExpressionAttributeNames = {};
    const ExpressionAttributeValues = {};

    Object.entries(fieldValues).forEach(([field, value], i) => {
      const nameKey = `#f${i}`;
      const valueKey = `:v${i}`;
      ExpressionAttributeNames[nameKey] = field;
      ExpressionAttributeValues[valueKey] = value;
      expressions.push(`${nameKey} = ${valueKey}`);
    });

    const KeyConditionExpression = expressions.join(" AND ");

    // Try query
    const result = await client.send(
      new QueryCommand({
        TableName: tableName,
        IndexName: undefined, // set if using a GSI
        KeyConditionExpression,
        ExpressionAttributeNames,
        ExpressionAttributeValues,
      })
    );
    return result.Items;
  } catch (err) {
    // Fallback to Scan + Filter
    const filterExpressions = [];
    const ExpressionAttributeNames = {};
    const ExpressionAttributeValues = {};

    Object.entries(fieldValues).forEach(([field, value], i) => {
      const nameKey = `#f${i}`;
      const valueKey = `:v${i}`;
      ExpressionAttributeNames[nameKey] = field;
      ExpressionAttributeValues[valueKey] = value;
      filterExpressions.push(`${nameKey} = ${valueKey}`);
    });

    const FilterExpression = filterExpressions.join(" AND ");

    const result = await client.send(
      new ScanCommand({
        TableName: tableName,
        FilterExpression,
        ExpressionAttributeNames,
        ExpressionAttributeValues,
      })
    );
    return result.Items;
  }
};

  return { getById,deleteByTokenOrDeviceId, create, update,getByField,getByFields, remove, getAll };
};
