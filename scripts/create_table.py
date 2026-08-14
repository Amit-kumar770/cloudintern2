"""Create the DynamoDB table used by the app.

Usage:
  python scripts/create_table.py

This script uses the normal boto3 credential resolution chain (env vars, ~/.aws/credentials,
EC2/ECS/IAM role). Do NOT hardcode secrets in this file.
"""
import os
import sys
import time
import boto3
from botocore.exceptions import ClientError


def main():
    table_name = os.getenv("STUDENT_TABLE", "StudentData")
    region = os.getenv("AWS_REGION", "us-east-1")

    dynamodb = boto3.client("dynamodb", region_name=region)

    try:
        resp = dynamodb.describe_table(TableName=table_name)
        print(f"Table '{table_name}' already exists (status: {resp['Table']['TableStatus']}).")
        return 0
    except ClientError as e:
        if e.response.get('Error', {}).get('Code') != 'ResourceNotFoundException':
            print("Error checking table:", e)
            return 2

    print(f"Creating table '{table_name}' in {region}...")
    try:
        dynamodb.create_table(
            TableName=table_name,
            KeySchema=[{"AttributeName": "student_id", "KeyType": "HASH"}],
            AttributeDefinitions=[{"AttributeName": "student_id", "AttributeType": "S"}],
            BillingMode="PAY_PER_REQUEST",
        )
    except ClientError as e:
        print("Failed to create table:", e)
        return 3

    # wait for table to become ACTIVE
    waiter = dynamodb.get_waiter('table_exists')
    try:
        waiter.wait(TableName=table_name)
        print(f"Table '{table_name}' is now active.")
    except Exception as e:
        print("Timed out waiting for table to become active:", e)
        return 4

    return 0


if __name__ == '__main__':
    sys.exit(main())
