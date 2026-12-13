package com.musicapp.backend.infraestructura.adaptadores.entradas.rest;

import com.musicapp.backend.aplicacion.servicio.AlbumUseCase;
import com.musicapp.backend.dominio.modelo.Album;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/albumes")
public class AlbumController {
    private final AlbumUseCase useCase;

    public AlbumController(AlbumUseCase useCase) {
        this.useCase = useCase;
    }

    @GetMapping
    public ResponseEntity<List<Album>> getAll() { return ResponseEntity.ok(useCase.obtenerTodos()); }

    @GetMapping("/{id}")
    public ResponseEntity<Album> getById(@PathVariable Long id) {
        return useCase.obtenerPorId(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    // ============ ÚNICO MÉTODO POST ============
    @PostMapping
    public ResponseEntity<Album> create(@RequestBody Album album) { 
        // Si el álbum es un SINGLE o EP, forzamos a que el tipo sea el correcto
        if(album.getTipo() == null) {
            album.setTipo("ALBUM");
        }
        return ResponseEntity.ok(useCase.guardar(album)); 
    }

    @PutMapping("/{id}")
    public ResponseEntity<Album> update(@PathVariable Long id, @RequestBody Album album) {
        return useCase.obtenerPorId(id).map(ex -> {
            album.setId(id);
            return ResponseEntity.ok(useCase.guardar(album));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        useCase.eliminar(id);
        return ResponseEntity.noContent().build();
    }
}