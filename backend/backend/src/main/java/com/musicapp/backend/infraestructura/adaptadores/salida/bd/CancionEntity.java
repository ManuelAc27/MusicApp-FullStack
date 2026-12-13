package com.musicapp.backend.infraestructura.adaptadores.salida.bd;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "cancion")
public class CancionEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 200)
    private String titulo;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "album_id")
    private AlbumEntity album;

    @Column(name = "duracion_segundos", nullable = false)
    private Integer duracionSegundos;

    @Column(name = "archivo_url", nullable = false, length = 500)
    private String archivoUrl;

    @Column(name = "numero_pista")
    private Integer numeroPista;

    @Column(columnDefinition = "TEXT")
    private String letra;

    private Long reproducciones;

    @Column(name = "fecha_agregado", insertable = false, updatable = false)
    private LocalDateTime fechaAgregado;

    private Boolean explicito;

    // Getters y Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getTitulo() { return titulo; }
    public void setTitulo(String titulo) { this.titulo = titulo; }
    public AlbumEntity getAlbum() { return album; }
    public void setAlbum(AlbumEntity album) { this.album = album; }
    public Integer getDuracionSegundos() { return duracionSegundos; }
    public void setDuracionSegundos(Integer duracionSegundos) { this.duracionSegundos = duracionSegundos; }
    public String getArchivoUrl() { return archivoUrl; }
    public void setArchivoUrl(String archivoUrl) { this.archivoUrl = archivoUrl; }
    public Integer getNumeroPista() { return numeroPista; }
    public void setNumeroPista(Integer numeroPista) { this.numeroPista = numeroPista; }
    public String getLetra() { return letra; }
    public void setLetra(String letra) { this.letra = letra; }
    public Long getReproducciones() { return reproducciones; }
    public void setReproducciones(Long reproducciones) { this.reproducciones = reproducciones; }
    public LocalDateTime getFechaAgregado() { return fechaAgregado; }
    public void setFechaAgregado(LocalDateTime fechaAgregado) { this.fechaAgregado = fechaAgregado; }
    public Boolean getExplicito() { return explicito; }
    public void setExplicito(Boolean explicito) { this.explicito = explicito; }
}