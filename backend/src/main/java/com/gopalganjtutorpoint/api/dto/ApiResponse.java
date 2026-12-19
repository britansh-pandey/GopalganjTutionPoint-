package com.gopalganjtutorpoint.api.dto;

public record ApiResponse<T>(
        Long id,
        String message,
        T data
) {
}
