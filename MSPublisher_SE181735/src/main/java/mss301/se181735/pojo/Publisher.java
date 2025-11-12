package mss301.se181735.pojo;

import jakarta.persistence.*;
import lombok.Data;
import lombok.RequiredArgsConstructor;

@Entity
@Table(name="publishers")
@Data
@RequiredArgsConstructor
public class Publisher {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer publisherId;
    private String publisherName;
    private String country;
    private String webSite;
    private int establishedYear;
    private boolean isActive;
}
