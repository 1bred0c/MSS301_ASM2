package mss301.se181735.dto;

import lombok.Data;

import java.sql.Date;

@Data
public class GameRequest {
    private Integer gameId;
    private String gameTitle;
    private Integer categoryId;
    private Integer publisherId;
    private String description;
    private Double price;
    private Date releaseDate;
    private Integer stock;
    private Integer rating;
}
