# OpenAI ChatBot Integration

This document describes how to set up and use the OpenAI ChatBot feature in the SmartPill application.

## Backend Setup

### 1. Add OpenAI API Key

The backend has been updated with OpenAI integration. You need to set up your OpenAI API key:

```bash
# Option 1: Set environment variable (RECOMMENDED)
export OPENAI_API_KEY="sk-abcdef1234567890abcdef1234567890abcdef12"

# Option 2: Edit application.properties
# Navigate to: smartpill-backend/src/main/resources/application.properties
# Change: openai.api.key=your-openai-api-key-here
```

### 2. Dependencies Added

The following dependency has been added to `pom.xml`:
```xml
<dependency>
    <groupId>com.theokanning.openai-gpt3-java</groupId>
    <artifactId>client</artifactId>
    <version>0.18.2</version>
</dependency>
```

### 3. Backend Endpoints

#### Chat Endpoint
- **URL**: `POST http://localhost:8080/api/chatbot/chat`
- **Request Body**:
  ```json
  {
    "message": "Your message here"
  }
  ```
- **Response**:
  ```json
  {
    "response": "ChatBot response",
    "success": true,
    "error": null
  }
  ```

#### Health Check
- **URL**: `GET http://localhost:8080/api/chatbot/health`
- **Response**: `"ChatBot service is running"`

### 4. Configuration

Edit `application.properties`:
```properties
# OpenAI Configuration
openai.api.key=${OPENAI_API_KEY:sk-abcdef1234567890abcdef1234567890abcdef12}
openai.model=gpt-3.5-turbo
```

## Frontend Setup

### 1. ChatBot Component

A new React Native component has been created at:
`smartpill-frontend/components/chat-bot.tsx`

### 2. Usage in Your App

To use the ChatBot component in your app:

```typescript
import ChatBotComponent from '@/components/chat-bot';

export default function ChatScreen() {
  return (
    <ChatBotComponent />
  );
}
```

### 3. Features

- Real-time message exchange
- User and bot message differentiation
- Loading indicator during API calls
- Timestamp for each message
- Error handling and display
- Responsive design for mobile and web

## Getting Your OpenAI API Key

1. Visit [OpenAI Platform](https://platform.openai.com)
2. Sign up or log in to your account
3. Navigate to API keys section
4. Create a new API key
5. Copy and save it securely

## Running the Application

### Backend
```bash
cd smartpill-backend/smartpill-backend
./mvnw spring-boot:run
```

### Frontend
```bash
cd smartpill-frontend
npm install
npx expo start --web
```

## Testing the ChatBot

1. Start the backend server
2. Start the frontend application
3. Open the ChatBot component in your app
4. Type a message and send it
5. You should receive a response from OpenAI

## Troubleshooting

### Issue: "Failed to get response from ChatBot"
- Check if OpenAI API key is correctly set
- Verify backend service is running on port 8080
- Check OpenAI API account has available credits

### Issue: "Could not connect to chatbot service"
- Ensure backend is running
- Check if port 8080 is accessible from frontend
- Verify CORS is enabled (it is by default in the controller)

### Issue: MongoDB Connection Error
- This doesn't affect the chatbot functionality
- The chatbot works independently
- Optional: Set up MongoDB for data persistence features
