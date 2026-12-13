package com.musicapp.backend.aplicacion.servicio;

import com.musicapp.backend.dominio.modelo.Genero;
import com.musicapp.backend.dominio.puerto.GeneroRepositoryPort;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class GeneroUseCase {

    private final GeneroRepositoryPort generoRepositoryPort;

    public GeneroUseCase(GeneroRepositoryPort generoRepositoryPort) {
        this.generoRepositoryPort = generoRepositoryPort;
    }

    public List<Genero> obtenerTodos() {
        return generoRepositoryPort.obtenerTodos();
    }

    public Optional<Genero> obtenerPorId(Long id) {
        return generoRepositoryPort.obtenerPorId(id);
    }

    public Genero guardar(Genero genero) {
        return generoRepositoryPort.guardar(genero);
    }

    public void eliminar(Long id) {
        generoRepositoryPort.eliminar(id);
    }
}