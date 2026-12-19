package com.gopalganjtutorpoint.api.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import java.util.Map;

@Service
public class NotificationService {

    private static final Logger log = LoggerFactory.getLogger(NotificationService.class);

    private final ObjectProvider<JavaMailSender> mailSenderProvider;
    private final RestClient restClient;

    @Value("${app.alerts.owner-email:}")
    private String ownerEmail;

    @Value("${app.alerts.telegram.bot-token:}")
    private String telegramBotToken;

    @Value("${app.alerts.telegram.chat-id:}")
    private String telegramChatId;

    public NotificationService(ObjectProvider<JavaMailSender> mailSenderProvider) {
        this.mailSenderProvider = mailSenderProvider;
        this.restClient = RestClient.create();
    }

    public void notifyOwner(String subject, String messageBody) {
        log.info("[OWNER ALERT] {} -> {}", subject, messageBody);
        sendTelegramAlert(subject + "\n" + messageBody);
        sendEmailAlert(subject, messageBody);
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

    private void sendEmailAlert(String subject, String body) {
        JavaMailSender mailSender = mailSenderProvider.getIfAvailable();
        if (mailSender == null || ownerEmail == null || ownerEmail.isBlank()) {
            return;
        }
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setTo(ownerEmail);
            message.setSubject("[Gopalganj Tutor Point] " + subject);
            message.setText(body);
            mailSender.send(message);
            log.info("Email alert sent to: {}", ownerEmail);
        } catch (Exception ex) {
            log.warn("Failed to send email alert: {}", ex.getMessage());
        }
    }
}
