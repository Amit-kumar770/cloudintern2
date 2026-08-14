import boto3
from botocore.exceptions import ClientError


AWS_REGION = "ap-south-1"
TABLE_NAME = "StudentData"


dynamodb = boto3.resource(
    "dynamodb",
    region_name=AWS_REGION
)


def create_table_if_not_exists(table_name):
    try:
        table = dynamodb.Table(table_name)
        table.load()

        print(f"DynamoDB table '{table_name}' already exists.")

    except ClientError as error:

        if error.response["Error"]["Code"] == "ResourceNotFoundException":

            print(f"Table '{table_name}' not found.")

        else:
            raise


def put_student(student):
    table = dynamodb.Table(TABLE_NAME)

    table.put_item(
        Item={
            "student_id": int(student["student_id"]),
            "name": student["name"],
            "email": student["email"],
            "phone": student["phone"]
        }
    )

    print("Student saved successfully!")


def get_all_students():
    table = dynamodb.Table(TABLE_NAME)

    response = table.scan()

    return response.get("Items", [])