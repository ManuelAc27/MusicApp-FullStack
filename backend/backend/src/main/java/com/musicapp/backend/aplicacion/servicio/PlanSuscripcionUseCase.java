package com.musicapp.backend.aplicacion.servicio;

import com.musicapp.backend.dominio.modelo.PlanSuscripcion;
import com.musicapp.backend.dominio.puerto.PlanSuscripcionRepositoryPort;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class PlanSuscripcionUseCase {

    private final PlanSuscripcionRepositoryPort planRepositoryPort;

    public PlanSuscripcionUseCase(PlanSuscripcionRepositoryPort planRepositoryPort) {
        this.planRepositoryPort = planRepositoryPort;
    }

    public List<PlanSuscripcion> obtenerTodos() {
        return planRepositoryPort.obtenerTodos();
    }

    public Optional<PlanSuscripcion> obtenerPorId(Long id) {
        return planRepositoryPort.obtenerPorId(id);
    }

    public PlanSuscripcion guardar(PlanSuscripcion plan) {
        return planRepositoryPort.guardar(plan);
    }

    public void eliminar(Long id) {
        planRepositoryPort.eliminar(id);
    }
}