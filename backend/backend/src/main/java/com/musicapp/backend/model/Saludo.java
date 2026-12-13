package com.musicapp.backend.model;

public class Saludo {

    private String mensaje;
    private String autor;
    private int codigo;

    // Constructor vacío (necesario para Spring)
    public Saludo() {
    }

    // Constructor con parámetros
    public Saludo(String mensaje, String autor, int codigo) {
        this.mensaje = mensaje;
        this.autor = autor;
        this.codigo = codigo;
    }

    // Getters y Setters (necesarios para que Jackson genere el JSON)
    public String getMensaje() {
        return mensaje;
    }

    public void setMensaje(String mensaje) {
        this.mensaje = mensaje;
    }

    public String getAutor() {
        return autor;
    }

    public void setAutor(String autor) {
        this.autor = autor;
    }

    public int getCodigo() {
        return codigo;
    }

    public void setCodigo(int codigo) {
        this.codigo = codigo;
    }
}