package com.pvviet.example5.payloads;

import java.util.List;
import lombok.Data;

@Data
public class UserResponse {
    private List<UserDTO> content;
    private Integer pageNumber;
    private Integer pageSize;
    private Long totalElements;
    private Integer totalPages;
    private boolean lastPage;

    public UserResponse() {
    }

    public UserResponse(List<UserDTO> content, Integer pageNumber, Integer pageSize, Long totalElements, Integer totalPages, boolean lastPage) {
        this.content = content;
        this.pageNumber = pageNumber;
        this.pageSize = pageSize;
        this.totalElements = totalElements;
        this.totalPages = totalPages;
        this.lastPage = lastPage;
    }

    public List<UserDTO> getContent() {
        return content;
    }

    public Long getTotalElements() {
        return totalElements;
    }
}
