import requests
import sys

BASE_URL = "http://127.0.0.1:8000"

def test_register():
    url = f"{BASE_URL}/auth/register"
    data = {"email": "test@example.com", "password": "password123"}
    try:
        response = requests.post(url, json=data)
        if response.status_code == 200:
            print("Registration: SUCCESS")
            return True
        elif response.status_code == 400 and "Email already registered" in response.text:
            print("Registration: SUCCESS (Already registered)")
            return True
        else:
            print(f"Registration: FAILED ({response.status_code}) - {response.text}")
            return False
    except Exception as e:
        print(f"Registration: ERROR - {e}")
        return False

def test_login():
    url = f"{BASE_URL}/auth/token"
    data = {"username": "test@example.com", "password": "password123"}
    try:
        response = requests.post(url, data=data)
        if response.status_code == 200:
            print("Login: SUCCESS")
            token = response.json().get("access_token")
            print(f"Token received: {token[:10]}...")
            return True
        else:
            print(f"Login: FAILED ({response.status_code}) - {response.text}")
            return False
    except Exception as e:
        print(f"Login: ERROR - {e}")
        return False

if __name__ == "__main__":
    reg = test_register()
    log = test_login()
    if reg and log:
        sys.exit(0)
    else:
        sys.exit(1)
