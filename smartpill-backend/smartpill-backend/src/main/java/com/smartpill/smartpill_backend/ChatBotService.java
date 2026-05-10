package com.smartpill.smartpill_backend;

import com.theokanning.openai.completion.chat.ChatCompletionRequest;
import com.theokanning.openai.completion.chat.ChatMessage;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import com.fasterxml.jackson.databind.ObjectMapper;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
@Slf4j
public class ChatBotService {

    private final RestTemplate restTemplate;
    private final String apiKey;
    
    @Value("${openai.model}")
    private String model;

    public ChatBotService(@Value("${openai.api.key}") String apiKey) {
        this.apiKey = apiKey;
        this.restTemplate = new RestTemplate();
    }

    public String chat(String userMessage) {
        try {
            // Validate API key
            if (apiKey == null || apiKey.isEmpty() || apiKey.equals("your-openai-api-key-here")) {
                log.error("OpenAI API key is not configured");
                throw new RuntimeException("OpenAI API key is not configured. Please set OPENAI_API_KEY environment variable.");
            }

            String url = "https://api.openai.com/v1/chat/completions";
            
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            headers.setBearerAuth(apiKey);

            Map<String, Object> requestBody = new HashMap<>();
            requestBody.put("model", model);
            requestBody.put("max_tokens", 150);
            requestBody.put("temperature", 0.7);
            
            List<Map<String, String>> messages = new ArrayList<>();
            Map<String, String> message = new HashMap<>();
            message.put("role", "user");
            message.put("content", userMessage);
            messages.add(message);
            
            requestBody.put("messages", messages);

            HttpEntity<Map<String, Object>> entity = new HttpEntity<>(requestBody, headers);
            
            log.info("Sending request to OpenAI API with model: {}", model);
            Map response = restTemplate.postForObject(url, entity, Map.class);
            
            if (response != null) {
                if (response.containsKey("error")) {
                    Map errorMap = (Map) response.get("error");
                    String errorMessage = (String) errorMap.get("message");
                    log.error("OpenAI API error: {}", errorMessage);
                    throw new RuntimeException("OpenAI API error: " + errorMessage);
                }
                
                if (response.containsKey("choices")) {
                    List<Map> choices = (List<Map>) response.get("choices");
                    if (!choices.isEmpty()) {
                        Map choice = choices.get(0);
                        if (choice.containsKey("message")) {
                            Map messageMap = (Map) choice.get("message");
                            String content = (String) messageMap.get("content");
                            log.info("ChatBot response generated successfully");
                            return content;
                        }
                    }
                }
            }
            
            log.error("Invalid response format from OpenAI API");
            throw new RuntimeException("Invalid response format from OpenAI API");
        } catch (Exception e) {
            log.error("Error communicating with OpenAI: {}", e.getMessage(), e);
            throw new RuntimeException("Failed to get response from ChatBot: " + e.getMessage(), e);
        }
    }
}
