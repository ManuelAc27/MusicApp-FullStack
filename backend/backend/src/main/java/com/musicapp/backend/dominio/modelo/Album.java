package com.musicapp.backend.dominio.modelo;

import java.time.LocalDate;

public class Album {
    private Long id;
    private String titulo;
    private Long artistaId;
    private Long generoId;
    private LocalDate fechaLanzamiento;
    private String portadaUrl;
    private String tipo;
    private Integer totalCanciones;

    public Album() {}

    public Album(Long id, String titulo, Long artistaId, Long generoId, LocalDate fechaLanzamiento, String portadaUrl, String tipo, Integer totalCanciones) {
        this.id = id;
        this.titulo = titulo;
        this.artistaId = artistaId;
        this.generoId = generoId;
        this.fechaLanzamiento = fechaLanzamiento;
        this.portadaUrl = portadaUrl;
        this.tipo = tipo;
        this.totalCanciones = totalCanciones;
    }

    // Getters y Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getTitulo() { return titulo; }
    public void setTitulo(String titulo) { this.titulo = titulo; }
    public Long getArtistaId() { return artistaId; }
    public void setArtistaId(Long artistaId) { this.artistaId = artistaId; }
    public Long getGeneroId() { return generoId; }
    public void setGeneroId(Long generoId) { this.generoId = generoId; }
    public LocalDate getFechaLanzamiento() { return fechaLanzamiento; }
    public void setFechaLanzamiento(LocalDate fechaLanzamiento) { this.fechaLanzamiento = fechaLanzamiento; }
    public String getPortadaUrl() { return portadaUrl; }
    public void setPortadaUrl(String portadaUrl) { this.portadaUrl = portadaUrl; }
    public String getTipo() { return tipo; }
    public void setTipo(String tipo) { this.tipo = tipo; }
    public Integer getTotalCanciones() { return totalCanciones; }
    public void setTotalCanciones(Integer totalCanciones) { this.totalCanciones = totalCanciones; }
}