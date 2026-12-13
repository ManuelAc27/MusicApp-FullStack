package com.musicapp.backend.dominio.modelo;

public class Playlist {
    private Long id;
    private String nombre;
    private String descripcion;
    private Long usuarioId;
    private String portadaUrl;
    private Boolean publica;
    private Integer totalCanciones;

    public Playlist() {}

    public Playlist(Long id, String nombre, String descripcion, Long usuarioId, String portadaUrl, Boolean publica, Integer totalCanciones) {
        this.id = id;
        this.nombre = nombre;
        this.descripcion = descripcion;
        this.usuarioId = usuarioId;
        this.portadaUrl = portadaUrl;
        this.publica = publica;
        this.totalCanciones = totalCanciones;
    }

    // Getters y Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }
    public String getDescripcion() { return descripcion; }
    public void setDescripcion(String descripcion) { this.descripcion = descripcion; }
    public Long getUsuarioId() { return usuarioId; }
    public void setUsuarioId(Long usuarioId) { this.usuarioId = usuarioId; }
    public String getPortadaUrl() { return portadaUrl; }
    public void setPortadaUrl(String portadaUrl) { this.portadaUrl = portadaUrl; }
    public Boolean getPublica() { return publica; }
    public void setPublica(Boolean publica) { this.publica = publica; }
    public Integer getTotalCanciones() { return totalCanciones; }
    public void setTotalCanciones(Integer totalCanciones) { this.totalCanciones = totalCanciones; }
}