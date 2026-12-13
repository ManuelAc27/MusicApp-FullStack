package com.musicapp.backend.infraestructura.adaptadores.entradas.rest;

import com.musicapp.backend.aplicacion.servicio.CancionUseCase;
import com.musicapp.backend.dominio.modelo.Cancion;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/canciones")
public class CancionController {
    private final CancionUseCase useCase;

    public CancionController(CancionUseCase useCase) {
        this.useCase = useCase;
    }

    @GetMapping
    public ResponseEntity<List<Cancion>> getAll() { return ResponseEntity.ok(useCase.obtenerTodos()); }

    @GetMapping("/{id}")
    public ResponseEntity<Cancion> getById(@PathVariable Long id) {
        return useCase.obtenerPorId(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Cancion> create(@RequestBody Cancion cancion) { return ResponseEntity.ok(useCase.guardar(cancion)); }

    @PutMapping("/{id}")
    public ResponseEntity<Cancion> update(@PathVariable Long id, @RequestBody Cancion cancion) {
        return useCase.obtenerPorId(id).map(ex -> {
            cancion.setId(id);
            return ResponseEntity.ok(useCase.guardar(cancion));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        useCase.eliminar(id);
        return ResponseEntity.noContent().build();
    }
}