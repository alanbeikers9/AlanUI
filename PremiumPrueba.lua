-- Prueba de AlanUI 2.25.0 (carga el AlanUI.lua local).
-- El estilo se cambia en Preinstalada > Apariencia > Estilo visual.
local AlanUI = loadstring(readfile("AlanUI.lua"))()
AlanUI:CrearRapido({ Titulo = "Prueba Premium v1.0", EstiloVisual = "premium" }, {
    { "Principal",
        { "Toggle", "Auto bloqueo", function(v) print("Auto bloqueo", v) end },
        { "Slider", "Velocidad", 16, 100, 16, function(v) print("Velocidad", v) end },
        { "Lista", "Modo", { "Suave", "Rápido" }, function(v) print("Modo", v) end },
        { "Texto", "Apodo", function(v) print("Apodo", v) end },
        { "Boton", "Reiniciar", function() print("Reiniciar") end },
    },
    { "Controles",
        { "Info", "Galería", "Todos los controles en premium." },
        { "Casilla", "Mostrar avisos", function(v) print(v) end },
        { "Opciones", "Calidad", { "Baja", "Media", "Alta" }, function(v) print(v) end },
        { "Numero", "Repeticiones", 1, 10, 3, function(v) print(v) end },
        { "Separador", "Apariencia" },
        { "Color", "Color favorito", Color3.fromRGB(90, 140, 220), function(v) print(v) end },
        { "Tecla", "Tecla rápida", Enum.KeyCode.F, function() print("tecla") end },
        { "Progreso", "Carga", 65 },
        { "Boton", "Probar ventanas emergentes", function()
            AlanUI:Confirmar({ Titulo = "Primera", Contenido = "En 2 segundos debe reemplazarla la segunda." })
            task.delay(2, function()
                AlanUI:Confirmar({ Titulo = "Segunda", Contenido = "Si al cerrarla no queda otra debajo, funciona." })
            end)
        end },
    },
    { "Extra 1", { "Info", "Pestaña extra", "Para probar el desplazamiento." } },
    { "Extra 2", { "Info", "Pestaña extra", "Para probar el desplazamiento." } },
    { "Configuración avanzada del combate", { "Info", "Pestaña extra", "Para probar el desplazamiento." } },
})
