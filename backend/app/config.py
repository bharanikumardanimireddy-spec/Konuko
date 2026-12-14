from pydantic_settings import BaseSettings
from typing import List


class Settings(BaseSettings):
    # App
    APP_NAME: str = "Konuko API"
    DEBUG: bool = True

    # Firebase
    FIREBASE_SERVICE_ACCOUNT_PATH: str = ""

    # GST Verification API
    GST_API_KEY: str = ""
    GST_API_URL: str = ""

    # CORS
    CORS_ORIGINS: List[str] = ["http://localhost:5173", "http://localhost:3000"]

    class Config:
        env_file = ".env"
        env_file_encoding = "utf-8"


settings = Settings()
