package mss301.se181735.pojo;

import jakarta.persistence.*;
import lombok.Data;
import lombok.RequiredArgsConstructor;

import java.sql.Date;

@Entity
@Table(name="games")
@Data
@RequiredArgsConstructor
public class Game {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer gameId;
    private String gameTitle;

    @ManyToOne()
    @JoinColumn(name ="categoryId", referencedColumnName = "categoryId")
    private GameCategory categoryId;

    private Integer publisherId;

    private String description;
    private Double price;
    private Date releaseDate;
    private Integer stockQuantity;
    private Integer rating;
}
