# API Testing Commands

## Health Check
```bash
curl http://localhost:3000/api/health
```

## Get All Passwords
```bash
curl http://localhost:3000/api/passwords
```

## Create a New Password
```bash
curl -X POST http://localhost:3000/api/passwords ^
  -H "Content-Type: application/json" ^
  -d "{\"title\":\"Gmail Account\",\"website\":\"https://gmail.com\",\"username\":\"test@gmail.com\",\"password\":\"mySecurePassword123\",\"category\":\"Email\"}"
```

## Get Single Password (replace ID with actual ID from create response)
```bash
curl http://localhost:3000/api/passwords/[PASSWORD_ID]
```

## Update Password (replace ID with actual ID)
```bash
curl -X PUT http://localhost:3000/api/passwords/[PASSWORD_ID] ^
  -H "Content-Type: application/json" ^
  -d "{\"title\":\"Updated Gmail Account\",\"notes\":\"Updated notes\"}"
```

## Delete Password (replace ID with actual ID)
```bash
curl -X DELETE http://localhost:3000/api/passwords/[PASSWORD_ID]
```

## Search Passwords
```bash
curl "http://localhost:3000/api/passwords?search=gmail"
```

## Filter by Category
```bash
curl "http://localhost:3000/api/passwords?category=Email"
```

## Toggle Favorite (replace ID with actual ID)
```bash
curl -X PATCH http://localhost:3000/api/passwords/[PASSWORD_ID]/favorite
```
