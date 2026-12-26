-- ══════════════════════════════════════════════════════════════
--  AlanUI RESCATE — soporte aislado de la libreria
-- ══════════════════════════════════════════════════════════════
--  No usa nada de AlanUI: sigue funcionando aunque AlanUI.lua no descargue,
--  no compile o falle. Nada se envia solo: el usuario debe tocar "Enviar".
--
--  local R = loadstring(game:HttpGet(".../AlanUI_Rescate.lua"))()
--  local AlanUI = R.cargar({ Script = "Mi script", Version = "1.0" })
--  if not AlanUI then return end
-- ══════════════════════════════════════════════════════════════
local ENTORNO = (type(getgenv) == "function" and getgenv()) or _G
if ENTORNO.AlanUI_Rescate then
    ENTORNO.AlanUI_Rescate.reiniciar() -- cada ejecucion puede avisar de nuevo
    return ENTORNO.AlanUI_Rescate
end

local HttpService = game:GetService("HttpService")

local R = {
    Version = "1.2",
    Fuentes = { "AlanUI" }, -- nombres de script cuyos errores se atienden
    UrlLibreria = "https://raw.githubusercontent.com/alanbeikers9/AlanUI/refs/heads/main/AlanUI.lua",
    UrlReportes = "https://alanui-reportes.alanbeikers9.workers.dev/",
    Datos = { Script = "Sin nombre", Version = "No indicada", AlanUI = "no cargó" },
}
local mostrado = false
function R.reiniciar()
    mostrado = false
end

local function funcionPedir()
    return (syn and syn.request) or (http and http.request) or http_request or request
end

-- Varios intentos: GitHub responde a veces 503 durante unos segundos.
function R.descargar(url, intentos)
    local ultimo = "sin respuesta"
    for i = 1, intentos or 4 do
        local ok, res = pcall(function() return game:HttpGet(url) end)
        if ok and type(res) == "string" and res ~= "" then return res end
        ultimo = tostring(res)
        local pedir = funcionPedir()
        if pedir then
            local okR, r = pcall(pedir, { Url = url, Method = "GET" })
            if okR and type(r) == "table" and r.StatusCode == 200 and r.Body ~= "" then return r.Body end
        end
        if i < (intentos or 4) then task.wait(2 ^ (i - 1)) end
    end
    return nil, ultimo
end

local function ejecutor()
    local f = identifyexecutor or getexecutorname
    local ok, nombre = pcall(function() return f() end)
    return ok and tostring(nombre) or "Desconocido"
end

-- Quita el nombre del jugador de los errores antes de mostrarlos o enviarlos.
local function anonimo(texto)
    pcall(function()
        local nombre = game:GetService("Players").LocalPlayer.Name
        texto = texto:gsub(nombre:gsub("%p", "%%%0"), "[usuario]")
    end)
    return texto
end

-- El servidor rechaza enlaces en el texto escrito: se parten.
local function sinEnlaces(texto)
    texto = texto:gsub("[Hh][Tt][Tt][Pp][Ss]?://%S*", "[enlace]"):gsub("[Ww][Ww][Ww]%.%S*", "[enlace]")
    for _, tld in ipairs({ "com", "net", "org", "gg", "io", "xyz", "ly", "me", "co", "app", "dev", "link" }) do
        texto = texto:gsub("([%w%-])%." .. tld .. "%f[%W]", "%1 " .. tld)
    end
    return texto
end

