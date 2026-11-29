# RecurringFlex Frontend (React + Vite)

## Run
1. Start the services in `../backend` in this order: MySQL -> eureka-server (8761) -> user, subscription, payment services -> api-gateway (8081).
2. From this `frontend` folder:
   npm install
   npm run dev
3. Open http://localhost:3000  (port 3000 is required: the gateway CORS allows only this origin by default)

The gateway URL is set in `.env` (`VITE_API_URL=http://localhost:8081`).

## Make an admin
Register normally (creates CUSTOMER), then in MySQL:
  UPDATE recurringflex_user_db.users SET role='ADMIN' WHERE email='you@example.com';
Log out and log in again.

## Load-balancing demo
Run a 2nd instance of subscription-service on another port (VM argument: -Dserver.port=8085).
Both appear in Eureka (http://localhost:8761); the gateway (lb://SUBSCRIPTION-SERVICE) round-robins requests between them.
Reload Plans / Subscriptions a few times and watch each instance's console log.

## Project layout

- `frontend/` contains the React/Vite web application.
- `backend/` contains the backend service workspace and startup documentation.
