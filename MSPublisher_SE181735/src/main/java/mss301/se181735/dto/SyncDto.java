package mss301.se181735.dto;

import lombok.Data;

import java.util.Date;

@Data
public class SyncDto {
    private Integer gameId;
    private String gameTitle;
    private Integer categoryId;
    private Integer publisherId;
    private String description;
    private Double price;
    private Date releaseDate;
    private Integer stockQuantity;
    private Integer rating;
}

