package com.musicapp.backend.aplicacion.servicio;

import com.musicapp.backend.dominio.modelo.Rol;
import com.musicapp.backend.dominio.puerto.RolRepositoryPort;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class RolUseCase {

    private final RolRepositoryPort rolRepositoryPort;

    public RolUseCase(RolRepositoryPort rolRepositoryPort) {
        this.rolRepositoryPort = rolRepositoryPort;
    }

    public List<Rol> obtenerTodos() {
        return rolRepositoryPort.obtenerTodos();
    }

    public Optional<Rol> obtenerPorId(Long id) {
        return rolRepositoryPort.obtenerPorId(id);
    }

    public Rol guardar(Rol rol) {
        return rolRepositoryPort.guardar(rol);
    }

    public void eliminar(Long id) {
        rolRepositoryPort.eliminar(id);
    }
}