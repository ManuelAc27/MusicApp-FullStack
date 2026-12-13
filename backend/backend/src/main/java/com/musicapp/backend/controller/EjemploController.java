package com.musicapp.backend.controller;

import com.musicapp.backend.model.Saludo;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class EjemploController {

    // Endpoint 1: Devuelve un String simple (texto plano)
    @GetMapping("/hola")
    public String hola() {
        return "Hola qué hace";
    }

    // Endpoint 2: Devuelve un JSON básico usando Map
    @GetMapping("/saludo")
    public Map<String, Object> saludo() {
        Map<String, Object> respuesta = new HashMap<>();
        respuesta.put("mensaje", "Hola qué hace desde Spring Boot");
        respuesta.put("autor", "Manuel");
        respuesta.put("codigo", 200);
        return respuesta;
    }

    // Endpoint 3: Devuelve un JSON usando la clase Saludo (mejor práctica)
    @GetMapping("/saludo-obj")
    public Saludo saludoObjeto() {
        return new Saludo("Hola qué hace desde Spring Boot ", "Manuel", 200);
    }
}