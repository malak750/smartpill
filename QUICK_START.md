# 🚀 SmartPill Quick Start Guide

## Prerequisites (One-Time Setup)

### 1. Get OpenAI API Key
1. Visit https://platform.openai.com
2. Sign up or log in
3. Go to API Keys section
4. Create a new API key
5. Copy and save it somewhere safe

### 2. Set Environment Variable
```bash
# Add this to your ~/.bashrc or ~/.zshrc (permanent) or run it before starting:
export OPENAI_API_KEY="sk-abcdef1234567890abcdef1234567890abcdef12"
```

## Running the Project (Every Time)

### Terminal 1: Start Backend
```bash
cd /home/yosr/IOTproject/smartpill/smartpill-backend/smartpill-backend
./mvnw spring-boot:run
```
✅ Backend will start on http://localhost:8080

### Terminal 2: Start Frontend
```bash
cd /home/yosr/IOTproject/smartpill/smartpill-frontend
npx expo start --web
```
✅ Frontend will start on http://localhost:8082

## Using the ChatBot

1. Open http://localhost:8082 in your browser
2. Scroll to the bottom-right and click the **💬** chat bubble
3. Type your message and press Send
4. AI assistant will respond

## Troubleshooting

### Error: "Failed to get response from ChatBot"
**Solution**: Check your OpenAI API key
- Verify the key is correct: https://platform.openai.com/api-keys
- Make sure it's set in environment: `echo $OPENAI_API_KEY`
- Verify account has credits/billing enabled

### Error: "Port 8080 already in use"
```bash
# Kill the existing process
pkill -f "spring-boot"
# Then restart
```

### Error: "Port 8082 already in use"
```bash
# Kill the existing process
pkill -f "expo start"
# Then restart
```

## Project Structure
- **Backend**: Spring Boot API on port 8080
- **Frontend**: Expo React Native on port 8082
- **Chat API**: POST /api/chatbot/chat
- **Chat Health**: GET /api/chatbot/health

## Commands Reference
```bash
# View backend logs
tail -f /tmp/backend.log

# View frontend logs
tail -f /tmp/frontend.log

# Check if services are running
curl http://localhost:8080/api/chatbot/health
curl http://localhost:8082

# Stop all services
pkill -f "spring-boot"
pkill -f "expo"
```

---
**Tip**: Keep this guide open for next time! 📌
