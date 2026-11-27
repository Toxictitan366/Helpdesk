# Campus Helpdesk

Full stack ticketing app: React (Vite), Node.js, Express, MongoDB, JWT and role-based access.

## Roles
| Action | Student | Staff | Admin |
|---|---|---|---|
| Raise tickets | yes | yes | yes |
| View and comment | own only | all | all |
| Change status | no | yes | yes |
| Delete tickets | no | no | yes |
| Manage user roles | no | no | yes |

## Run locally
Needs Node.js 20+ and MongoDB (local or Atlas).

    cd server
    cp .env.example .env     # then edit the values
    npm install
    npm run seed             # creates the admin
    npm run dev

In a second terminal:

    cd client
    cp .env.example .env
    npm install
    npm run dev              # http://localhost:5173

## API
| Method | Route | Access |
|---|---|---|
| POST | /api/auth/register, /api/auth/login | public |
| GET | /api/auth/me | logged in |
| GET, POST | /api/tickets | logged in |
| POST | /api/tickets/:id/comments | owner, staff, admin |
| PATCH | /api/tickets/:id/status | staff, admin |
| DELETE | /api/tickets/:id | admin |
| GET | /api/users | admin |
| PATCH | /api/users/:id/role | admin |

## Architecture
React calls the REST API with a Bearer token. Express middleware verifies the JWT,
loads the user, checks the role, and Mongoose reads or writes MongoDB.
Passwords are hashed with bcrypt.

## Test checklist
- [ ] Register and log in; wrong password is rejected
- [ ] Student cannot see another student's tickets
- [ ] Student gets 403 on status change and /api/users
- [ ] Staff can change status; admin can delete and change roles
- [ ] Refreshing the page keeps you logged in

`npm test` in `server` covers the permission helpers only.

## Deploy (Render + Vercel + MongoDB Atlas)
1. Create an Atlas cluster, allow your backend to connect, copy the connection string.
2. Render web service: root `server`, build `npm install`, start `npm start`.
   Set MONGO_URI, JWT_SECRET, CLIENT_URL (the frontend URL, no trailing slash).
3. Vercel project: root `client`; set VITE_API_URL to `https://<backend>/api`.
4. Run `npm run seed` locally with MONGO_URI pointed at Atlas.

## Possible improvements
Pagination, search, login rate limiting, ticket assignment, API tests.
