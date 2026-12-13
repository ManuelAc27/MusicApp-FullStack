package com.musicapp.backend.infraestructura.adaptadores.entradas.rest;

import com.musicapp.backend.aplicacion.servicio.PlaylistUseCase;
import com.musicapp.backend.dominio.modelo.Playlist;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/playlists")
public class PlaylistController {
    private final PlaylistUseCase useCase;

    public PlaylistController(PlaylistUseCase useCase) {
        this.useCase = useCase;
    }

    @GetMapping
    public ResponseEntity<List<Playlist>> getAll() { return ResponseEntity.ok(useCase.obtenerTodos()); }

    @GetMapping("/{id}")
    public ResponseEntity<Playlist> getById(@PathVariable Long id) {
        return useCase.obtenerPorId(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Playlist> create(@RequestBody Playlist playlist) { return ResponseEntity.ok(useCase.guardar(playlist)); }

    @PutMapping("/{id}")
    public ResponseEntity<Playlist> update(@PathVariable Long id, @RequestBody Playlist playlist) {
        return useCase.obtenerPorId(id).map(ex -> {
            playlist.setId(id);
            return ResponseEntity.ok(useCase.guardar(playlist));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        useCase.eliminar(id);
        return ResponseEntity.noContent().build();
    }
}