local function enviar(fase, detalle, nota)
    local pedir = funcionPedir()
    if not pedir then return false, "Tu ejecutor no permite enviar." end
    local okJuego, info = pcall(function()
        return game:GetService("MarketplaceService"):GetProductInfo(game.PlaceId)
    end)
    local mensaje = "Fallo de la interfaz " .. fase .. "."
    if nota ~= "" then mensaje = mensaje .. " Nota del usuario: " .. sinEnlaces(nota):sub(1, 500) end
    local ok, res = pcall(pedir, {
        Url = R.UrlReportes, Method = "POST",
        Headers = { ["Content-Type"] = "application/json" },
        Body = HttpService:JSONEncode({
            tipo = "Error", titulo = "Fallo de la interfaz", mensaje = mensaje,
            script = R.Datos.Script, versionScript = R.Datos.Version, versionUI = R.Datos.AlanUI,
            ejecutor = ejecutor(), plataforma = "Rescate",
            juego = okJuego and info and info.Name or "No disponible",
            placeId = game.PlaceId, versionJuego = game.PlaceVersion,
            diagnostico = detalle:sub(1, 900),
        }),
    })
    if not ok or type(res) ~= "table" then return false, "No hubo conexión." end
    if res.StatusCode == 200 then return true end
    local okJson, datos = pcall(HttpService.JSONDecode, HttpService, res.Body)
    return false, (okJson and type(datos) == "table" and datos.msg) or ("Código " .. tostring(res.StatusCode))
end

local function crear(clase, props, padre)
    local o = Instance.new(clase)
    for k, v in pairs(props) do o[k] = v end
    o.Parent = padre
    return o
end

-- Tarjeta propia (una sola vez por sesion).
function R.avisar(fase, detalle)
    -- Tras enviar un reporte no se vuelve a molestar durante 30 minutos.
    if mostrado or os.time() - (ENTORNO.AlanUI_RescateEnviado or 0) < 1800 then return end
    mostrado = true
    detalle = anonimo(tostring(detalle))
    local ok, err = pcall(function()
        local gui = crear("ScreenGui", { Name = "AlanUI_Rescate", DisplayOrder = 999999, ResetOnSpawn = false },
            (type(gethui) == "function" and gethui())
                or game:GetService("Players").LocalPlayer:WaitForChild("PlayerGui"))
        local caja = crear("Frame", {
            AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.new(0.5, 0, 0.5, 0),
            Size = UDim2.new(0, 320, 0, 250), BackgroundColor3 = Color3.fromRGB(24, 24, 28), BorderSizePixel = 0,
        }, gui)
        crear("UICorner", {}, caja)
        local function elemento(clase, texto, y, alto, color, x, ancho)
            local o = crear(clase, {
                Position = UDim2.new(x or 0, 12, 0, y), Size = UDim2.new(ancho or 1, -24, 0, alto),
                Text = texto, TextColor3 = Color3.new(1, 1, 1), TextSize = 13, TextWrapped = true,
                Font = Enum.Font.GothamMedium, BorderSizePixel = 0,
                BackgroundColor3 = color or caja.BackgroundColor3, BackgroundTransparency = color and 0 or 1,
            }, caja)
            if color then crear("UICorner", {}, o) end
            return o
        end
        elemento("TextLabel", "La interfaz tuvo un fallo " .. fase, 8, 24).TextSize = 15
        elemento("TextLabel", "Rescate " .. R.Version .. " · " .. ejecutor() .. " · juego " .. game.PlaceId, 30, 14).TextSize = 10
        elemento("TextLabel", "Si tocas Enviar, el creador recibe este error, tu ejecutor, el juego, el script y tu nota.", 46, 36)
        local vista = elemento("TextLabel", detalle:sub(1, 220), 84, 56, Color3.fromRGB(14, 14, 18))
        vista.TextSize, vista.ClipsDescendants = 11, true
        local nota = elemento("TextBox", "", 146, 32, Color3.fromRGB(40, 40, 48))
        nota.PlaceholderText, nota.ClearTextOnFocus = "¿Qué hacías? (opcional, máx. 500)", false
        local estado = elemento("TextLabel", "", 182, 20)
        local bEnviar = elemento("TextButton", "Enviar", 206, 34, Color3.fromRGB(70, 115, 200), 0, 0.34)
        local bCopiar = elemento("TextButton", "Copiar", 206, 34, Color3.fromRGB(60, 60, 70), 0.33, 0.34)
        local bCerrar = elemento("TextButton", "Cerrar", 206, 34, Color3.fromRGB(60, 60, 70), 0.66, 0.34)
        local enviando = false
        bEnviar.Activated:Connect(function()
            if enviando then return end
            enviando, estado.Text = true, "Enviando…"
            local bien, motivo = enviar(fase, detalle, nota.Text)
            estado.Text = bien and "Enviado. ¡Gracias!" or tostring(motivo)
            if bien then
                ENTORNO.AlanUI_RescateEnviado = os.time()
                bEnviar.Text, bEnviar.BackgroundColor3 = "Enviado", Color3.fromRGB(60, 150, 90)
            end
            enviando = bien == true
        end)
        bCopiar.Activated:Connect(function()
            local copiar = setclipboard or toclipboard
            if copiar then pcall(copiar, detalle) estado.Text = "Error copiado." end
        end)
        bCerrar.Activated:Connect(function() gui:Destroy() end)
    end)
    if not ok then warn("[Rescate] No se pudo mostrar el aviso: " .. tostring(err)) end
