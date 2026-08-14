Student Webpage → FastAPI → Boto3 → DynamoDB

Setup
- Install dependencies: `pip install -r requirements.txt`
- Configure AWS credentials (environment vars or AWS CLI): `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `AWS_REGION` (optional)
- Optionally set `STUDENT_TABLE` env var to change table name (default: StudentData)

Run
```bash
uvicorn app.main:app --reload
```

The UI is served at `http://127.0.0.1:8000/` and provides a simple form to add students and list them from DynamoDB.

Create the DynamoDB table
-------------------------
You can create the `StudentData` table using the included script. The script uses boto3 and your normal AWS credential chain.

```bash
# (Windows PowerShell)
python scripts/create_table.py
```

Or with the AWS CLI:

```bash
aws dynamodb create-table \
	--table-name StudentData \
	--attribute-definitions AttributeName=student_id,AttributeType=S \
	--key-schema AttributeName=student_id,KeyType=HASH \
	--billing-mode PAY_PER_REQUEST
```

Ensure credentials are configured via environment variables, `~/.aws/credentials`, or an instance role.

# Cloud User System

This project demonstrates a simple login and registration flow with validation and duplicate checking before saving data to a cloud-style database.

## Features

- User registration form
- Input validation
- Duplicate email/name detection
- Login form
- Local storage used as a simple cloud database simulation

## Run the app

Open `index.html` in a browser.

## Flow

User -> Login/Register -> Enter Data -> Validation -> Duplicate Check -> Reject or Save -> Cloud Database

## Files

- `index.html` — page layout
- `style.css` — styling
- `script.js` — validation and logic
