package com.gopalganjtutorpoint.api.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import java.util.List;
import java.util.Map;

@Service
public class NotificationService {

    private static final Logger log = LoggerFactory.getLogger(NotificationService.class);

    private final RestClient restClient;

    @Value("${app.alerts.owner-email:}")
    private String ownerEmail;

    @Value("${app.alerts.brevo.api-key:}")
    private String brevoApiKey;

    @Value("${app.alerts.brevo.sender-email:}")
    private String brevoSenderEmail;

    @Value("${app.alerts.telegram.bot-token:}")
    private String telegramBotToken;

    @Value("${app.alerts.telegram.chat-id:}")
    private String telegramChatId;

    public NotificationService() {
        this.restClient = RestClient.create();
    }

    public void notifyOwner(String subject, String messageBody) {
        log.info("[OWNER ALERT] {} -> {}", subject, messageBody);
        sendTelegramAlert(subject + "\n" + messageBody);
        sendBrevoEmailAlert(subject, messageBody);
    }

    private void sendTelegramAlert(String text) {
        if (telegramBotToken == null || telegramBotToken.isBlank()
                || telegramChatId == null || telegramChatId.isBlank()) {
            return;
        }
        try {
            String url = "https://api.telegram.org/bot" + telegramBotToken + "/sendMessage";
            restClient.post()
                    .uri(url)
                    .body(Map.of("chat_id", telegramChatId, "text", text))
                    .retrieve()
                    .toBodilessEntity();
        } catch (Exception ex) {
            log.warn("Failed to send Telegram alert: {}", ex.getMessage());
        }
    }

    private void sendBrevoEmailAlert(String subject, String body) {
        sendEmailTo(ownerEmail, subject, body);
    }

    public void sendEmailTo(String recipientEmail, String subject, String body) {
        if (brevoApiKey == null || brevoApiKey.isBlank()
                || recipientEmail == null || recipientEmail.isBlank()) {
            return;
        }
        String sender = (brevoSenderEmail != null && !brevoSenderEmail.isBlank())
                ? brevoSenderEmail
                : ownerEmail;
        try {
            Map<String, Object> payload = Map.of(
                    "sender", Map.of("name", "Perfect House of Learning", "email", sender),
                    "to", List.of(Map.of("email", recipientEmail)),
                    "subject", "[Perfect House of Learning] " + subject,
                    "textContent", body);
            restClient.post()
                    .uri("https://api.brevo.com/v3/smtp/email")
                    .header("api-key", brevoApiKey)
                    .header("Content-Type", "application/json")
                    .body(payload)
                    .retrieve()
                    .toBodilessEntity();
            log.info("Email alert sent via Brevo to {}", recipientEmail);
        } catch (Exception ex) {
            log.warn("Failed to send Brevo email alert: {}", ex.getMessage());
        }
    }
}
