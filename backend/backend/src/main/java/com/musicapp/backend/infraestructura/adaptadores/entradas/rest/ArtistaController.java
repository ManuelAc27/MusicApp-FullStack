package com.musicapp.backend.infraestructura.adaptadores.entradas.rest;

import com.musicapp.backend.aplicacion.servicio.ArtistaUseCase;
import com.musicapp.backend.dominio.modelo.Artista;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/artistas")
public class ArtistaController {

    private final ArtistaUseCase artistaUseCase;

    public ArtistaController(ArtistaUseCase artistaUseCase) {
        this.artistaUseCase = artistaUseCase;
    }

    @GetMapping
    public ResponseEntity<List<Artista>> obtenerTodos() {
        return ResponseEntity.ok(artistaUseCase.obtenerTodos());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Artista> obtenerPorId(@PathVariable Long id) {
        return artistaUseCase.obtenerPorId(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Artista> crear(@RequestBody Artista artista) {
        return ResponseEntity.ok(artistaUseCase.guardar(artista));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Artista> actualizar(@PathVariable Long id, @RequestBody Artista artista) {
        return artistaUseCase.obtenerPorId(id)
                .map(existente -> {
                    artista.setId(id);
                    return ResponseEntity.ok(artistaUseCase.guardar(artista));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable Long id) {
        artistaUseCase.eliminar(id);
        return ResponseEntity.noContent().build();
    }
}
