package com.musicapp.backend.aplicacion.servicio;

import com.musicapp.backend.dominio.modelo.Cancion;
import com.musicapp.backend.dominio.puerto.CancionRepositoryPort;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class CancionUseCase {
    private final CancionRepositoryPort repositoryPort;

    public CancionUseCase(CancionRepositoryPort repositoryPort) {
        this.repositoryPort = repositoryPort;
    }

    public List<Cancion> obtenerTodos() { return repositoryPort.obtenerTodos(); }
    public Optional<Cancion> obtenerPorId(Long id) { return repositoryPort.obtenerPorId(id); }
    public Cancion guardar(Cancion cancion) { return repositoryPort.guardar(cancion); }
    public void eliminar(Long id) { repositoryPort.eliminar(id); }
}