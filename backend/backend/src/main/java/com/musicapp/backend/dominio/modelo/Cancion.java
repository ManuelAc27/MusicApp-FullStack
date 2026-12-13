package com.musicapp.backend.dominio.modelo;

public class Cancion {
    private Long id;
    private String titulo;
    private Long albumId;
    private Integer duracionSegundos;
    private String archivoUrl;
    private Integer numeroPista;
    private String letra;
    private Long reproducciones;
    private Boolean explicito;

    public Cancion() {}

    public Cancion(Long id, String titulo, Long albumId, Integer duracionSegundos, String archivoUrl, Integer numeroPista, String letra, Long reproducciones, Boolean explicito) {
        this.id = id;
        this.titulo = titulo;
        this.albumId = albumId;
        this.duracionSegundos = duracionSegundos;
        this.archivoUrl = archivoUrl;
        this.numeroPista = numeroPista;
        this.letra = letra;
        this.reproducciones = reproducciones;
        this.explicito = explicito;
    }

    // Getters y Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getTitulo() { return titulo; }
    public void setTitulo(String titulo) { this.titulo = titulo; }
    public Long getAlbumId() { return albumId; }
    public void setAlbumId(Long albumId) { this.albumId = albumId; }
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
    public Boolean getExplicito() { return explicito; }
    public void setExplicito(Boolean explicito) { this.explicito = explicito; }
}