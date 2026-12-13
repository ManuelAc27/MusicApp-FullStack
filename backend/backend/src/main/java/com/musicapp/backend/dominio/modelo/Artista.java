package com.musicapp.backend.dominio.modelo;

import java.time.LocalDate;

public class Artista {

    private Long id;
    private String nombre;
    private String biografia;
    private String paisOrigen;
    private String imagenUrl;
    private Boolean verificado;
    private Long oyentesMensuales;
    private LocalDate fechaDebut;

    // Constructor vacío
    public Artista() {}

    // Constructor completo
    public Artista(Long id, String nombre, String biografia, String paisOrigen,
                   String imagenUrl, Boolean verificado, Long oyentesMensuales,
                   LocalDate fechaDebut) {
        this.id = id;
        this.nombre = nombre;
        this.biografia = biografia;
        this.paisOrigen = paisOrigen;
        this.imagenUrl = imagenUrl;
        this.verificado = verificado;
        this.oyentesMensuales = oyentesMensuales;
        this.fechaDebut = fechaDebut;
    }

    // Getters y Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }

    public String getBiografia() { return biografia; }
    public void setBiografia(String biografia) { this.biografia = biografia; }

    public String getPaisOrigen() { return paisOrigen; }
    public void setPaisOrigen(String paisOrigen) { this.paisOrigen = paisOrigen; }

    public String getImagenUrl() { return imagenUrl; }
    public void setImagenUrl(String imagenUrl) { this.imagenUrl = imagenUrl; }

    public Boolean getVerificado() { return verificado; }
    public void setVerificado(Boolean verificado) { this.verificado = verificado; }

    public Long getOyentesMensuales() { return oyentesMensuales; }
    public void setOyentesMensuales(Long oyentesMensuales) { this.oyentesMensuales = oyentesMensuales; }

    public LocalDate getFechaDebut() { return fechaDebut; }
    public void setFechaDebut(LocalDate fechaDebut) { this.fechaDebut = fechaDebut; }
}