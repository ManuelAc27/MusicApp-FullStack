package com.musicapp.backend.dominio.modelo;

import java.time.LocalDate;
import java.time.LocalDateTime;

public class Usuario {
    private Long id;
    private String nombre;
    private String correo;
    private String passwordHash;
    private String avatarUrl;
    private LocalDate fechaNacimiento;
    private String pais;
    private Boolean activo;
    private String descripcion;

    public Usuario() {}

    public Usuario(Long id, String nombre, String correo, String passwordHash, String avatarUrl, LocalDate fechaNacimiento, String pais, Boolean activo, String descripcion) {
        this.id = id;
        this.nombre = nombre;
        this.correo = correo;
        this.passwordHash = passwordHash;
        this.avatarUrl = avatarUrl;
        this.fechaNacimiento = fechaNacimiento;
        this.pais = pais;
        this.activo = activo;
        this.descripcion = descripcion;
    }

    // Getters y Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }
    public String getCorreo() { return correo; }
    public void setCorreo(String correo) { this.correo = correo; }
    public String getPasswordHash() { return passwordHash; }
    public void setPasswordHash(String passwordHash) { this.passwordHash = passwordHash; }
    public String getAvatarUrl() { return avatarUrl; }
    public void setAvatarUrl(String avatarUrl) { this.avatarUrl = avatarUrl; }
    public LocalDate getFechaNacimiento() { return fechaNacimiento; }
    public void setFechaNacimiento(LocalDate fechaNacimiento) { this.fechaNacimiento = fechaNacimiento; }
    public String getPais() { return pais; }
    public void setPais(String pais) { this.pais = pais; }
    public Boolean getActivo() { return activo; }
    public void setActivo(Boolean activo) { this.activo = activo; }
    public String getDescripcion() { return descripcion; }
    public void setDescripcion(String descripcion) { this.descripcion = descripcion; }
}