end

-- Algunos ejecutores (Opiumware, por ejemplo) llaman igual a TODOS los
-- scripts: ahi el nombre no identifica a AlanUI y atenderlo daria falsos avisos.
function R.registrarFuente(nombre)
    if type(nombre) ~= "string" or #nombre <= 2 then return end
    local ok, otro = pcall(function() return loadstring("return debug.info(1, 's')")() end)
    if not ok or type(otro) ~= "string" or otro == nombre then return end
    if nombre:lower():find(ejecutor():lower(), 1, true) then return end
    table.insert(R.Fuentes, nombre)
end

-- Ejecuta tu script y avisa si se detiene por un error.
function R.proteger(funcion, fase)
    local ok, err = xpcall(funcion, debug.traceback)
    if not ok then R.avisar(fase or "al ejecutar el script", err) end
    return ok, err
end

-- Escucha la consola, pero solo se queda con errores de AlanUI.
function R.vigilar()
    if R._vigilando then return end
    R._vigilando = true
    local function revisar(texto)
        local propio = texto:find("%[AlanUI[%] ]") ~= nil
        for _, fuente in ipairs(R.Fuentes) do
            -- "nombre:123" para no confundir simples menciones con un error suyo.
            local _, fin = texto:find(fuente .. ":", 1, true)
            if fin and texto:find("^%d", fin + 1) then propio = true break end
        end
        if propio then task.defer(R.avisar, "mientras se usaba", texto) end
    end
    pcall(function()
        game:GetService("LogService").MessageOut:Connect(function(mensaje, tipo)
            if tipo == Enum.MessageType.MessageError then revisar(tostring(mensaje)) end
        end)
    end)
    pcall(function()
        game:GetService("ScriptContext").Error:Connect(function(mensaje, traza)
            revisar(tostring(mensaje) .. "\n" .. tostring(traza))
        end)
    end)
end

-- Descarga, compila y ejecuta AlanUI. Devuelve nil (y avisa) si algo falla.
function R.cargar(datos)
    for k, v in pairs(datos or {}) do R.Datos[k] = v end
    R.vigilar()
    local listo = false
    task.delay(25, function()
        if not listo then R.avisar("porque tarda demasiado en cargar", "La descarga no respondió en 25 s") end
    end)
    local codigo, motivo = R.descargar((datos and datos.Url) or R.UrlLibreria)
    listo = true
    if not codigo then R.avisar("al descargarse", motivo) return nil end
    if codigo:sub(1, 200):lower():find("<!doctype") or codigo:sub(1, 200):lower():find("<html") then
        R.avisar("al descargarse", "Llegó una página web en lugar del código")
        return nil
    end
    local funcion, errCompilar = loadstring(codigo, "=AlanUI")
    if not funcion then R.avisar("al cargarse", errCompilar) return nil end
    local ok, lib = xpcall(funcion, debug.traceback)
    if not ok or type(lib) ~= "table" or type(lib.CrearVentana) ~= "function" then
        R.avisar("al arrancar", ok and "Lo descargado no es la librería" or lib)
        return nil
    end
    R.Datos.AlanUI = lib.Version
    return lib
end

ENTORNO.AlanUI_Rescate = R
return R
