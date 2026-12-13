package com.musicapp.backend.infraestructura.adaptadores.entradas.rest;

import com.musicapp.backend.aplicacion.servicio.GeneroUseCase;
import com.musicapp.backend.dominio.modelo.Genero;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/generos")
public class GeneroController {

    private final GeneroUseCase generoUseCase;

    public GeneroController(GeneroUseCase generoUseCase) {
        this.generoUseCase = generoUseCase;
    }

    @GetMapping
    public ResponseEntity<List<Genero>> obtenerTodos() {
        return ResponseEntity.ok(generoUseCase.obtenerTodos());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Genero> obtenerPorId(@PathVariable Long id) {
        return generoUseCase.obtenerPorId(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Genero> crear(@RequestBody Genero genero) {
        return ResponseEntity.ok(generoUseCase.guardar(genero));
    }

    // ============ MÉTODO PUT AGREGADO ============
    @PutMapping("/{id}")
    public ResponseEntity<Genero> actualizar(@PathVariable Long id, @RequestBody Genero genero) {
        return generoUseCase.obtenerPorId(id).map(existente -> {
            genero.setId(id); // Aseguramos que se actualice el correcto
            return ResponseEntity.ok(generoUseCase.guardar(genero));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable Long id) {
        generoUseCase.eliminar(id);
        return ResponseEntity.noContent().build();
    }
}