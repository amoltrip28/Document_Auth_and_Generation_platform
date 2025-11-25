import requests
import sys

BASE_URL = "http://127.0.0.1:8000"
EMAIL = "project_user@example.com"
PASSWORD = "password123"

def get_auth_token():
    # Register
    requests.post(f"{BASE_URL}/auth/register", json={"email": EMAIL, "password": PASSWORD})
    # Login
    response = requests.post(f"{BASE_URL}/auth/token", data={"username": EMAIL, "password": PASSWORD})
    if response.status_code == 200:
        return response.json()["access_token"]
    print(f"Login failed: {response.text}")
    return None

def test_projects(token):
    headers = {"Authorization": f"Bearer {token}"}
    
    # 1. Create Project
    project_data = {
        "title": "Test Project",
        "document_type": "docx",
        "main_topic": "Testing API"
    }
    response = requests.post(f"{BASE_URL}/projects/", json=project_data, headers=headers)
    if response.status_code != 200:
        print(f"Create Project Failed: {response.text}")
        return False
    project_id = response.json()["id"]
    print(f"Project Created: ID {project_id}")

    # 2. List Projects
    response = requests.get(f"{BASE_URL}/projects/", headers=headers)
    projects = response.json()
    if not any(p["id"] == project_id for p in projects):
        print("Project not found in list")
        return False
    print("List Projects: SUCCESS")

    # 3. Add Section
    section_data = {
        "section_title": "Introduction",
        "order_index": 1
    }
    response = requests.post(f"{BASE_URL}/projects/{project_id}/sections", json=section_data, headers=headers)
    if response.status_code != 200:
        print(f"Create Section Failed: {response.text}")
        return False
    print("Section Added: SUCCESS")

    # 4. Get Sections
    response = requests.get(f"{BASE_URL}/projects/{project_id}/sections", headers=headers)
    sections = response.json()
    if not any(s["section_title"] == "Introduction" for s in sections):
        print("Section not found in list")
        return False
    print("Get Sections: SUCCESS")
    
    return True

if __name__ == "__main__":
    token = get_auth_token()
    if token and test_projects(token):
        print("All Project Tests Passed")
        sys.exit(0)
    else:
        sys.exit(1)
