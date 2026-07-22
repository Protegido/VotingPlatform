# 🗳️ Voting Platform API

A secure RESTful Voting Platform built with **Node.js**, **Express.js**, **MongoDB**, and **Mongoose** using **ES Modules**. The platform allows users to register, purchase voting coins through **Paystack**, fund their wallet, vote for nominees, and manage awards and categories.

---

## 🚀 Features

### Authentication
- User Registration
- User Login
- JWT Authentication
- Role-based Authorization (Admin/User)

### Wallet
- Automatic wallet creation on user registration
- View wallet balance
- Wallet funding via Paystack
- Coin balance management

### Payment
- Initialize Paystack payment
- Verify payment
- Credit wallet after successful payment
- Store payment records

### Voting
- Vote for nominees using coins
- Automatic coin deduction
- Vote history
- Leaderboard

### Awards
- Create Awards
- Update Awards
- Delete Awards
- View Awards

### Categories
- Create Categories
- Update Categories
- Delete Categories
- View Categories

### Nominees
- Add Nominees
- Update Nominees
- Delete Nominees
- View Nominees

### Coin Packages
- Create Coin Packages
- Update Coin Packages
- Delete Coin Packages
- View Coin Packages

### Transactions
- Record wallet funding
- Record voting transactions
- View transaction history

---

# 🛠 Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs
- Axios
- Paystack API
- Multer
- Cloudinary (Optional)
- dotenv

---

# 📁 Project Structure

```
src/
│
├── config/
│      db.js
│
├── controllers/
│      auth.controller.js
│      wallet.controller.js
│      payment.controller.js
│      transaction.controller.js
│      vote.controller.js
│      category.controller.js
│      nominee.controller.js
│      award.controller.js
│      coinPackage.controller.js
│
├── middleware/
│      auth.middleware.js
│      admin.middleware.js
│      error.middleware.js
│      async.middleware.js
│      upload.middleware.js
│      validate.middleware.js
│      paystack.middleware.js
│
├── models/
│      User.js
│      Wallet.js
│      Payment.js
│      Transaction.js
│      Vote.js
│      Award.js
│      Category.js
│      Nominee.js
│      CoinPackage.js
│
├── routes/
│      auth.routes.js
│      wallet.routes.js
│      payment.routes.js
│      transaction.routes.js
│      vote.routes.js
│      award.routes.js
│      category.routes.js
│      nominee.routes.js
│      coinPackage.routes.js
│
├── services/
│      payment.service.js
│
├── utils/
│      paystack.js
│
├── app.js
└── server.js
```

---

# 📦 Installation

Clone the repository

```bash
git clone https://github.com/yourusername/voting-platform-api.git
```

Navigate into the project

```bash
cd voting-platform-api
```

Install dependencies

```bash
npm install
```

---

# ▶️ Running the Server

Development

```bash
npm run dev
```

Production

```bash
npm start
```

---

# ⚙️ Environment Variables

Create a `.env` file in the project root.

```env
PORT=5000

MONGO_URI=mongodb://localhost:27017/voting-platform

JWT_SECRET=your_jwt_secret

PAYSTACK_SECRET_KEY=your_paystack_secret

PAYSTACK_PUBLIC_KEY=your_paystack_public_key

NODE_ENV=development
```

---

# 🔑 Authentication

Protected routes require a JWT token.

```
Authorization: Bearer <your_token>
```

---

# 💰 Coin System

| Coins | Cost |
|--------|------|
| 1 Coin | ₦50 |

Coins are purchased through Paystack and credited to the user's wallet after successful payment verification.

---

# 📌 API Endpoints

## Authentication

| Method | Endpoint |
|---------|----------|
| POST | /api/auth/register |
| POST | /api/auth/login |
| GET | /api/auth/profile |
| PUT | /api/auth/profile |

---

## Wallet

| Method | Endpoint |
|---------|----------|
| GET | /api/wallet |
| GET | /api/wallet/balance |

---

## Payment

| Method | Endpoint |
|---------|----------|
| POST | /api/payment/initialize |
| GET | /api/payment/verify/:reference |
| GET | /api/payment |
| GET | /api/payment/:reference |

---

## Awards

| Method | Endpoint |
|---------|----------|
| GET | /api/awards |
| GET | /api/awards/:id |
| POST | /api/awards |
| PUT | /api/awards/:id |
| DELETE | /api/awards/:id |

---

## Categories

| Method | Endpoint |
|---------|----------|
| GET | /api/categories |
| GET | /api/categories/:id |
| POST | /api/categories |
| PUT | /api/categories/:id |
| DELETE | /api/categories/:id |

---

## Nominees

| Method | Endpoint |
|---------|----------|
| GET | /api/nominees |
| GET | /api/nominees/:id |
| POST | /api/nominees |
| PUT | /api/nominees/:id |
| DELETE | /api/nominees/:id |

---

## Coin Packages

| Method | Endpoint |
|---------|----------|
| GET | /api/coin-packages |
| GET | /api/coin-packages/:id |
| POST | /api/coin-packages |
| PUT | /api/coin-packages/:id |
| DELETE | /api/coin-packages/:id |

---

## Voting

| Method | Endpoint |
|---------|----------|
| POST | /api/votes |
| GET | /api/votes/history |
| GET | /api/votes/leaderboard |
| GET | /api/votes/nominee/:id |

---

## Transactions

| Method | Endpoint |
|---------|----------|
| GET | /api/transactions |
| GET | /api/transactions/:id |
| DELETE | /api/transactions/:id |

---

# 🔄 Payment Flow

```
User
    │
    ▼
Select Coin Package
    │
    ▼
Initialize Paystack Payment
    │
    ▼
Complete Payment
    │
    ▼
Verify Payment
    │
    ▼
Update Payment Status
    │
    ▼
Credit Wallet
    │
    ▼
Create Transaction Record
```

---

# 🔒 Security

- JWT Authentication
- Password hashing using bcryptjs
- Role-based authorization
- Input validation
- Paystack payment verification
- Duplicate payment prevention
- MongoDB validation

---

# 📈 Future Improvements

- Email verification
- Password reset
- Cloudinary image uploads
- Admin dashboard
- Payment webhook support
- Voting analytics
- Pagination and search
- Rate limiting
- API documentation with Swagger
- Unit and integration tests

---

# 👨‍💻 Author

**Ojo Mu'adh**

Backend Developer

---

# 📄 License

This project is licensed under the MIT License.
