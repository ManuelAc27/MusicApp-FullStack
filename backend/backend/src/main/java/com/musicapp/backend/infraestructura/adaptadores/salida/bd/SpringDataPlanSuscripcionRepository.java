package com.musicapp.backend.infraestructura.adaptadores.salida.bd;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface SpringDataPlanSuscripcionRepository extends JpaRepository<PlanSuscripcionEntity, Long> {
}