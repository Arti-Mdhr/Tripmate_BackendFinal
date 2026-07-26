// Ensures tests never depend on a real .env file or real secrets.
process.env.JWT_SECRET = "test-secret-key";
