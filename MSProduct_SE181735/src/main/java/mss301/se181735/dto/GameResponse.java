package mss301.se181735.dto;

import lombok.Data;

import java.util.Date;

@Data
public class GameResponse {
    private Integer gameId;
    private String gameTitle;
    private String categoryName;
    private String publisherName;
    private String description;
    private Double price;
    private Date releaseDate;
    private Integer stock;
    private Integer rating;
}
