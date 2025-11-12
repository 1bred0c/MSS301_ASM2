package mss301.se181735.dto;

import lombok.Data;

@Data
public class PublisherDto {
    private Integer publisherId;
    private String publisherName;
    private String country;
    private String webSite;
    private Integer establishedYear;
    private boolean isActive;
}
