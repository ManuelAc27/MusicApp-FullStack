package com.musicapp.backend.infraestructura.adaptadores.salida.bd;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "artista")
public class ArtistaEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 150)
    private String nombre;

    @Column(columnDefinition = "TEXT")
    private String biografia;

    @Column(name = "pais_origen", length = 50)
    private String paisOrigen;

    @Column(name = "imagen_url", length = 500)
    private String imagenUrl;

    private Boolean verificado;

    @Column(name = "oyentes_mensuales")
    private Long oyentesMensuales;

    @Column(name = "fecha_debut")
    private LocalDate fechaDebut;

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