package com.musicapp.backend.aplicacion.servicio;

import com.musicapp.backend.dominio.modelo.Artista;
import com.musicapp.backend.dominio.puerto.ArtistaRepositoryPort;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ArtistaUseCase {

    private final ArtistaRepositoryPort artistaRepositoryPort;

    public ArtistaUseCase(ArtistaRepositoryPort artistaRepositoryPort) {
        this.artistaRepositoryPort = artistaRepositoryPort;
    }

    public List<Artista> obtenerTodos() {
        return artistaRepositoryPort.obtenerTodos();
    }

    public Optional<Artista> obtenerPorId(Long id) {
        return artistaRepositoryPort.obtenerPorId(id);
    }

    public Artista guardar(Artista artista) {
        return artistaRepositoryPort.guardar(artista);
    }

    public void eliminar(Long id) {
        artistaRepositoryPort.eliminar(id);
    }
}