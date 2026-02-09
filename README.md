# 📨 Multi-Channel Notification System

A robust, scalable, and event-driven notification service built with **Node.js**, **released under the MIT license**.
This system handles notification dispatch across multiple channels (**Email**, **SMS**, **In-App**, **Push**) using efficient background queues and real-time websockets.

## 🚀 Features

-   **Multi-Channel Support**:
    -   📧 **Email**: Integrated with **Brevo** (formerly Sendinblue) & Nodemailer.
    -   📱 **SMS**: Transactional SMS support via **Brevo**.
    -   🔔 **In-App**: Real-time notifications using **Socket.io**.
    -   📲 **Push**: (Architecture ready for Firebase/FCM).
-   **Event-Driven Architecture**: Decoupled services using **BullMQ** (Redis-based message queues).
-   **User Preferences**: Users can toggle specific channels or mute notifications entirely.
-   **Rate Limiting**: Built-in API protection.
-   **Swagger Documentation**: Interactive API testing UI.
-   **Scalable**: Designed for horizontal scaling with separate worker processes.
-   **Reliable**: Automatic retries for failed jobs and Keep-Alive service for database connections.

## 🛠️ Tech Stack

-   **Runtime**: Node.js & TypeScript
-   **Framework**: Express.js
-   **Database**: MongoDB (User Preferences)
-   **Queue**: BullMQ & Redis
-   **Real-time**: Socket.io
-   **Providers**: Brevo (Email/SMS)
-   **Tools**: Swagger UI, Winston (Logging), Dotenv

## 📋 Prerequisites

-   **Node.js** (v16+)
-   **Redis** (Local or Cloud) - *Required for Queues*
-   **MongoDB** (Local or Atlas) - *Required for Preferences*
-   **Brevo Account** (Optional, for sending real Email/SMS)

## ⚙️ Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/your-username/notification-system.git
    cd notification-system
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Configure Environment**
    Create a `.env` file in the root directory:
    ```env
    PORT=3000
    NODE_ENV=development

    # Redis (BullMQ)
    # Use REDIS_URL for cloud, or individual vars for local
    REDIS_URL=redis://localhost:6379 

    # MongoDB
    MONGO_URI=mongodb://localhost:27017/notification-system

    # Email & SMS (Brevo)
    SMTP_HOST=smtp-relay.brevo.com
    SMTP_PORT=587
    SMTP_USER=your-brevo-email
    SMTP_PASS=your-smtp-key
    SMTP_FROM=no-reply@yourdomain.com
    BREVO_API_KEY=your-brevo-api-key
    ```

4.  **Run the Server**
    ```bash
    # Development
    npm run dev

    # Production Build
    npm run build
    npm start
    ```

## 📖 API Documentation

The API includes a full **Swagger UI**.
Start the server and visit:
👉 **[http://localhost:3000/api-docs](http://localhost:3000/api-docs)**

### Key Endpoints

-   `POST /api/send-notification`: Queue a notification.
    ```json
    {
      "type": "email",
      "userId": "user123",
      "data": { "to": "test@test.com", "subject": "Hi", "text": "Hello world" }
    }
    ```
-   `POST /api/preferences`: Update user channel settings.
-   `GET /api/status`: Check system health.

## 🧪 Testing In-App Notifications

1.  Open `client/index.html` in your browser.
2.  Enter a `userId` and connect.
3.  Send a notification via API with `type: "in-app"`.
4.  Watch it appear instantly!

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.
