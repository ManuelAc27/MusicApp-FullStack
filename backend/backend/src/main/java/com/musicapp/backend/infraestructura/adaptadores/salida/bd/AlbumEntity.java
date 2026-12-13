package com.musicapp.backend.infraestructura.adaptadores.salida.bd;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "album")
public class AlbumEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 200)
    private String titulo;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "artista_id", nullable = false)
    private ArtistaEntity artista;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "genero_id")
    private GeneroEntity genero;

    @Column(name = "fecha_lanzamiento")
    private LocalDate fechaLanzamiento;

    @Column(name = "portada_url", length = 500)
    private String portadaUrl;

    @Column(length = 20)
    private String tipo;

    @Column(name = "total_canciones")
    private Integer totalCanciones;

    // Getters y Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getTitulo() { return titulo; }
    public void setTitulo(String titulo) { this.titulo = titulo; }
    public ArtistaEntity getArtista() { return artista; }
    public void setArtista(ArtistaEntity artista) { this.artista = artista; }
    public GeneroEntity getGenero() { return genero; }
    public void setGenero(GeneroEntity genero) { this.genero = genero; }
    public LocalDate getFechaLanzamiento() { return fechaLanzamiento; }
    public void setFechaLanzamiento(LocalDate fechaLanzamiento) { this.fechaLanzamiento = fechaLanzamiento; }
    public String getPortadaUrl() { return portadaUrl; }
    public void setPortadaUrl(String portadaUrl) { this.portadaUrl = portadaUrl; }
    public String getTipo() { return tipo; }
    public void setTipo(String tipo) { this.tipo = tipo; }
    public Integer getTotalCanciones() { return totalCanciones; }
    public void setTotalCanciones(Integer totalCanciones) { this.totalCanciones = totalCanciones; }
}