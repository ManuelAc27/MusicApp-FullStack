package com.musicapp.backend.dominio.modelo;

import java.math.BigDecimal;

public class PlanSuscripcion {

    private Long id;
    private String nombre;
    private BigDecimal precioMensual;
    private String calidadAudio;
    private Boolean permiteDescargas;
    private Boolean sinAnuncios;
    private Integer maxDispositivos;
    private Boolean activo;

    public PlanSuscripcion() {}

    public PlanSuscripcion(Long id, String nombre, BigDecimal precioMensual,
                           String calidadAudio, Boolean permiteDescargas,
                           Boolean sinAnuncios, Integer maxDispositivos, Boolean activo) {
        this.id = id;
        this.nombre = nombre;
        this.precioMensual = precioMensual;
        this.calidadAudio = calidadAudio;
        this.permiteDescargas = permiteDescargas;
        this.sinAnuncios = sinAnuncios;
        this.maxDispositivos = maxDispositivos;
        this.activo = activo;
    }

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