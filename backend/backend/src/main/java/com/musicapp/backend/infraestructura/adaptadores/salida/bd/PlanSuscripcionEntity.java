package com.musicapp.backend.infraestructura.adaptadores.salida.bd;

import jakarta.persistence.*;
import java.math.BigDecimal;

@Entity
@Table(name = "plan_suscripcion")
public class PlanSuscripcionEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 50)
    private String nombre;

    @Column(name = "precio_mensual", nullable = false, precision = 10, scale = 2)
    private BigDecimal precioMensual;

    @Column(name = "calidad_audio", nullable = false, length = 20)
    private String calidadAudio;

    @Column(name = "permite_descargas")
    private Boolean permiteDescargas;

    @Column(name = "sin_anuncios")
    private Boolean sinAnuncios;

    @Column(name = "max_dispositivos")
    private Integer maxDispositivos;

    private Boolean activo;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }

    public BigDecimal getPrecioMensual() { return precioMensual; }
    public void setPrecioMensual(BigDecimal precioMensual) { this.precioMensual = precioMensual; }

    public String getCalidadAudio() { return calidadAudio; }
    public void setCalidadAudio(String calidadAudio) { this.calidadAudio = calidadAudio; }

    public Boolean getPermiteDescargas() { return permiteDescargas; }
    public void setPermiteDescargas(Boolean permiteDescargas) { this.permiteDescargas = permiteDescargas; }

    public Boolean getSinAnuncios() { return sinAnuncios; }
    public void setSinAnuncios(Boolean sinAnuncios) { this.sinAnuncios = sinAnuncios; }

    public Integer getMaxDispositivos() { return maxDispositivos; }
    public void setMaxDispositivos(Integer maxDispositivos) { this.maxDispositivos = maxDispositivos; }

    public Boolean getActivo() { return activo; }
    public void setActivo(Boolean activo) { this.activo = activo; }
}