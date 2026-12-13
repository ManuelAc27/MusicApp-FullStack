package com.musicapp.backend.infraestructura.adaptadores.entradas.rest;

import com.musicapp.backend.aplicacion.servicio.PlanSuscripcionUseCase;
import com.musicapp.backend.dominio.modelo.PlanSuscripcion;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/planes")
public class PlanSuscripcionController {

    private final PlanSuscripcionUseCase planUseCase;

    public PlanSuscripcionController(PlanSuscripcionUseCase planUseCase) {
        this.planUseCase = planUseCase;
    }

    @GetMapping
    public ResponseEntity<List<PlanSuscripcion>> obtenerTodos() {
        return ResponseEntity.ok(planUseCase.obtenerTodos());
    }

    @GetMapping("/{id}")
    public ResponseEntity<PlanSuscripcion> obtenerPorId(@PathVariable Long id) {
        return planUseCase.obtenerPorId(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<PlanSuscripcion> crear(@RequestBody PlanSuscripcion plan) {
        return ResponseEntity.ok(planUseCase.guardar(plan));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable Long id) {
        planUseCase.eliminar(id);
        return ResponseEntity.noContent().build();
    }
}
