package com.musicapp.backend.dominio.puerto;

import com.musicapp.backend.dominio.modelo.PlanSuscripcion;

import java.util.List;
import java.util.Optional;

public interface PlanSuscripcionRepositoryPort {

    List<PlanSuscripcion> obtenerTodos();
    Optional<PlanSuscripcion> obtenerPorId(Long id);
    PlanSuscripcion guardar(PlanSuscripcion plan);
    void eliminar(Long id);
}