import requests

# Test CORS preflight
url = "http://127.0.0.1:8000/auth/register"
headers = {
    "Origin": "http://localhost:5173",
    "Access-Control-Request-Method": "POST",
    "Access-Control-Request-Headers": "Content-Type",
}

# OPTIONS request
response = requests.options(url, headers=headers)
print("OPTIONS Status:", response.status_code)
print("OPTIONS Headers:")
for key, value in response.headers.items():
    if key.startswith("Access-Control"):
        print(f"  {key}: {value}")

# POST request
data = {
    "email": "test@example.com",
    "password": "test123",
    "nickname": "Test User"
}
response = requests.post(url, json=data)
print("\nPOST Status:", response.status_code)
print("POST Response:", response.text)