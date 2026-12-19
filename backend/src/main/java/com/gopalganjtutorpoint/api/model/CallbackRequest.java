package com.gopalganjtutorpoint.api.model;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "callback_requests")
public class CallbackRequest {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String parentName;

    @Column(nullable = false, length = 20)
    private String phone;

    @Column(nullable = false)
    private String preferredTimeOrNotes;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private LeadStatus status = LeadStatus.NEW;

    @Column(nullable = false, updatable = false)
    private Instant createdAt = Instant.now();

    public Long getId() {
        return id;
    }

    public String getParentName() {
        return parentName;
    }

    public void setParentName(String parentName) {
        this.parentName = parentName;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public String getPreferredTimeOrNotes() {
        return preferredTimeOrNotes;
    }

    public void setPreferredTimeOrNotes(String preferredTimeOrNotes) {
        this.preferredTimeOrNotes = preferredTimeOrNotes;
    }

    public LeadStatus getStatus() {
        return status;
    }

    public void setStatus(LeadStatus status) {
        this.status = status;
    }

    public Instant getCreatedAt() {
        return createdAt;
    }
}
