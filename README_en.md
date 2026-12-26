# 🌟 AlanUI v2.29.1

**Roblox · PC & Mobile · MIT License**

<p align="center">
  <a href="README.md">🇪🇸 Leer en Español</a>
  &nbsp;·&nbsp;
  <a href="#-try-the-interactive-showcase">🎮 Try the showcase</a>
  &nbsp;·&nbsp;
  <a href="#-quick-troubleshooting">🩹 Troubleshooting</a>
  &nbsp;·&nbsp;
  <a href="#-whats-new-in-v2143">🆕 What's new</a>
  &nbsp;·&nbsp;
  <a href="#-previous-version-history">📜 History</a>
</p>

A UI library for Roblox scripts, optimized to run well on both PC and mobile. Built around a clear priority order:

**Compatibility > Performance > Simplicity > Design**

AlanUI is built to avoid lag even on low-end PCs and phones — exactly where most heavy libraries start to struggle.

---

## ⚡ Key Features

* 🚀 **Lag-free & no memory leaks:** when you re-run your script **or close the window**, AlanUI disconnects everything it created (connections, threads, drawings, instances and even the global drag listeners), leaving nothing listening.
* 📱 **True responsive design:** the interface adapts on its own between PC and mobile screens.
* 💾 **Automatic config saving, split into two separate systems:** the interface's own settings (theme, size) and your script's profiles (sliders, toggles, dropdowns) save independently, never mixing.
* 🔍 **Smart dropdowns:** dropdown menus automatically get a search bar when they have more than 8 options.
* 🎨 **Native theme system:** switch between Dark, Light, Green, Purple, Red and Neon with no extra setup.
* 🔧 **Built-in, modular system tab, automatically included:** every window is created with a "Preinstalled" tab made of five modules (System, Appearance, Configuration, Profiles and History) — the developer doesn't need to call anything for it to appear. It can be removed entirely, limited to the modules you want, or a single module can be placed in any tab.
* 🧩 **18 control types:** from `Toggle`/`Slider`/`Dropdown` to `RangeSlider`, `NumberStepper`, `TagInput`, `Imagen` and button `Grupo`, plus `Seccion:Construir` to build a whole section from a table.
* ↩️ **Global Undo / Redo:** every control change is recorded automatically in a history (50 steps), with no setup from the developer.
* 🔒 **Control locking and highlighting:** any interactive control can be locked with a visible reason (`Lock`) or highlighted with a pulse (`Highlight`).
* 📱 **Mini mode (v2.12.6):** a compact, collapsible panel for simple scripts, with automatic height, that folds with a tap on the title. A window can switch between Mini and full live with `Ventana:CambiarModo`.
* 🩺 **Diagnostics and validation tools (v2.12.6):** `Profiler(true)` compares counters between readings, `DiagnosticoCompleto(true)` builds a support report, and the library warns on its own about duplicate Flags and, with `Opciones.ModoDev`, about misspelled keys.
* 🎨 **Modern visual style (optional, v2.12.6):** `EstiloVisual = "moderno"` refines the look without changing behavior: a discreet help button, a gray "✕" that turns red on hover, a more marked active tab, a search box with a vector magnifier and status shown as a colored dot instead of emojis.

---

## 📸 Screenshots / Preview

> ✨ *Add a GIF or screenshot of your UI here — it goes a long way in getting people to try it.*

---

## 🚀 Installation & Quick Start

Load the library with `loadstring`. **Short version**, everything else has defaults:

```lua
local AlanUI = loadstring(game:HttpGet("https://raw.githubusercontent.com/alanbeikers9/AlanUI/refs/heads/main/AlanUI.lua"))()

local Ventana = AlanUI:CrearVentana("My script")
local Seccion = Ventana:CrearTab("Main", "🏠"):CrearSeccion("Combat")

Seccion:Toggle("Auto mode", false, function(state) print(state) end)
Seccion:Slider("Speed", 0, 100, 50)
AlanUI:Notificar("Loaded!", "The script ran")
```

> The short form uses autosave with the usual `NombreConfig` (`"autosave"`). If you publish several scripts, pass `ScriptId = "my-script"` or your own `NombreConfig` so they do not share a profile.

**Full version**, with every option in view:

```lua
local AlanUI = loadstring(game:HttpGet("https://raw.githubusercontent.com/alanbeikers9/AlanUI/refs/heads/main/AlanUI.lua"))()

-- ── CREATE MAIN WINDOW ──
local Ventana = AlanUI:CrearVentana({
    Titulo        = "AlanUI Premium",
    Subtitulo     = "by AlanbeikersFF",
    TamanoX       = 560,
    TamanoY       = 340,
    TeclaToggle   = Enum.KeyCode.RightControl, -- key to open/close the UI
    Buscador      = true,                      -- enables the global search bar
    AutoGuardar   = true,                      -- enables native config saving
    NombreConfig  = "AlanUI_Settings",         -- config file name
})

-- ── CREATE NAVIGATION TABS ──
local TabPrincipal = Ventana:CrearTab("Principal", "🏠")
local TabAjustes   = Ventana:CrearTab("Settings", "⚙️")

-- ── CREATE SECTIONS ──
local SeccionCombate = TabPrincipal:CrearSeccion("Combat / Automation")
local SeccionTemas   = TabAjustes:CrearSeccion("Interface Customization")

-- ── ADD YOUR FIRST ELEMENT ──
SeccionCombate:Toggle({
    Texto = "Auto Mode",
    Flag = "autoMode",
    Defecto = false,
    Callback = function(estado)
        print("Auto Mode:", estado)
    end
})

-- ── ENABLE THE NATIVE THEME SELECTOR ──
Ventana:AgregarSelectorTemas()

-- ── NOTIFY THE USER THE SCRIPT LOADED ──
AlanUI:Notificar({
    Titulo = "AlanUI Loaded!",
    Texto = "The script ran successfully.",
    Duracion = 5
})
```

### ⚙️ `CrearVentana` parameters

All of them are optional: if you pass nothing, the window is created with these values.

| Parameter | Type | Default | What it does |
|---|---|---|---|
| `Titulo` | text | `"AlanUI"` | Window title. |
| `Subtitulo` | text | `"by AlanbeikersFF"` | Text under the title. The library automatically appends `•  AlanUI v<version>` to it. |
| `TamanoX` / `TamanoY` | number (px) | `560` / `340` | Base size of the window. |
| `Mini` | boolean | `false` | Creates the window in [Mini mode](#-mini-mode): compact, with no tab bar and no search. |
| `TamanoMiniX` / `TamanoMiniY` | number (px) or `"auto"` | `260` / automatic | Size in Mini mode. With automatic height the window fits its content (minimum 94 px). |
| `AlturaMaximaMini` | number (px) | `440` | Cap of the automatic height in Mini (never more than 90 % of the screen). |
| `EscalaMini` | number | automatic | Scale in Mini, from 0.4 to 1.5. Without it: 0.6 on small screens and 0.85 on the rest. |
| `Plegado` | boolean | remembered | `true` makes the Mini window start folded (header only). Without a value, the last state is remembered. |
| `BordesArrastrables` | boolean | on in Mini and switchable windows | 8 px strips on the edges to drag the window. `true` enables them in full mode too; `false` removes them. |
| `AutoCargar` | boolean | `true` in Mini, `false` in full | Loads the saved configuration when the window opens. |
| `PermiteAlternarModo` | boolean | `true` in Mini, `false` in full | Allows switching between Mini and full with `Ventana:CambiarModo` and the ⤢ / ⤡ buttons. |
| `TamanoXCompleto` / `TamanoYCompleto` | number (px) | `560` / `340` | Size a window born in Mini grows to when it switches to full mode. |
| `EstiloVisual` | `"clasico"` or `"moderno"` | `AlanUI.Opciones.EstiloVisual` (`"clasico"`) | Visual style of this window. See [Modern visual style](#-modern-visual-style-optional). |
| `TeclaToggle` | `Enum.KeyCode` | `Enum.KeyCode.RightControl` | Key that opens and closes the interface. |
| `Atajos` | `table`/`false` | those of `Opciones.Atajos` | Key combinations for this window (see "Options"). |
| `AlReejecutar` | `function` | — | Called with the window when `RightShift+L` is pressed. For example, destroy the window and load the script again. |
| `Transparencia` | `number` | `0` | From 0 to 0.6: transparency of the background, the title bar and the sidebar. With `Opciones.TransparenciaEnControles = true` also the rows and the slider bars. |
| `Borde` | border format | the usual one | Window border with color, gradient and animation. See [Gradient and animated borders](#-gradient-and-animated-borders-v2125). |
| `PosicionInicial` | `UDim2` | screen center | Where the window is born. It's also where `Ventana:ResetearPosicion` returns it. |
| `GuardarPosicion` | boolean | `true` | Remembers where you left the window between runs. With `false` it always opens at `PosicionInicial`. See [Window position](#window-position-v2125). |
| `Orientacion` | text | side bar | With `"horizontal"` the tabs go in a top bar. Any other value keeps the side bar. It can be changed later with `Ventana:CambiarOrientacion`. |
| `Buscador` | boolean | `true` | Global search bar. With `false` it isn't created. |
| `PestanaPreinstalada` | `false` or table | enabled in full mode | `false` removes the system tab; a table customizes it: `{ Nombre = "⚙️ System" }` changes the name and `{ Modulos = { "Sistema", "Perfiles" } }` chooses which modules it carries. It isn't added in Mini mode (see [Modular Preinstalled tab](#-modular-preinstalled-tab)). |
| `AutoGuardar` | boolean | `true` | Saves Flags by itself, in the background. `false` turns it off. Needs the executor to support files. |
| `NombreConfig` | text | `"autosave"` | Save file name: written to `AlanUI/Config/<NombreConfig>.json`. |
| `Watermark` | text | — | A draggable label on the screen (for example `"My script • v1.0"`) using the theme colors. Without it nothing is created. |

> ⚠️ **Always set your own `NombreConfig`.** If two scripts that use AlanUI don't define it, both save to `AlanUI/Config/autosave.json` and overwrite each other's values.

> ℹ️ **Important note:** in full mode, when you call `CrearVentana` the interface **already comes with the "🔧 Preinstalled" tab added automatically** (performance, executor info, theme selector, orientation, window size, profiles). You don't need to create or call it — it's already there once the window finishes opening. It isn't added in Mini mode.

> Note: function and parameter names (`CrearVentana`, `Texto`, `Defecto`, etc.) stay in Spanish across languages — that's the library's actual API.

---

## 🎮 Try the interactive showcase

Would you rather see everything working before reading the reference? Run the **showcase**: an AlanUI window with **6 tabs** (Controls, Window & layout, Alerts, States, APIs & diagnostics, and **Fugas y Mini**) where every control and function appears live, with a tooltip explaining what it demonstrates.

```lua
loadstring(game:HttpGet("https://raw.githubusercontent.com/alanbeikers9/AlanUI/refs/heads/main/AlanUI_Vitrina.lua"))()
```



- You don't need to load AlanUI first: the showcase loads it by itself.
- The code lives in [`AlanUI_Vitrina.lua`](AlanUI_Vitrina.lua), so it also works as a **complete, commented example** to copy from.
- On the **Alerts** tab there is a **Configurar tag** section to build a tag your way (text, icon, color, gradient, animation, clickable) and add it to the header.
- There are demos of the new controls: `Keybind` in Hold and Toggle modes and a 2D `ColorPicker` (Controls tab), `Columnas` and the window position (Window tab), `Dialogo` by type (Alerts tab) and the global options (APIs tab).
- "Simular segundo script" opens the new window with the **same size** as the first one, so it looks like the first time the interface was launched.
- The **Fugas y Mini** tab (v2.12.6) tests what is new and has buttons to open a **sample of the classic visual style** and another of the modern one. It tests: `Profiler(true)` and `DiagnosticoCompleto(true)`, the duplicate-Flag warning and `ModoDev` (they self-verify by capturing the `warn`), the **leak test** (creates and destroys 5 windows with 50 controls and checks that nothing is left after closing, including double destruction), the dynamic `Sufijo`, `Placeholder`, `ObtenerOpciones`, the notification queue cap, `SoloAlSoltar` (with counters), the per-option `Callback`, the notification `Id`, `BloqueadoSi` (self-verified), the `Neon` theme and the Mini-mode test windows, with autotests for `Plegar`, `CambiarEscalaMini`, `AgregarModuloPreinstalado` and `CambiarModo`.

---

## 🧩 Executor compatibility (approximate)

> ⚠️ **It is approximate.** I only really tested AlanUI on what is in the "Tested" table. For other executors there is no test: what follows is inferred from the functions each one usually exposes, which change between versions. Run the showcase on yours: the report tells you exactly what happens and which functions it has.

### ✅ Tested with the full showcase

| Executor | Platform | Result |
|---|---|---|
| **Delta** | Android | 57 of 58 tests on v2.13.2 (the only failure was an overly strict test, already fixed) |
| **Arceus X** | Android | 53 of 54 tests on v2.12.9 (the only failure was a badly written test, already fixed) |
| Roblox Studio (not an executor) | PC | Opens and works. No file saving, `Drawing`, `gethui` or clipboard, as expected |

### 🔎 What it needs to work

* **Essential:** `loadstring` and a way to download the code (`game:HttpGet`, or `request`/`http_request`). Without that the library cannot be loaded.
* **Recommended:** `writefile` and `readfile` (saving settings and profiles), `gethui` or `protect_gui` (hides the GUI from the game's scripts).
* **Optional:** `isfile`, `isfolder`, `makefolder`, `delfile` and `listfiles` (create the folder, list and delete profiles), `setclipboard` or its aliases (copy diagnostics and exports) and `Drawing` (the elements that draw over the screen).

What is missing is detected automatically and disabled without breaking the rest: the interface keeps working and the diagnostics (`AlanUI:VerificarSoporte`, `DiagnosticoCompleto`) tell you what was lost.

### 🟡 With caveats

* **Without `writefile`/`readfile`:** everything works, but nothing is saved between runs.
* **Without `listfiles`/`delfile` (or without `isfolder`/`makefolder`):** saving works, but profiles cannot be listed or deleted and the folder cannot be created.
* **Without `gethui` or `protect_gui`:** the GUI sits in a container the game's scripts can see, so an anti-cheat may detect it.
* **Without `setclipboard`:** diagnostics and exports are not copied.
* **Without `Drawing`:** it works, except what draws over the screen.
* **Without `game:HttpGet` but with `request`:** it loads anyway, with `loadstring(request(...).Body)`.

### ❌ It will not work

* Executors that **do not expose `loadstring`**, or that have no way to download the code or read it from a file.
* Any client without an executor, such as a console (Xbox, PlayStation) or an unmodified official client.

### ❔ Untested

Wave, Hydrogen, Fluxus, Codex, Xeno, Solara, Velocity and others on the market are **not tested**. If they expose what is under "What it needs to work" they should work, but I am not claiming it. If you try it on one, tell us what worked and what did not with the showcase report.


## 🩹 Quick troubleshooting

The cases that come up most often, with the cause and the fix. Each one links to the section where it is explained in depth.

- **I set `AlanUI.Flags.x = value` and the control didn't move (or its `Callback` didn't run).** `AlanUI.Flags` only stores the data. To move the control and fire its `Callback`: `AlanUI:ObtenerElemento("x").Set(value, true)`. See [The `AlanUI.Flags` proxy](#-the-alanuiflags-proxy-vs-elementosflagset).
- **Two scripts overwrite each other's saved settings.** If they don't define `NombreConfig`, both save to `AlanUI/Config/autosave.json`. Always set your own in `CrearVentana` (see the *`CrearVentana` parameters* table).
- **Two controls use the same `Flag`.** The console warns and the first one is no longer reachable with `ObtenerElemento`. It also happens when you leave `Flag` out and two controls have the same `Texto` (the `Flag` is derived from `Texto`). Use a different `Flag` for each control.
- **I misspelled a control key (for example `Defaut`) and nothing happens.** Unknown keys are silently ignored. With `AlanUI.Opciones.ModoDev = true` the console warns and suggests the right one.
- **`Set` on a `Multi` `Dropdown` selects nothing.** It expects a `{ Option = true }` table, not a list. See the warning in [Dropdown](#3-dropdown) (`Set` in `Multi` mode).
- **My `Callback` runs hundreds of times while I drag a slider.** Use `SoloAlSoltar = true`: it is called once, on release. See [New parameters in controls](#-new-parameters-in-controls-and-notifications).
- **In Mini mode I don't see the Preinstalled tab, I only see one tab, or the size isn't what I set.** Mini doesn't add the Preinstalled tab (use `AgregarModuloPreinstalado`), only the first tab is reachable, and in a window born in Mini `TamanoX` / `TamanoY` are read as the Mini size. See [Mini mode](#-mini-mode).
- **I want to know whether my script leaves connections alive after closing.** Call `AlanUI:Profiler(true)` once to set the baseline and again after using the script: if something grows, look at the `Comparacion` field. Closing the window cleans everything that was registered; whatever you create without `RegistrarConexion` and friends is yours. See [On-Demand Profiler](#-on-demand-profiler-alanuiprofiler) and [Clean close](#-clean-close).
- **My executor doesn't support files.** The interface works, but settings and position aren't saved. `AlanUI:VerificarSoporte("Archivos")` checks it.
- **I'm going to report a bug.** Include `AlanUI.Version` and `AlanUI.Build`, your executor, whether the window was Mini or full, the steps to reproduce it, and paste the result of [`AlanUI:DiagnosticoCompleto(true)`](#-alanuidiagnosticocompleto) (it already brings version, environment, options, Profiler and the last errors) together with `AlanUI:ObtenerErrores()`.

## 🔒 Support: transparency and security

AlanUI includes a support module, **on by default**, for bug reports and suggestions.

**What is sent, and when**

* Only when the user writes a report and taps **Send**.
* Title and description, script name and version, AlanUI version, game name, ID and version, executor, device and up to 5 interface errors (those errors may contain text produced by the script).
* No Roblox username, passwords, cookies or files are sent.

**Where it goes**

* To a Cloudflare Worker ([`worker.js`](worker.js)) that posts it to a Discord channel owned by the AlanUI creator, including from other developers' scripts that keep the default address.
* The IP address is turned into an anonymous code (hash) to prevent abuse. Its first 6 characters are shown in Discord. It may be stored for up to 60 days, and the creator can block it for 30 days. The IP is not posted.
* The message stays in Discord until the creator deletes it. The status is kept for 30 days.

**What is received**

* If the user has sent a report, the interface checks its status. It only accepts pending, accepted, postponed, rejected or solved (sent as Spanish keywords).
* The reply is shown as text. No code is downloaded or executed through the support module.

**Local files:** the interface stores sent reports (title and status), cooldowns and already-shown notices in the executor folder.

**Developer control**

* Turn it off: `Soporte = false`
* Use your own server: `Soporte = { Url = "https://..." }`

## 🛟 Rescue support (optional)

`AlanUI_Rescate.lua` does not depend on the library. It retries the download and, if AlanUI fails to load or raises a console error, shows a card to send the failure. Nothing is sent unless the user taps the send button.

```lua
local R = loadstring(game:HttpGet("https://raw.githubusercontent.com/alanbeikers9/AlanUI/refs/heads/main/AlanUI_Rescate.lua"))()
local AlanUI = R.cargar({ Script = "My script", Version = "1.0" })
if not AlanUI then return end
```

## 🆕 What's New in v2.29.1

* **Rescue 1.2:** no more warnings for other scripts' errors on executors that give every script the same name.
* **Autosave:** a save requested during a restore no longer leaves a partial file, and recreating the window no longer stops the loop.

## 🆕 What's New in v2.29.0

* **Built-in rescue:** when a window is created, the library loads `AlanUI_Rescate.lua` and shows the report card if the window fails or one of its errors reaches the console. Disable with `Soporte = false` or `AlanUI.UrlRescate = ""`.
* **Rescue 1.1:** warns on slow or invalid downloads, adds `R.proteger(fn)` and stays quiet after a report is sent.

## 🆕 What's New in v2.28.0

* **Sender blocking** from Discord, with confirmation and unblock. Limit of 6 reports per person per day.
* **Tidier report:** game link, tested version and an anonymous sender code.
* **Showcase:** if an `AlanUI.lua` is in your folder, it asks whether to load the web or local copy.

## 🆕 What's New in v2.27.0

* **Large lists:** a `Dropdown` with more than 60 options recycles a few rows and scrolls inside. `Virtual = false` restores the previous behaviour.
* **Showcase:** loads only from the web and includes a 500-option test list.

## 🆕 What's New in v2.26.0

* **An identity per style** (`AlanUI.Estilos` table): Classic is compact and marks the active tab with color only; Modern has more space, an accent bar and pill buttons; Premium has a gradient title, a glow on the active tab, fading separators and light-edged notifications.
* **A single data file:** `AlanUI_datos.json` replaces the loose files, which are migrated and removed automatically.

## 🆕 What's New in v2.25.0

* **Dynamic horizontal tabs:** larger text that no longer shrinks; each tab widens to fit its name.

## 🆕 What's New in v2.24.0

* **Horizontal:** taller tabs, and the search box has its own space instead of covering the last one.
* **Vertical:** moderate tab height; the bar scrolls when they don't fit.

## 🆕 What's New in v2.23.0

* **Distributed tabs:** up to 5 share the space (taller when vertical, wider when horizontal). From the sixth on, the bar scrolls.
* **Fix:** horizontal tabs no longer stretch when switching to one on the left.

## 🆕 What's New in v2.22.0

| Style | Traits |
|---|---|
| Classic | Compact, subtle corners, side marker on the active tab. |
| Modern | Flat and very rounded, solid active tab, outlined buttons, title bar matching the window. |
| Premium | Glass, two-tone gradients, glows and underlines. |

* **Fix:** the built-in tab shows a single icon in all three styles.

## 🆕 What's New in v2.21.0

* **Switch styles:** a visual style selector in the appearance section, or `AlanUI:EstablecerEstiloVisual("moderno")`. The user's choice overrides the script's. To apply it immediately the script must define `AlReejecutar` (`CrearRapido` already does).
* **Popups:** a new one replaces the previous one. `Apilar = true` keeps both.
* **Fixes:** centered button text, minimize circle, arrow over the "?" and the transparency icon.

## 🆕 What's New in v2.20.0

* **Minimized pill:** its own look in classic, modern and premium.
* **Fixes:** title bar circles no longer grow and the slider handle stays inside its row.
* **Premium:** border and arrow on buttons.
* **`CrearRapido`:** new `Casilla`, `Opciones`, `Numero`, `Color`, `Tecla`, `Progreso`, `Info` and `Separador` types.

## 🆕 What's New in v2.19.0

* **Premium identity:** accent-to-violet gradient, underlined sections, glowing toggles, round title bar buttons and taller tabs with a ◆ icon.
* **Premium fix:** the built-in tab no longer shows two icons.

## 🆕 What's New in v2.18.0

* **Richer premium style:** glass-like rows, depth on accent pieces, a line under the title and a darker backdrop.
* **`AlanUI:CrearRapido`:** builds the window, tabs and controls from a list.

```lua
AlanUI:CrearRapido({ Titulo = "My script", EstiloVisual = "premium" }, {
    { "Main",
        { "Toggle", "Auto block", function(v) print(v) end },
        { "Slider", "Speed", 16, 100, 16, function(v) print(v) end },
        { "Boton", "Reset", function() end },
    },
})
```

## 🆕 What's New in v2.17.0

* **Autosave fixed:** a failure is no longer shown as "saved". Changes stay pending, the dot turns red and it retries.
* **Safer:** the written file is verified and the previous version is kept as `.json.respaldo` (manual restore).
* **Premium style (optional):** `EstiloVisual = "premium"` adds softer corners, a gradient and a glass-like border on top of the modern style.

## 🆕 What's New in v2.16.1

* **Faster replies:** checked every 30 seconds after sending.
* **Fix:** open reports are no longer skipped when there are more than 5.
* **Worker:** links are also stripped from automatic fields.

## 🆕 What's New in v2.16.0

* **Replies:** each report can be marked in Discord as accepted, postponed, rejected or solved, and the user sees it (needs the new `worker.js` and a bot).
* **Title and description** in two steps, up to 2500 characters, Spanish only.
* **Separate 30-minute cooldowns** for bugs and suggestions.
* **Clearer Discord messages:** colored type, game name and script version.
* **Rewritten help texts.**

## 🆕 What's New in v2.15.1

* **Clearer report window:** short text, a prompt to be detailed and a "what is sent" explanation.
* **Visible cooldown** in the Support section.
* **Tappable notifications:** new `AlClick` option, used to introduce Support once and to tell the user when they can send again.
* **Send status:** sending, sent, or not sent with the reason.

## 🆕 What's New in v2.15.0

* **Support module (on by default):** report and suggestion buttons in the built-in tab. Remove it with `Soporte = false`.
* **"Possibly outdated" warning:** set `Soporte = { PlaceVersion = N }`; when the game version goes up, the user is warned and the script keeps running.
* **Protected reports:** no links, 500 characters max, 1 per hour.
* **Fix:** the executor name is now also read through `identifyexecutor`.

## 🆕 What's New in v2.14.3

Polish of the animated entrances. No new controls, no options and no changes to the public API.

### 🛠️ Fixes

* **Notifications and modals (`Confirmar`, `Dialogo`) no longer grow or «settle» when the entrance ends.** A notification card started at 85% of its size and a modal box at 95%, and both grew to 100% while entering, so right at the end they were seen expanding a little. They now enter already at their final size: the notification only slides and the modal only fades in. Warnings (`Tipo = "Warning"`, `"Error"`, etc.) use the same card, so they behave the same. The notification exit does not change.
* **The accent stripe of notifications no longer touches the text.** The 3 px stripe and the text started at the same point, so the stripe covered the edge of the first letter. There are now 6 px of space between the stripe and the text.
* **The value of a `Label` that does not fit even in 60% of the row now wraps and makes the row grow.** Its height depended on `AutomaticSize`, which did not compute it correctly on the tested executor (Delta, Android): the text had no room and the row stayed at 32 px. The height is now measured with `TextService`, like the sidebar tabs. Values that fit on one line look the same as before.

### 🧪 Showcase

* **The showcase no longer depends on `readfile`.** It used to load the library with `loadstring(readfile("AlanUI.lua"))`, so on an executor without `readfile`, or without `AlanUI.lua` in its folder, it failed with «attempt to call a nil value» on line 7. It now downloads `AlanUI.lua` from GitHub with `loadstring(game:HttpGet(url))`, falls back to `request(url).Body` when there is no `game:HttpGet`, and shows a clear message if the download or compilation fails. Development mode with `readfile` is only enabled with `getgenv().ALANUI_LOCAL = true`.
* **Links between the READMEs fixed.** The English README pointed to `README_es.md`, which does not exist (the Spanish file is `README.md`), and so did the header comment of `AlanUI.lua`. Both now point to `README.md`.
* The section is renamed «Text, buttons, bars and entrances (v2.14.3)» and adds two tests: a notification and a modal, measuring the width of their box from the first frame until after the entrance (it must not change), and the space between the accent stripe and the text.
* «▶ Correr prueba» leaves its progress in the console and in `AlanUI_Vitrina_Progreso.txt` (current test, results so far and time) before each test: tests that open their own window replace the showcase and, with no window, no notifications appear; the file shows which test the run was on even if the game closes midway.
* The tests that type a number into a box and validate no longer open the system keyboard on touch: they release focus with `firesignal(caja.FocusLost, false)`. Without `firesignal` they use the usual way (`CaptureFocus`).
* **Fixed the end of «▶ Correr prueba».** When building the report the showcase read a `CARGA` variable that was never defined, so it errored right at the end and did not save the report, rebuild the showcase or launch the final notification. `CARGA` is now defined. The notification and modal tests now create their own window, because in the full run the previous one had already been destroyed and they failed with «notification not found» and «could not open the modal».

## 🆕 What's New in v2.14.2

Design polish on what already existed: no new controls, no options to turn on and no changes to the public API. Everything is automatic.

### 🆕 What's new

* **Text without cuts.** The interface no longer cuts texts that can grow with «…»: the value of a `Label` uses the width it needs (up to 60% of the row) and, if it still does not fit, wraps and the row grows; the sidebar tab names wrap and the button gets taller; the window title and subtitle use all the free width of the bar instead of 60%.
* **Highlighted title.** The window title uses the main text color and the AlanUI version in the subtitle is highlighted with the accent color (and follows the theme).
* **The bars of `Slider` and `RangeSlider` fill the full width of the row.** They used to stop about 160 px short of the right edge, and inside `Columnas` they were almost unusable. They now reach the edge of the row, with the same margin the compact layout already had.
* **A short tap on the bar moves the handle.** On a touch screen, tapping the bar of a `Slider` or `RangeSlider` (without dragging) moves the handle to the tapped point on release; in the `RangeSlider` the nearest handle moves. Dragging stays the same, and swiping vertically over a bar still scrolls the page without moving anything. With `SoloAlSoltar`, the `Callback` fires once per tap. With a mouse nothing changes: `Opciones.ClickDirectoEnBarras` still applies.

### 🛠️ Fixes

* **The title bar buttons (— minimize, ✕ close) and the expand/collapse button of mini mode shrank after the first touch.** Their touch area is enlarged with a `UIScale`, and the touch bounce (`Utils.ClickFeedback`) reused it and returned it to 1. The bounce now works around the scale that button has and returns to it.
* **A destroyed `Label` with `Actualizar` no longer leaves its entry in the auto-update loop.** The registry uses weak keys, but its closures reference the label itself, so the destroyed label could stay retained. The loop now removes the entry when the label no longer has a parent. A live `Label` updates exactly as before.
* **The tooltip «?» of a `Label` no longer sits on top of the value.** When the value grows, the «?» follows the right edge of the title and moves with it: when the value changes with `Set`, when the screen is rotated or when the text size changes. It applies to every control with a tooltip; one that does not change the width of its title keeps the «?» exactly where it was.

### 🧪 Showcase

* Section «Text, buttons, bars and entrances» with one test for each point above: the full `Label` value, a `Set` that widens it and returns, the tooltip «?», a sidebar tab with a long name, title and subtitle, the title bar buttons after a simulated touch (needs `firesignal`; without it the test is skipped and says so), and the bar at full row width in `Slider` and `RangeSlider`.
* A hands-on area for short taps (a real touch cannot be simulated): a `Slider` and a `RangeSlider` with `SoloAlSoltar` and a `Callback` counter.
* A button that opens a demo window with long values and tooltips.
* New test «Label with Actualizar»: checks that a `Label` with `Cada` updates while the window lives and stops being called once it is destroyed.

## 🆕 What's New in v2.13.3

Final review before publishing: a showcase failure, the published load method and documentation.

### 🛠️ Fixes

* **Showcase, "Animaciones" test.** It demanded zero intermediate sizes in `"ninguna"` mode, but the mode switch is applied in two instant steps in a row and one sample can land between them. Now a real animation is one that goes through 4 or more sizes, and an instant change, 2 or fewer.

### 🆕 What's new

* **The showcase loads the library the way it is published:** `loadstring(game:HttpGet(url))`, or `loadstring` with `request` if the executor has no `game:HttpGet`. With `getgenv().ALANUI_LOCAL = true` it uses `readfile("AlanUI.lua")` to test changes without uploading them (development mode). The "Carga de la librería" test and the report say which method was used, and the test fails if it is not the published one and development mode is not on.
* **`AlanUI.Animaciones` documented and tested.** `Fade`, `Slide`, `Scale` and `Bounce` already existed but were neither documented nor tested. They go through the same animation engine, so they respect `Opciones.Animaciones`.
* **Executor compatibility (approximate)** documented in a new section.
* The "Capacidades" test also checks `EsStudio`, `TieneTouch`, `TieneMouse`, `Tipo`, `EsTactil`, `EsEscritorio` and `EsTouchOnly`.


## 🆕 What's New in v2.13.2

It extends the capabilities AlanUI detects on its own, with no new public functions: everything is added to the `Capacidades`, the Features and the diagnostics that already existed.

### 🆕 What's new

* **`Capacidades.ProtectGUI` recognizes the hidden container of `gethui`** (and its aliases `get_hidden_gui` and `gethiddengui`), which is the current method on today's executors. It used to detect only `syn.protect_gui` and `protectgui`, so the Preinstalled tab warned "the GUI can be detected by anti-cheats" even when the GUI was already in the hidden container. `GetHUI` recognizes the same aliases, and the library uses them when choosing where to put the GUI.
* **`Capacidades.ArchivosCompletos`** (new): `true` if the executor exposes `isfile`, `isfolder`, `makefolder`, `delfile` and `listfiles` besides `writefile` and `readfile`. It shows up as the optional `ArchivosCompletos` feature in the diagnostics. The `SaveManager` already guarded each of those functions separately: this only makes it visible.
* **`Capacidades.Portapapeles`** (new): `true` if `setclipboard` or one of its aliases (`toclipboard`, `set_clipboard`) exists. The `SetClipboard` feature uses it, and `DiagnosticoCompleto(true)` and profile export copy with whichever alias exists.
* **`Capacidades.NavegacionGamepad`** (new): `true` if the engine has GUI navigation with the D-pad or stick enabled (`GuiService.GuiNavigationEnabled`). It is informative: AlanUI's buttons are `TextButton`, which the engine already makes selectable.
* **Lua memory and UI instances in the diagnostics.** `Profiler()` and `DiagnosticoCompleto` add `MemoriaLuaMb` (the Lua heap, separate from the client's total memory) and `InstanciasUI` (the live UI instances the library already counted). The System tab shows Lua memory next to the total.

The features are now 10.

### 🧪 Showcase

* New test "Capacidades: protección de la GUI, archivos completos, portapapeles y navegación". The "Profiler" and "DiagnosticoCompleto" ones check the new fields.


## 🆕 What's New in v2.13.1

It fixes the two failures in the 2.13.0 report (Delta, Android): one was a library defect and the other a test defect.

### 🛠️ Fixes

* **Mode switch (full ↔ mini) with `Animaciones = "fantasma"`.** The heavy-container rule made the window's size change instant, even though it happens with the content hidden and is cheap to animate. Now it animates in `"fantasma"` and `"tamano"`, and stays instant in `"ninguna"`. Changing the window's height or width with the content in view is still instant in `"fantasma"`.

### 🧪 Showcase

* "Animaciones" measured the window size at the wrong moment (the mode switch waits for its cover fade to finish). It now samples the size frame by frame and counts the intermediate sizes when changing the height and when switching mode.
* "Indicador de guardado" expected the dot to be gray when the window opens, but creating the controls writes their Flags, so it starts amber until the first autosave. It now checks the amber → green → gray cycle.


## 🆕 What's New in v2.13.0

It comes from the 2.12.9 report (the Preinstalled tab and a 125-control window on a Samsung S23) and from ten proposals from other AIs, of which three went in. Everything is additive and the new options keep the previous behavior, except `Animaciones`, which was explicitly requested.

### 🆕 What's new

* **One animation selector for the whole interface: `AlanUI.Opciones.Animaciones`** (`"fantasma"` by default). `"fantasma"`: the window minimizes and shows by animating a lightweight frame, and **size** changes of heavy containers (more than 80 descendants with their content in view: the window when its height or width changes, big sections) are applied at once; everything else (colors, slides, notifications, small controls) animates as always. `"tamano"`: everything is animated, including the real window's size (the 2.12.7 interface). `"ninguna"`: nothing is animated, not even spinning borders and gradients; everything changes at once, the cheapest for old devices. The reason: animating the size of a container with many controls forces the engine to recompute the layout of all of them on every frame.
* **`AnimacionVentana` now defaults to `"auto"`:** it follows `Animaciones`. With `"fantasma"`, `"tamano"` or `"ninguna"` it forces that mode only for minimizing and showing.
* **Theme from a color.** `ThemeManager:AplicarTema(Color3.fromRGB(200, 60, 90))` builds a full dark theme with that color as the accent (the backgrounds take its hue with low saturation and the text comes from luminance), and `AplicarTema({ Base = Color3, Claro = true })` a light one. It uses the same theme-application engine; the four status colors fill themselves in.
* **`AlanUI.Opciones.AutoContraste`** (`false` by default). With `true`, when a theme is applied, text (`Text` and `TextDark`) that does not reach a 4.5:1 contrast (WCAG AA) with the backgrounds (`Panel`, `Fila` and `Background`) becomes white or black, whichever gives more contrast.
* **`AlanUI.Opciones.IndicadorGuardado`** (`false` by default). With `true`, a small dot in the corner of the title bar shows the autosave state: gray with no changes, amber with pending changes and green for a few seconds after saving. It only appears if `AutoGuardar` is on. When the window opens it starts amber until the first save, because creating the controls writes their Flags.

The options are now 22.

### 🧪 Showcase

* New tests: "Animaciones: fantasma, tamano y ninguna", "Temas: derivado de un color y AutoContraste" and "Indicador de guardado". The selectors for the four options are in the Options section.
* "Registro" compared a tween's color with `==`; it now uses a tolerance (a `Color3` tween can end one millionth away from the target) and shows the color it got.
* The performance test now measures the three `Animaciones` modes.


## 🆕 What's New in v2.12.9

2.12.8 animated the window's `UIScale` when minimizing and showing it again, on the idea that `UIScale` does not force a layout recalculation. That was false: Roblox confirms that tweening a `UIScale` also triggers relayouts, and on a Samsung S23 the FPS dropped from 60 to about 43 in the Preinstalled tab when minimizing and maximizing. This version changes the animation at its root and fixes three showcase tests that were badly written.

### 🛠️ Fixes

* **Minimizing and showing no longer animate the real window.** Neither its `Size` (2.12.7) nor its `UIScale` (2.12.8): both force the engine to recompute the layout of every control on every frame. Now a lightweight frame (background and border, no children) is animated and the real window appears or disappears at once, a single time.
* **New option `AlanUI.Opciones.AnimacionVentana`** (`"fantasma"` by default). `"tamano"` animates the real window's size (the 2.12.7 behavior) and `"ninguna"` does not animate. On a very limited device, `"ninguna"` is the cheapest. The options are now 19.

### 🧪 Showcase

* **Three tests fixed** (the failures were in the tests, not in the library). "Formato escrito, Divider, Paleta y Columnas" compared `Color3` values as table keys (in Luau two equal `Color3` values are different keys). "Registro" did not wait for the restoration of the new window's saved theme to finish and registered an instance with no parent (`RegistrarInstancia` only destroys instances that have a parent, by design). "Dialogo MostrarCancelar" did not create a window, and `Confirmar` needs an active one.
* **Minimizar y Mostrar** is now tested in the three modes, and there is an informative test, "Rendimiento: FPS al minimizar y mostrar", that measures average FPS and worst-frame FPS in each mode with a heavy window, so you can compare on your device. The **Animación de la ventana** selector is in the Options section.


## 🆕 What's New in v2.12.8

This version comes from testing the showcase in Roblox Studio and on a mobile executor (Arceus X). It fixes four errors found by the extreme-values test, removes the hitch when showing a minimized window again, makes icons ready before they are seen, and adds an optional way to extend transparency to the controls. The showcase was reviewed end to end: every method, option, event and key of the interface now has a test, and repeated demos were removed.

### 🛠️ Fixes

* **Four errors with extreme values.** `ThemeManager:AplicarTema("NoExiste")` failed with "invalid argument #1 to 'pairs'": now an unknown theme, or a value that is neither a name nor a table, does nothing (and warns in ModoDev). `Ventana:CambiarTema(nil)` failed while building its notification and, with a name that does not exist, said "applied": now it does nothing if the theme does not exist. `AlanUI:Notificar(5)` failed ("attempt to index number with 'Id'"): a number is shown as the title. `Notificar({ Titulo = 123, Texto = {} })` tried to put a table into a text property: now a number or a boolean is shown as text and any other value is ignored. `Notificar` also works on a copy and no longer modifies the table you pass.
* **Hitch when minimizing and expanding again.** The window came back by animating its `Size`, which forces the engine to recompute the layout and text wrapping of every control on every frame (and from a width of 0 the text breaks into one letter per line). Now minimizing and showing animate the window's `UIScale` (from almost 0 to its scale), which is applied after layout and does not repeat it. The window's size no longer goes through 0 while it is minimized. The showcase test "Minimizar y Mostrar la ventana" checks that it comes back with the same size and scale. **This was replaced in v2.12.9** (see above): animating `UIScale` does not avoid the relayout either.
* **Icons that appeared late when scrolling fast.** The engine downloads each image the first time it is drawn. Now icons are requested in the background, in small batches and without repeating the same asset, right after they are created. Turn it off with `AlanUI.Opciones.PrecargarIconos = false`.
* **Icons with an empty or `0` id.** They are no longer requested from the engine (in Studio they left "ContentId: rbxassetid://0 failed" in the console): the `Respaldo` is used directly if there is one.

### 🆕 New options

* **`AlanUI.Opciones.TransparenciaEnControles`** (`false` by default). With `true`, the window's transparency (`CrearVentana({ Transparencia })` or the Appearance slider) is extended, softer (60% of the value), to the control rows and the slider bars, including the ones created afterwards. It does not touch modals or controls that already have their own transparency. With `false` it stays as before: only the background, the title bar and the sidebar.
* **`AlanUI.Opciones.PrecargarIconos`** (`true` by default). See above.

The options are now 18.

### 🧪 Showcase

* **Full coverage.** Tests were added for everything that had none: `Minimizar`/`Mostrar`, the `FlagCambiada` and `TipoCambiado` events, `RecalcularDerivadosEntorno`, `PuedeDeshacer`/`PuedeRehacer`, `Registrar`, `RegistrarInstancia`, `RegistrarDibujo`, `DesconectarYLimpiar`, `GuardarConfiguracion`/`CargarConfiguracion`, `SM:ListarUI`, `Seccion:Construir`, and the keys `MostrarCancelar`, `Proporcion`, `Separacion`, `AnchoMinimo`, `Escala`, `ImagenEscala`, `MaxCaracteres`, `OcultarContador`, `Decimales`, `Prefijo`, `Orientacion`, `PosicionInicial`, `TamanoMiniX`, `TamanoMiniY` and `Transparencia`. The options `AtajosHistorial`, `GuardarPosicionVentana`, `PrecargarIconos` and `TransparenciaEnControles` have their switch in the Options section.
* **No repeats.** The tests for `DiagnosticoCompleto` (three into one), `Profiler` (two into one), duplicated and Text-derived flags, and damaged profile and `Cargar` were merged; the `Temas` test absorbs the Neon theme one. The duplicated demos of tags, theme switching and notifications were removed, along with the repeated controls of "Verificación de cambios recientes" (their check steps moved to the tooltips of the original controls).


## 🆕 What's New in v2.12.7

This entry covers everything from 2.12.6 plus what 2.12.7 added. Together it brings four things: **Mini mode** and live mode switching, the **modular Preinstalled tab**, **full cleanup on close**, and a set of **diagnostics and validation** tools. **No public method, parameter, event or option was removed or renamed.** The few changes that may be noticeable in an existing script are gathered at the end of this section, under "What changed or was removed".

> ℹ️ This README described the library before Mini mode existed, so everything about Mini appears here for the first time. The fields are documented with their real values, checked against the code.

### 🛠️ Fixes

* **`Toggle` and `Casilla` with `Contenido`:** `Contenido = function(sub) sub:Slider("FOV", 0, 120, 90) end` adds controls that show below only while the switch is on (it honors the control's own `VisibleSi` and can be nested). The controls of `Columnas` now accept the short form too.
* **`AlanUI:Confirmar` with `Input`:** `Input = { Defecto = "", Placeholder = "", Area = false, Validar = function(text) return ok, message end, SoloLectura = false, Monoespaciado = false }` adds a text field. The text arrives as the second argument of the buttons' `Callback`, and if `Validar` returns `false, "message"` the modal stays open and shows the warning. `ObtenerTexto()` is on the returned object.
* **More keys on existing controls:** `Slider` with `Formato = function(value) return text end` (for example `"50 FPS"`), `Divider` with `Alto` (8 to 120), `ColorPicker` with `Paleta = { Color3, ... }` (up to 12 colors) and `CrearVentana({ Watermark = "My script | v1.0" })`, a draggable label that follows the theme. Without these keys nothing changes.
* **`Confirmar` with `Input`, cancel buttons:** `Validar` runs when any button except the cancel one is pressed (`BotonCancelar`, or a `Botones` entry with `Cancelar = true`), which closes without validating. If `Validar` fails with an error, it is logged and let through. Every button's `Callback` receives `(checked, text)`.
* **`Divider` with `Texto` and `Alto`, `Slider` with `Formato`:** with `Texto`, a `Divider`'s height never goes below 38. When typing in the box of a `Slider` with `Formato`, the first number in the text is taken (`"75 FPS"` applies 75).
* **ModoDev:** `Formato` and `Paleta` are recognized as valid keys. `OffsetHitboxY`, which nothing in the library ever read, no longer appears among them.
* **Maintenance:** `Columnas` and `Contenido` share a single sub-section implementation (columns now accept the short form this README already announced). Three unused local variables and a comment about `OffsetHitboxY` were removed. The showcase adds two tests: cancel without validating, and typed `Formato`, `Divider` with `Texto`, the 12-color cap on `Paleta` and columns in short form.
* **Documentation fixed:** `AlanUI.Eventos.ControlRegistrado` was listed as "reserved" and it does fire; there are 16 options, not 15; themes have 18 keys (14 base and 4 status ones); `ThemeManager:AplicarTema` was undocumented; `Watermark`, `Paleta`, `Formato`, `Alto` and `Contenido` are now also described in the Reference; the English README was brought to parity with the Spanish one, and its opening-splash duration was corrected (0.25s).
* **Search without accents or case:** "configuracion" finds "Configuración", in both the window search and the Dropdown search. The "No results" text shows what you typed.
* **Save names validated across `SaveManager`:** `Guardar`, `GuardarSilencioso`, `Cargar`, `CargarSilencioso`, `CambiarPerfil`, `Eliminar` and the interface ones (`GuardarUI`, `CargarUI`, `EliminarUI`) reject empty names, names over 60 characters or containing `/ \ : * ? " < > |`. They return `false` and leave it in `ObtenerErrores()`. It used to be checked only when duplicating, renaming, exporting and importing.
* **Tapping outside numeric and text boxes:** when focus is released without pressing Enter, `Slider` and `NumberStepper` apply the typed number if it is valid and different, or restore the previous one if not. `Input` runs its `Callback` on tapping outside if the text changed, on touch devices only; on PC it is still Enter.
* **Events:** disconnected connections are dropped on the next `Fire` instead of piling up.
* **Status colors of custom themes:** a theme that does not define `Exito`, `Aviso`, `Peligro` and `Info` receives a neutral set, light or dark depending on its background, instead of copying Negro's.
* **`Notificar` without an interface:** with ModoDev it warns in the console that the notification was dropped, instead of doing nothing.
* **Compatibility:** the fallback `task.spawn` for old executors keeps its arguments. `Keybind` detects the gamepad when each control is created, not only when the library loads.
* **Texts:** neutral Spanish (no voseo), accents in messages and "Close the interface" instead of "Delete the interface".
* **Tabs and sections as simple as controls:** `CrearTab` and `CrearSeccion` also accept a table with `Texto` (for example `CrearTab({ Texto = "Main", Icono = "@info" })` or `CrearSeccion({ Texto = "Combat", Colapsable = false })`) and have a default name when called without arguments. The usual form, with the name as text, does not change.
* **Window keyboard shortcuts (PC only):** besides `TeclaToggle` (`RightControl`, minimizes and restores as always), four combinations are on by default: `RightShift+H` hides or shows the whole interface, `RightShift+R` resets the script's values (asks for confirmation), `RightShift+L` calls `AlReejecutar` and `RightShift+Q` closes the interface (asks for confirmation). Change them in `AlanUI.Opciones.Atajos` or per window with `CrearVentana({ Atajos = { Cerrar = "RightShift+X" } })`; `false` turns one off and `Atajos = false` turns them all off. `RightShift` is used because pressing `RightControl` alone already minimizes: for the same reason, the history's `Ctrl+Z` and `Ctrl+Y` are best done with the left Ctrl. The combinations are listed under "Quick keys" in the Preinstalled tab.
* **Window transparency:** `CrearVentana({ Transparencia = 0.2 })` and a new slider in Appearance (0 to 60 %, saved with the interface settings). It makes the background, the title bar and the sidebar translucent; control rows stay opaque so they remain readable.
* **Sliding tab indicator:** when switching tabs, the accent bar slides from the previous tab instead of appearing at once, in both the side bar and the horizontal one.
* **Size of windows generated from another one:** a window created while another is still open and without its own `TamanoX`/`TamanoY` inherits the base size of the previous one, so they share the same automatic on-screen scale. It used to start at 560×340, and a window with a smaller base gets a larger `UIScale` than a big one, so its controls looked bigger. An explicit size still wins.
* **Close modal:** the "Close the interface?" modal (formerly "Delete") now uses `AlanUI:Confirmar` instead of a separate copy, so it follows its design. The Cerrar button takes the `danger` variant.
* **`SaveManager:Configurar(carpeta, carpetaUI)`:** optional second parameter to also change the interface-settings folder, which by design does not follow the profiles folder. Without it, nothing changes.
* **`MarcarComoUI`:** an unknown category (for example `"temp"`) warns in ModoDev. With no category or `"ui"` it works as before.
* **`CrearVentana({ Posicion = ... })`:** accepted as an alias of `PosicionInicial`.
* **Short form, on by default:** `CrearVentana("Title")`, `Notificar("Title", "Text")` and every control with the `Texto` as first argument (for example `Seccion:Toggle("Auto mode", false, callback)`). A Toggle goes from 6 lines to 1 and a minimal interface fits in 6. There is no switch: the usual table keeps working the same, and the short form is added on top. It is resolved at the single point every control already goes through.
* **Master control list:** the names of controls that can be locked, react to Mini mode, go in Columns, enter the schema or use their Text as Flag lived in five separate lists that had already drifted apart. They now come from a single table. `Construir` goes in Columns but is not a control, and `Grupo` stays out of the schema because that format cannot express its child buttons. Wrapped controls also expose `Instancia`, in addition to `Fila`.
* **Aliases:** `Locked` also reads `BloqueadoMotivo` (as `BloqueadoSi` already read `LockedTitle`) and `Label` accepts `Defecto` as an alias of `Valor`. `Tooltip` (pop-up help) and `Descripcion` (collapsible panel) remain different things.
* **Developer warnings:** ModoDev warnings are also kept in a separate list (cap of 50) so they never push out real errors. `AlanUI:ObtenerErrores()` returns what it always did, only errors; `ObtenerErrores("aviso")` returns the warnings. The console shows them as "Aviso" and `DiagnosticoCompleto` lists them in a separate block. `AlanUI.DebugMode = true` turns on ModoDev and the silenced errors: it is the single switch to see everything; `MostrarErroresEnUI` only affects the Callback errors shown on screen.
* **Options:** grouped by theme in the code and in this README (there are 22), with `TextoFijo` and `AtajosHistorial` documented. In ModoDev, assigning an option that does not exist (for example `EstiloVisul`) warns with a suggestion.
* **`NoGuardar`:** new control key (`NoGuardar = true`). That value is not saved in profiles, does not enter the history and `Resetear` does not touch it, like Label and Progreso. `AlanUI:MarcarComoUI(flag, "temporal")` does the same from outside; without the second argument it still marks as interface. Like `MarcarComoUI`, call it after `CrearVentana`.
* **Loading through a single path:** `SaveManager:Cargar`, `CargarSilencioso` and `CargarUI` share one implementation and keep their signatures. All of them keep the `.corrupto` copy for an unreadable file (`CargarUI` lacked it), clear the history when done (`Cargar` did not, so loading a profile stayed undoable), check Keybind conflicts and show a single summary warning if some controls could not be restored, instead of one per flag.
* **Preinstalled, `Excluir`:** `AgregarPestanaPreinstalada({ Excluir = { "Historial" } })` creates every module except those. `Modulos` keeps its meaning ("only those") and wins if both are passed. `AgregarModuloPreinstalado` still places a single module in any tab.
* **`AlanUI:Profiler({ PorClase = true })`:** besides the usual counters, returns `PorClase`, a `{ [ClassName] = count }` table of the interface objects, to see which classes weigh the most.
* **Text performance:** the size fit for `Truncar` labels now estimates the size and verifies it in a few steps instead of trying one point at a time, with the same result and fewer `TextService` calls. With `Opciones.TextoFijo = true` the per-label size and text listeners are no longer connected (the option is read when controls are created).
* **Themes:** every theme now carries semantic colors `Exito`, `Aviso`, `Peligro` and `Info` (darker in Blanco so they contrast). A theme that does not define them gets Negro's instead of inheriting the previous theme's. Three new themes: `Oceano`, `Ambar` and `Medianoche`, which show up in the selector by themselves.
* **Notifications and System tab:** the `Success`, `Warning` and `Error` types and the Performance, Health and Features states take their colors from the active theme.
* **Tooltips:** when the panel does not fit below the "?", it is placed above it.
* **History:** `Ctrl+Z` undoes and `Ctrl+Y` or `Ctrl+Shift+Z` redoes, with a short notification. It can be turned off with `AlanUI.Opciones.AtajosHistorial = false`. It does not act while typing in a text field.
* **Persistence:** when a profile holds invalid JSON, `SaveManager:Cargar` and `CargarSilencioso` keep a copy as `.corrupto` and warn, instead of letting the next autosave overwrite it.
* **Observability:** `DiagnosticoCompleto()` also returns `Historial`, `ErroresRegistrados` and `UltimoAutoguardado`, and the text report includes them.
* **Splash:** the "AlanUI" text follows the theme color.
* **Theme registry:** there were two `compactarRegistro` functions with different signatures, and the theme registry call resolved to the 2-argument one, raising an error inside the destroy handler and letting the registry grow. The 1-argument one is now `compactarRegistroMarcado`.
* **`AlanUI.Eventos.ControlRegistrado`** now fires when each control finishes being created, with a `{ Tipo, Flag, Texto }` table (`Flag` is nil when the control has none).
* **`SaveManager:CargarSilencioso(nombre, sinNotificar)`:** optional second argument to skip the notification. `CrearVentanaConSeguridad` uses it for the load that happens before the "New script detected" modal.
* **`CrearVentana({ ScriptId = "..." })`:** optional field. Without `NombreConfig`, the `ScriptId` (stripped of invalid characters) is used as `NombreConfig`, and `CrearVentanaConSeguridad` uses it for the "Don't ask again" preference. Without `ScriptId` nothing changes.
* **`AlanUI:Profiler({ Marca = "x", CompararCon = "y" })`:** named marks to compare against an earlier reading (up to 20, oldest discarded). `Profiler()` and `Profiler(true)` are unchanged.
* **Autosave:** `GuardarSilencioso` does not write when the file already holds exactly the same content.
* New option `AlanUI.Opciones.TextoFijo` (default `false`). When `true`, texts with `Truncar` keep their size instead of shrinking to fit; if they do not fit they are cut with an ellipsis. Tabs and row values keep the same font size. The showcase turns it on.
* `Label`: the entry in `AlanUI.Elementos[flag]` now also exposes `SetColor` and `SetTexto`, matching the control returned by `:Label()`. It used to have only `Set` and `Get`, so calling `AlanUI.Elementos["sys_rendimiento"].SetColor(...)` (the Performance row of the Preinstalled tab) raised `attempt to call a nil value` every cycle.
* Showcase: the first line loaded the showcase itself instead of the library and never assigned `AlanUI`, causing `attempt to index nil with 'Opciones'`. It now loads `AlanUI.lua` and stores it in `AlanUI`.

### 📱 Mini mode

`CrearVentana({ Mini = true })` creates a compact interface, meant for scripts with few controls:

- **Size:** 260 px wide by default (`TamanoMiniX`). The **height is automatic**: it fits the tab's content, with a minimum of 94 px and a maximum of `AlturaMaximaMini` (440 by default, and never more than 90 % of the screen). With `TamanoMiniY = 400` the height is fixed; with `TamanoMiniY = "auto"` automatic is forced. In a window that is **born** in Mini, `TamanoX` and `TamanoY` are also read as the Mini size when you don't pass `TamanoMiniX` / `TamanoMiniY`.
- **Scale:** `EscalaMini` (0.4 to 1.5). Without it, the scale is 0.6 on small screens and 0.85 on the rest, and the window never takes more than 94 % of the screen width. It can be changed live with `Ventana:CambiarEscalaMini`.
- **No tab bar and no search.** Only the first tab (the first one that isn't the Preinstalled tab) is reachable.
- **Compact controls:** `Slider`, `RangeSlider`, `NumberStepper` and `Input` use narrower value boxes, and margins drop from 12 to 6 px (10 px between sections instead of 22).
- **Its own header:** a ▲/▼ arrow next to the title, and on the right the **💾 Save** (saves the configuration and shows a notification), **⤢ Expand** (only if the window allows switching modes), **— Minimize** and **✕ Close** buttons. The subtitle and tags are not shown.
- **Folds with a tap:** tapping the title (a short tap, without dragging) folds the window down to just the header and unfolds it again. Dragging the header moves the window. `Plegado = true` makes it start folded; if you don't pass `Plegado`, whether you left it folded is remembered along with the position (needs `GuardarPosicion` on and file support).
- **Draggable edges:** 8 px strips on the left, right and bottom edges let you move the window without hunting for the header. They are active on Mini or switchable windows; `BordesArrastrables = true` enables them in full mode too, and `false` removes them.
- **`AutoCargar`:** loads the saved configuration when opening. It defaults to `true` in Mini and `false` in full mode; you can force it either way.
- **Preinstalled tab:** in Mini the full tab is not added (it takes space); if you want one of its modules, place it with `Ventana:AgregarModuloPreinstalado`.
- **Position:** in a window born in Mini it is remembered separately from the full-mode one (the file gets a `_mini` suffix).

```lua
local Ventana = AlanUI:CrearVentana({
    Titulo = "My Script",
    NombreConfig = "MyScript",
    Mini = true,
    PermiteAlternarModo = true,   -- optional: it's true by default in Mini
})
local Tab = Ventana:CrearTab("Main", "🏠")
local Sec = Tab:CrearSeccion("Controls", { Colapsable = false })

Sec:Toggle({ Texto = "Enable", Flag = "activo", Defecto = false })
Sec:Slider({ Texto = "Speed", Flag = "vel", Min = 0, Max = 100, Defecto = 50 })
Sec:Toggle({ Texto = "Full mode only", Flag = "extra", VisibleEnMini = false })
```

**`VisibleEnMini = false`** hides a control while the window is in Mini mode (and shows it again in full mode). All 18 controls accept it, as do `Divider`, `Parrafo` and also `Tab:CrearSeccion(name, { VisibleEnMini = false })`, which hides the whole section.

### 🔁 Switching mode live

- **`PermiteAlternarModo`** (`true` by default in Mini, `false` in full): lets the window go from one mode to the other **without being recreated**. In full mode a ⤡ button appears next to the minimize one; in Mini, the ⤢.
- **`Ventana:CambiarModo("mini")`** / **`Ventana:CambiarModo("completo")`** returns `true` if the switch started and `false` if not (already in that mode, an animation is running, or the window is minimized; and if the window doesn't allow switching it also warns in the console). Any mode other than `"mini"` / `"completo"` also warns and returns `false`. **`Ventana:ObtenerModo()`** returns `"mini"` or `"completo"`.
- **`TamanoXCompleto` / `TamanoYCompleto`** (560 / 340): the size a window born in Mini grows to. Conversely, `TamanoMiniX` / `TamanoMiniY` is the size it shrinks to.
- Switching to full creates the Preinstalled tab if it didn't exist yet (unless `PestanaPreinstalada = false`); switching to Mini selects the first tab that isn't the Preinstalled one. Controls with `VisibleEnMini = false` hide and reappear on their own.

### 🎛️ Fold and scale functions (Mini mode)

| Function | What it does |
|---|---|
| `Ventana:Plegar()` / `Ventana:Desplegar()` / `Ventana:AlternarPliegue()` | Folds or unfolds the window. They do nothing in full mode. |
| `Ventana:EstaPlegada()` | `true` if it is in Mini and folded; `false` otherwise. |
| `Ventana:CambiarEscalaMini(valor)` | Changes `EscalaMini` live (0.4 to 1.5). With `nil` it goes back to the automatic scale. Returns `false` if the window isn't in Mini. |

### 🧩 Modular Preinstalled tab

The Preinstalled tab is now built from **five modules**, and each one can be requested separately:

| Module | What it brings |
|---|---|
| `Sistema` | Executor, version, performance (FPS, frame time and traffic light), memory, health, environment diagnostics, a device-type override and the quick keys. |
| `Apariencia` | Theme, orientation, sizes, border, and remember/reset window position. |
| `Configuracion` | Save / load / delete the interface's own settings. |
| `Perfiles` | Script profiles: save, load, delete, duplicate, rename, export and import. |
| `Historial` | Undo / Redo. |

```lua
-- Only two modules in the automatic tab:
AlanUI:CrearVentana({ Titulo = "My Script", PestanaPreinstalada = { Modulos = { "Sistema", "Perfiles" } } })

-- Or a single module, inside your own tab (this also works in Mini):
local Tab = Ventana:CrearTab("Settings", "⚙️")
Ventana:AgregarModuloPreinstalado(Tab, "Perfiles")
```

- `Ventana:AgregarModuloPreinstalado(tab, name)` returns the tab, or `nil` with a console warning if the first argument isn't a tab, the module doesn't exist, or it was already created in another tab (**a module is created only once per window**).
- `Ventana:AgregarPestanaPreinstalada({ Modulos = {...} })` creates the tab with those modules. Without `Modulos` it brings every module that doesn't exist yet, and returns `nil` if none is left.
- The automatic tab still exists in full-mode windows, as before.

### 🧹 Clean close

- The ✕, `Ventana:Destruir()` and re-running the script now clean up **the same thing, completely**: connections, threads, `Drawing` objects, registered instances and the library's own GUIs.
- The **connections the library creates once when it loads** are also released (screen size, global drag, and the clock that updates automatic `Label`s). So with the interface closed, nothing is left listening to every mouse move or every frame. If `CrearVentana` is called again later, they re-attach by themselves.
- It is **safe to call twice**, and destroying an old window when a new one already exists **does not touch** the new one's registries. The thread running the cleanup (for example a callback that calls `Destruir()`) does not cancel itself.
- **What is kept on purpose:** the values of `AlanUI.Flags` (a script that keeps running can still read them). `AlanUI.Elementos` is emptied. **What is still yours:** connections you create without going through `RegistrarConexion` and friends, which the library doesn't know about.

### 🩺 Diagnostics and validation

- **`AlanUI:Profiler(true)`** compares the counters with the last time you called it and adds a `Comparacion` field to the result. See [On-Demand Profiler](#-on-demand-profiler-alanuiprofiler).
- **`AlanUI:DiagnosticoCompleto(true)`** builds a text report ready to paste into a bug report (version, build, mode, executor, environment, supported features, **every `AlanUI.Opciones` value**, Profiler and the last 5 errors) and copies it to the clipboard. This function already existed but wasn't documented: see [`AlanUI:DiagnosticoCompleto`](#-alanuidiagnosticocompleto).
- **Automatic duplicate-Flag warning:** if two controls use the same `Flag`, the console warns that the first one is no longer reachable with `ObtenerElemento`. It costs nothing and is always on.
- **`AlanUI.Opciones.ModoDev = true`** (off by default): when each control is created it warns about keys the library doesn't know, with a suggestion (`Defaut` → "did you mean `Defecto`?"). It also warns if a `Set` on a `Dropdown` in `Multi` mode receives options that don't exist. `AlanUI.DebugMode = true` turns it on too.

### ✨ Control and option improvements

- **`Dropdown`:** `Placeholder` (text shown when nothing is selected; without it, it still says "Ninguno") and `ObtenerOpciones()` (returns a **copy** of the current list).
- **`Slider` and `RangeSlider`:** `Sufijo` can now be a **function** `(value) -> text`, for suffixes that change with the value (for example " m" up to 1000 and " km" after). With a fixed text it works as always.
- **`AlanUI.Opciones.MaxColaNotificaciones`** (`50`): cap on the queue of notifications waiting for room, so a script that notifies in a loop doesn't fill the memory. `0` = no cap.

### 🔧 New parameters in controls and notifications

All of them are optional: without them, every control behaves exactly as before.

| Parameter | Where | What it does |
|---|---|---|
| `SoloAlSoltar = true` | `Slider`, `RangeSlider` | The value, Flags and text update live while you drag, but the `Callback` is called **only once, on release**, with the final value (and only if the value changed). Useful for heavy callbacks: remotes, HTTP, calculations. |
| `Callback` inside an option | `Dropdown` | A rich option (`{ Titulo = "Heal", Callback = function(option, checked) ... end }`) can carry its own `Callback`; it runs **after** the general `Callback`. |
| `Id` | `AlanUI:Notificar` | If a notification arrives with the same `Id` as another one that is still visible, it **updates that card** (text and timer) instead of stacking another. If the other one is still waiting in the queue, its content is replaced. |
| `BloqueadoSi` / `BloqueadoMotivo` | any control | A function that returns `true` to **lock** the control (same as `Lock()`) while it holds. It is evaluated when the control is created and every time a Flag changes, like `VisibleSi`. |
| `Neon` theme | `AlanUI.ThemeManager` | Near-black, neon-red accent and high-contrast text. It appears in the theme selector. It only changes colors: corner shape is not part of a theme. |

```lua
SettingsSection:Slider({ Texto = "Distance", Min = 0, Max = 500, Defecto = 100, SoloAlSoltar = true,
    Callback = function(v) AdjustRemote:FireServer(v) end })      -- one call per gesture, not a hundred

SettingsSection:Dropdown({ Texto = "Action", Opciones = {
    { Titulo = "Heal",   Callback = function(op, checked) print(op, checked) end },
    { Titulo = "Attack", Callback = function(op) end },
}})

AlanUI:Notificar({ Id = "download", Titulo = "Download", Texto = "Step 3/5" })   -- if "download" is still visible, it updates

SettingsSection:Slider({ Texto = "Range", Min = 0, Max = 100, Defecto = 50,
    BloqueadoSi = function() return not AlanUI.Flags["manual_mode"] end,
    BloqueadoMotivo = "Turn on manual mode" })
```

**`BloqueadoSi` details:** it only unlocks what it locked itself. A control born with `Locked = true` (or one you locked by hand with `Lock()`) is not unlocked just because the condition stops holding. If the function fails, the error is logged and the control isn't locked.


### 🎨 Modern visual style (optional)

`AlanUI.Opciones.EstiloVisual` (or `CrearVentana({ EstiloVisual = "moderno" })` for a single window) chooses between `"clasico"` (the usual look, **the default**) and `"moderno"`. The modern one changes **only the visuals**; no control, function or event behaves differently.

| Element | Classic | Modern |
|---|---|---|
| Help button `?` | Solid blue circle | Faint circle with the sign in the accent color; it lights up on hover. The tap area doesn't change (20 px), and it is not hidden on touch. |
| Close button `✕` | Always red | Gray; it turns red on hover or when tapped. |
| Active tab | Soft tint (0.88) | Pill: more marked tint (0.78) and fully rounded corners. |
| Notifications | Close by themselves after a time | With a mouse, the timer **pauses** while the cursor is over it and continues on leave. No pause on touch. |
| Search box | "🔍 Buscar..." text | "Buscar..." with a vector magnifier (no emoji). |
| Sistema module states (performance, health, supported features) | 🟢 🟡 🔴 emojis | A "●" dot and the value painted in the state's color. |
| Space between sections | 22 px between sections and 12 px between controls | 26 px and 14 px (unchanged in Mini windows and in windows that can switch to Mini). |

```lua
AlanUI.Opciones.EstiloVisual = "moderno"            -- for every window you create afterwards
-- or just for one:
local Ventana = AlanUI:CrearVentana({ Titulo = "My Script", EstiloVisual = "moderno" })
```

What does **not** change, on purpose: `AlanUI.Opciones.IconosPropios` stays off by default (whether the icons load depends on their assets being approved on Roblox; if they don't load, the emoji shows), row heights (each control sets its own, sized for the minimum touch target) and borders (rows no longer carry a border: only the window and a few small elements do). The style is read **when the window is created**; to change it you have to create the window again.


### 🐛 Fixes

- **`ObtenerElemento(flag):Set(v)` with a colon failed** (it took the element table as the value and rejected it). `Set` now accepts both `elem.Set(v, ...)` and `elem:Set(v, ...)`, like the object each control returns.
- **A control with a repeated `Flag` lost its default value:** by replacing another one without going through the registry, `Resetear()` didn't reset it. It is now registered with its own default value. The repeated-Flag warning also covers the `Flag` derived from `Texto`.
- **Three races between timers and animations:** a `Keybind` capture's timeout could cancel a **new** capture (and drop its connection); collapsing and expanding a section several times in a row let an old timer touch the current animation; and pressing an `Async` button again before the previous spin ended left two spin loops running at once. All three now use a generation number that invalidates the earlier ones.
- **The connection and thread registries grew without limit** with anything used many times (an `Async` button, a `Keybind` capture): every already-dead entry stayed listed until the window closed. Now, every 64 additions, the ones that already ended are dropped. What gets cleaned on close doesn't change.
- **`Ventana:Destruir()` and the ✕ didn't disconnect registered connections** until the next `CrearVentana` call. They now clean them up immediately (see "Clean close").
- **`Ventana:Destruir()` on an old window** (when a new one already existed) emptied the new window's registries. It no longer does.
- **`SM:CargarUI`** restored interface flags even when their control didn't exist; with the modular Preinstalled tab (or without it, in Mini) that could leave stray values. It now only restores flags whose control exists.
- **`Orientacion = "horizontal"`** is no longer ignored when the window is born in Mini: it is honored when switching to full mode.
- **Documentation:** this README said "17 control types", but there are 18; and the `AlanUI.Opciones` table left out `BordeAdaptativo`, `MicroInteracciones`, `ClickDirectoEnBarras` and `IconosPropios`. Fixed.

### ⚠️ What changed or was removed (v2.12.6)

**Nothing in the public API was removed.** What follows are internal changes to the Preinstalled tab and to Mini-mode defaults, which only affect a script that already read those controls by their `Flag` or relied on those values:

- **Flags removed from the Preinstalled tab:** `sys_fps`, `sys_frametime`, `sys_estado` and `diag_ejecutor`. Performance is now **a single `Label`** with the flag `sys_rendimiento` (for example `60 FPS · 16 ms · 🟢`), and the executor appears only once (`sys_exec`). If your script read any of the removed flags with `ObtenerElemento`, use `sys_rendimiento`.
- **From 7 sections to 5 modules:** "Information", "Environment diagnostics" and "Keyboard shortcuts" were merged into the **Sistema** module. "Configuration" is now called "Configuración de la interfaz".
- **The quick keys show the real key:** they used to always say "RightCtrl"; they now show the one you defined with `TeclaToggle`.
- **`Ventana._pestanaSistema`** points to where the Sistema module was created, and can be `nil` if it wasn't created.
- **Mini mode's default height is automatic** (in the undocumented intermediate version it was a fixed 440 px). For the previous fixed height: `TamanoMiniY = 440`.

---


## 📚 API Reference

### Elements (go inside a Section)

> ✍️ **Short form (v2.12.7):** every control accepts the `Texto` as the first argument instead of a table. Functions are taken as `Callback` and the other values go in this order. The usual table keeps working the same.
>
> | Control | Argument order |
> |---|---|
> | `Boton` | `("Text", callback)` |
> | `Toggle`, `Casilla`, `Input`, `TagInput`, `ColorPicker`, `Keybind`, `Progreso` | `("Text", default, callback)` |
> | `Slider`, `RangeSlider`, `NumberStepper` | `("Text", min, max, default, callback)` |
> | `Dropdown`, `RadioGroup` | `("Text", options, default, callback)` |
> | `Label` | `("Text", value)` |
> | `Parrafo` | `("Title", "Content")` |
>
> Example: `Seccion:Dropdown("Weapon", {"Sword", "Axe"}, "Sword", function(v) print(v) end)`. Without `Flag`, the `Texto` acts as the Flag, as always.
>
> A `nil` takes its place: `Slider("Speed", nil, 100)` keeps the default `Min` and sets `Max`. Optional fields (`Tooltip`, `VisibleSi`, `Locked`...) go in the table form.

> 🧠 **Before you start — 4 words you'll see in EVERY element:**
>
> - **`Flag`** — the unique "ID tag" for that control. AlanUI uses this name to save and recover its value (e.g. if the user turned a Toggle on, the Flag is what lets AlanUI remember that and restore it next time the script opens). Think of it like a label on a box: without a label you can't find it or know what's inside. If you don't set one, AlanUI auto-generates one, but then you won't be able to easily access that value from your own code — **it's always good practice to set your own**, lowercase and without spaces (e.g. `"auto_mode"`).
> - **`Defecto`** — the starting value the control shows the first time the interface opens, before the user touches it. `Defecto = false` on a Toggle means it starts off; `Defecto = 16` on a Slider means it starts at 16.
> - **`Callback`** — the function that runs automatically every time the user interacts with the control. This is where you write what should happen when the user toggles it, moves the slider, types something, etc. The value the user just picked arrives as a parameter inside that function (in the examples it's usually called `estado`, `valor`, or `v` — you choose the name).
> - **`Texto`** — simply what's displayed on screen next to the control.

> 🔀 **Also, ANY element accepts `VisibleSi` (optional, v2.7+):** a function that returns `true` or `false`. If it returns `false`, the whole row hides — built so a control can depend on another one's state (e.g. "Distance" only visible while "Auto Farm" is on). It re-evaluates automatically whenever any flag changes, no need to declare which one it depends on. See the full example under "What's New in v2.7" above.

> 📱 **And also `VisibleEnMini` (optional, v2.12.6):** any control, `Divider` or `Parrafo` accepts `VisibleEnMini = false` to hide while the window is in Mini mode and reappear in full mode. See [Mini mode](#-mini-mode).
>
> 🔒 **And `BloqueadoSi` (optional, v2.12.6):** like `VisibleSi`, but instead of hiding the row it **locks** it (same look and API as `Lock()`) while the function returns `true`. `BloqueadoMotivo` is the text shown as the reason.

> 💬 **And also `Tooltip` (optional, universal):** any control accepts `Tooltip = "help text"` — a "?" circle (or long-press on mobile). Not exclusive to any one control; works on Toggle, Slider, Dropdown, Boton, Input, RadioGroup, Progreso, ColorPicker and Keybind.

> 🔒 **Also `Locked` / `LockedTitle` (optional, v2.12.5+):** interactive controls (`Boton`, `Toggle`, `Casilla`, `Slider`, `RangeSlider`, `NumberStepper`, `Input`, `TagInput`, `Dropdown`, `RadioGroup`, `ColorPicker`, `Keybind`) accept `Locked = true` to be created locked, with `LockedTitle = "VIP only"` as the visible reason. See "Control locking and highlighting" below.

#### 0. CrearSección (container for controls)

`Tab:CrearSeccion(nombre, cfg)` groups related controls inside a tab. By default the section is collapsible (see What's New in v2.12).

**Optional second parameter (`cfg`):**

| Field | Effect |
|---|---|
| `Colapsable` | `false` disables the collapse: the header goes back to a plain text label, identical to the pre-v2.12 behavior. Default: `true`. |
| `ColapsadaPorDefecto` | `true` starts the section collapsed. Only takes effect if the section is collapsible. Default: `false`. |
| `VisibleEnMini` | `false` hides the whole section while the window is in Mini mode (v2.12.6). Default: visible. |

```lua
local Section = Tab:CrearSeccion("Combat")                        -- collapsible (default)
local Fixed   = Tab:CrearSeccion("Notes", { Colapsable = false }) -- text-only header
local Advanced = Tab:CrearSeccion("Debug", { ColapsadaPorDefecto = true })
```

#### 1. Toggle
A binary switch (on/off), perfect for enabling/disabling continuous features — for example, a mode that keeps running until you turn it off.

```lua
SeccionCombate:Toggle({
    Texto = "Auto Mode",       -- What the user sees next to the switch
    Flag = "auto_mode",        -- Unique ID to save/recover this value
    Defecto = false,           -- Starts off
    Callback = function(estado)
        -- "estado" arrives as true or false, depending on whether the user turned it on or off
        print("Auto Mode:", estado)
    end
})
```

> 🆕 **Mutual exclusion with `Desactivar`:** both `Toggle` and `Casilla` accept `Desactivar = {"otherFlag1", "otherFlag2"}` — a list of Flags of **other** Toggle/Casilla controls that turn off automatically when this one turns on. It is the pattern people look for to build something like "Farm / PvP / Raid" where only one can be active at a time. Three important details:
> - It only works **between** `Toggle` and `Casilla` — it does not apply to `RadioGroup`, `Dropdown` or any other control (`RadioGroup` is already single-choice by design).
> - It only fires in the **turn-on** direction: turning this control off does not turn anything back on.
> - The `Callback` of the control that turns off **does run** (it receives `false`) — it is not a silent turn-off.
>
> ```lua
> SeccionCombate:Toggle({
>     Texto = "Farm Mode", Flag = "farm_mode",
>     Desactivar = {"pvp_mode", "raid_mode"},
>     Callback = function(v) print("Farm:", v) end,
> })
> ```

> 🆕 **Keybind shortcut with `Tecla`:** both `Toggle` and `Casilla` accept `Tecla = Enum.KeyCode.X` so the user can toggle the control with a key, besides tapping it with the mouse/finger.
>
> ```lua
> SeccionCombate:Toggle({ Texto = "Auto Mode", Flag = "auto_mode", Tecla = Enum.KeyCode.F })
> ```

> 🆕 **Controls that show only while the switch is on (`Contenido`, v2.12.7):** `Toggle` and `Casilla` accept `Contenido = function(sub) ... end`. Inside it, `sub` creates controls (in the usual form or the short form) that live in their own frame below the row and are visible only while the control is on. It honors the control's own `VisibleSi` and can be nested.
>
> ```lua
> SeccionCombate:Toggle({
>     Texto = "Aimbot", Flag = "aimbot",
>     Contenido = function(sub)
>         sub:Slider("FOV", 0, 120, 90)
>         sub:Toggle({ Texto = "Prediction", Flag = "aimbot_pred" })
>     end,
> })
> ```

#### 2. Slider
Smooth numerical range adjustment with defined bounds.

```lua
SeccionCombate:Slider({
    Texto = "WalkSpeed",
    Min = 16,
    Max = 500,
    Incremento = 5,       -- Value steps by 5 (default 1)
    Sufijo = " studs/s",  -- Appended to the shown number
    Defecto = 16,
    Callback = function(valor)
        game.Players.LocalPlayer.Character.Humanoid.WalkSpeed = valor
    end
})
```

> 🆕 **Step marks with `Pasos = true`:** draws visual tick marks at each `Incremento` step.

> 🆕 **Handle (v2.12.5+):** the `Slider` shows a circle at the end of the fill to see where the value is. Its size follows the bar's height. `Manija = false` removes it.

> 🆕 **`Sufijo` as a function (v2.12.6):** besides a fixed text, `Sufijo` can be a function `(value) -> text`, for suffixes that change with the value. If the function fails or doesn't return text, no suffix is shown. With a function, what the user types in the box is read by stripping the trailing non-numeric text (`1500 km` → `1500`).

> 🆕 **`Formato` (v2.12.7):** `Formato = function(valor) return valor .. " FPS" end` completely replaces the text of the value box (instead of "number + `Sufijo`"). When typing in the box, the first number in the text is taken, so `"75 FPS"` applies 75. If the function fails or returns no text, the usual format is used.
>
> ```lua
> SeccionCombate:Slider({
>     Texto = "Distance", Min = 0, Max = 2000, Incremento = 10, Defecto = 500,
>     Sufijo = function(v) return v >= 1000 and " km" or " m" end,
> })
> ```

> 🆕 **`SoloAlSoltar = true` (v2.12.6):** the `Callback` is called only once, when the bar is released, with the final value. The value, Flags and text keep updating live. Typing in the box or calling `Set` changes nothing: those paths still fire the `Callback` immediately, as always.

#### 3. Dropdown
A selectable list. Automatically adds a search bar if there are more than 8 options (not configurable — always that threshold).

```lua
SeccionCombate:Dropdown({
    Texto = "Movement Method",
    Opciones = {"Tween", "Set PrimaryPart CFrame", "Instant Teleport", "Safe Jump"},
    Defecto = "Tween",   -- Which option is selected when the interface opens
    Callback = function(opcionSeleccionada)
        print("Active method:", opcionSeleccionada)
    end
})
```

> ⚠️ **Note on `Defecto = "Tween"`:** "Tween" here is just one of the strings in `Opciones`, not an animation AlanUI runs — `Defecto` must always be a string that already exists in `Opciones`. Your own `Callback` is what decides what to do based on the chosen option.

> 🆕 **Multi-select with `Multi`:** adding `Multi = true` lets the user check several options at once. With `Multi`, `Defecto` stops being a plain string and becomes a **table** of the options that start checked, and the `Callback` receives a table (`{option = true, ...}`) instead of a string.
>
> ```lua
> SeccionCombate:Dropdown({
>     Texto = "Active effects",
>     Opciones = {"Fire", "Ice", "Poison"},
>     Multi = true,
>     Defecto = {"Fire"}, -- table, not a string
>     Callback = function(selected)
>         for effect, active in pairs(selected) do print(effect, active) end
>     end
> })
> ```

> 🆕 **Rich options (v2.12.5+):** each entry in `Opciones` can be, besides a string, a table `{ Titulo = "Sword", Descripcion = "High damage", Icono = "⚔️", Locked = true, LockedTitle = "Level 20" }`. An entry `{ Tipo = "Divider" }` draws a separator line between groups of options. Duplicate titles are ignored with a warning. Locked options show 🔒 and their reason, and cannot be selected.
>
> ```lua
> SeccionCombate:Dropdown({
>     Texto = "Weapon",
>     Opciones = {
>         "Fists",
>         { Tipo = "Divider" },
>         { Titulo = "Sword", Descripcion = "High damage", Icono = "⚔️" },
>         { Titulo = "Axe",   Descripcion = "Slow", Locked = true, LockedTitle = "Level 20" },
>     },
>     Defecto = "Fists",
> })
> ```

> 🆕 **`Placeholder` (v2.12.6):** the text shown while nothing is chosen. Without it, it still says "Ninguno". It works the same with `Multi`.
>
> ```lua
> SeccionCombate:Dropdown({ Texto = "Weapon", Opciones = { "Sword", "Bow" }, Placeholder = "Pick a weapon..." })
> ```

> ⚠️ **`Set` in `Multi` mode expects a `{ Option = true }` table**, the same shape `Get` returns and the `Callback` receives. `Defecto` does accept a list (`{ "Fire" }`), but passing a list to `Set` selects nothing. With `AlanUI.Opciones.ModoDev = true`, `Set` warns in the console if it receives a list or names that aren't in `Opciones` (it doesn't filter them: they are saved anyway).


> 🆕 **Per-option `Callback` (v2.12.6):** a rich option can carry its own `Callback`, which receives `(optionName, checked)` and runs **after** the general `Callback`. In `Multi` mode, `checked` tells whether the option ended up checked or unchecked. An error in that `Callback` is logged and doesn't stop the menu from closing.
>
> ```lua
> CombatSection:Dropdown({ Texto = "Action", Opciones = {
>     { Titulo = "Heal", Callback = function(op, checked) print(op, checked) end },
>     "No own callback",
> }})
> ```


#### Dynamic Dropdown options
A `Dropdown` can change its option list **after** it was created — useful for lists that depend on the game (players, weapons, saved profiles). The returned control exposes five functions:

```lua
local dd = SeccionCombate:Dropdown({ Texto = "Target", Opciones = { "None" }, Defecto = "None" })

dd.ActualizarOpciones({ "Ana", "Beto", "Carla" })  -- replaces the WHOLE list
dd.AgregarOpcion("Dani")                            --> true  (false if empty text or already there)
dd.EliminarOpcion("Beto")                           --> true  (false if it wasn't there)
dd.LimpiarOpciones()                                -- empties the list
dd.ObtenerOpciones()                                --> copy of the current list (modifying it doesn't affect the control)
```

- `AgregarOpcion` and `EliminarOpcion` accept being called with `.` or `:`. **`ActualizarOpciones` and `LimpiarOpciones` are called with a dot** (`dd.ActualizarOpciones(list)`), like the rest of the library.
- `AgregarOpcion` only adds **plain texts**. For options with a description, icon or lock (see "Rich options"), use `ActualizarOpciones` with the full list.
- If the selected option is **no longer** in the new list, the selection is cleared (the `Flag` becomes `nil`) and the `Callback` is **not** run. In `Multi` mode only the options that still exist are kept.
- Buttons that still exist are reused: only the ones that changed are created or destroyed.
- If the list grows past a certain size, the search box appears by itself.

#### 4. Button (`:Boton()` in code)
Triggers a function immediately on click. Note the method itself is named `Boton` (Spanish) — like the rest of the library's method names.

```lua
SeccionCombate:Boton({
    Texto = "Run Action",
    Callback = function()
        print("Action executed.")
    end
})
```

> 🆕 **Optional icon (v2.10+):** add `Icono = "💾"` (an emoji or unicode character) to get a button like "💾 Run Action" — it's just prepended to the text, no extra instance created.

> 🆕 **Right-aligned text with `Interact` (v2.12.5+):** `Interact = "Ctrl+K"` shows a short text on the right side of the button (in the accent color). The returned control exposes `SetInteract(text)` and `GetInteract()` to change it live.

> 🆕 **Async with `Async`:** adding `Async = true` shows a loading spinner on the button while the `Callback` is running and blocks it against repeated taps (if the user taps again while it is already running, nothing happens) — useful for slow Callbacks (an HTTP request, reading/writing a large file).
>
> ```lua
> SeccionCombate:Boton({
>     Texto = "Sync data",
>     Async = true,
>     Callback = function()
>         task.wait(2) -- something slow
>     end
> })
> ```

#### 5. Keybind
Lets the user assign (or reassign) a keyboard key to trigger an action, without you having to write any key-capture logic yourself — AlanUI already handles that internally.

```lua
SeccionCombate:Keybind({
    Texto = "Activate feature",
    Defecto = Enum.KeyCode.E,   -- Key it starts assigned to (the user can change it)
    Callback = function(tecla)
        -- Called every time the assigned key is "pressed"
        print("Key pressed.")
    end
})
```

> ⌨️ **How this actually works:**
>
> Yes — if the script is running on **PC**, AlanUI **does automatically detect** physical keyboard keys. Here's the flow:
>
> 1. The element shows the currently assigned key (e.g. "E") in a small button.
> 2. The user clicks that button. This puts the Keybind into "listening mode."
> 3. The **next key** the user presses on their keyboard is automatically captured and assigned as the new key — you don't need to write any code for this, it's already built into the library.
> 4. From then on, every time the user presses that key in-game, your `Callback` runs.
>
> **Special case — no physical keyboard available (phone with no controller connected):** AlanUI's code checks whether the device has a keyboard or gamepad available. If neither is present (touch-only mobile), the Keybind stops waiting for a key press — since one would never arrive — and the button automatically turns into a direct-action button instead: each tap on screen is equivalent to "pressing" the assigned key. This is fully automatic; you don't need to configure anything differently for mobile.

> 🆕 **Modifier combinations (v2.9+):** adding `ConModificadores = true` changes the value from a plain `Enum.KeyCode` to a table `{KeyCode, Ctrl, Shift, Alt}` — useful for shortcuts like "Ctrl+Shift+F". See the full example under "What's New in v2.9" above.

> 🆕 **The `Callback` doesn't fire on assign (v2.11.2+):** assigning or reassigning the key does **not** run the `Callback` — only pressing it afterward in-game does. If you need to react at the exact moment of assignment too, listen to `AlanUI.Eventos.FlagCambiada` for that specific flag.

> ⚠️ **Conflict detection (v2.11.2+):** if you assign a key that's already used by another `Keybind` in the same window, a notification warns you which one — the assignment isn't blocked and the other `Keybind` isn't touched automatically, both keep the same key. Also checked when loading a saved profile that already had the conflict.

> 🆕 **Key modes — `Modo` (v2.12.5+):** the `Callback` can receive the key (as always), the "held down" state, or a state that alternates.
>
> ```lua
> SeccionCombate:Keybind({ Texto = "Crouch", Flag = "crouch", Defecto = Enum.KeyCode.C, Modo = "Hold",
>     Callback = function(pressed) print(pressed and "down" or "up") end })
>
> local kb = SeccionCombate:Keybind({ Texto = "Fly mode", Flag = "fly", Defecto = Enum.KeyCode.V, Modo = "Toggle",
>     Callback = function(on) print("Fly:", on) end })
> print(kb.GetEstado(), AlanUI:ObtenerFlag("fly_estado"))
> ```
>
> | `Modo` | The `Callback` receives | Notes |
> |---|---|---|
> | `"Press"` (default) | the assigned key | As always. |
> | `"Hold"` | `true` on press and `false` on release | On a phone without a keyboard, "hold" means keeping your finger on the button (in this mode a long press no longer rotates the key). |
> | `"Toggle"` | `true` / `false`, alternating on every press | The assigned key is still the Flag's value (saved as always). The state lives in the `"<Flag>_estado"` flag, which is **not** saved in profiles. The returned control adds `GetEstado()` and `SetEstado(bool)`. |
>
> In `"Hold"` and `"Toggle"` the `Callback` talks about **state**, so assigning or restoring a key (for example when loading a profile) does **not** run it. The row title shows `[Hold]` or `[Toggle]`. An unknown mode warns in the console and uses `"Press"`.

#### 6. ColorPicker
Opens a sub-menu to pick a custom RGB color.

```lua
SeccionCombate:ColorPicker({
    Texto = "Main Color",
    Defecto = Color3.fromRGB(255, 0, 0),
    Callback = function(nuevoColor)
        print("New color selected:", nuevoColor)
    end
})
```

> 🆕 **Hex field (v2.9+):** below the R/G/B sliders there's a `#RRGGBB` field (also accepts `#RGB`) that syncs both ways with the sliders — no extra config needed, it's included by default.

> 🆕 **Common color palette (v2.10+):** above the sliders there's a row of 8 swatches (red, green, blue, yellow, magenta, cyan, white, black) — one click applies the color instantly. No extra config needed either.

> 🆕 **`Paleta` (v2.12.7):** `Paleta = { Color3.fromRGB(255, 0, 0), ... }` replaces the 8 common colors with your own (up to 12; extras are ignored, and if none is a `Color3` the usual ones are used).

> 🆕 **`Estilo = "2D"` (v2.12.5+):** besides the usual style (`"RGB"`), the `ColorPicker` can show a **saturation/value square** and a **hue bar**, keeping the Hex field and the swatches.
>
> ```lua
> SeccionCombate:ColorPicker({ Texto = "2D color", Flag = "color2d", Estilo = "2D", Defecto = Color3.fromRGB(220, 90, 90) })
> AlanUI.Opciones.ColorPickerEstiloPredeterminado = "2D" -- for ColorPickers created later without 'Estilo'
> ```
>
> It's **optional**: without `Estilo`, `AlanUI.Opciones.ColorPickerEstiloPredeterminado` is used, which defaults to `"RGB"`. The 2D panel is taller (170 px instead of 126). While you drag inside the square the page doesn't scroll, and the hue is kept when passing through grays or black.

#### 7. Checkbox
A visual alternative to Toggle: a classic checkbox to check/uncheck.

```lua
SeccionCombate:Casilla({
    Texto = "Enable Safe Feature",
    Flag = "safe_feature",
    Defecto = false,
    Callback = function(valor)
        print("Checkbox checked:", valor)
    end
})
```

#### 8. Info Paragraph
A purely visual element for notes, warnings, or credits.

```lua
SeccionCombate:Parrafo({
    Titulo = "⚠️ WARNING",
    Contenido = "Use this script at your own risk.",
    RichText = false -- supports rich text if enabled
})
```

> 🆕 **Extra `Parrafo` fields (v2.12.5+):** `ImagenUrl` (a banner above the text, with `ImagenAlto` between 40 and 300, default 110, and `ImagenEscala = "Fit"` or crop by default), `MiniaturaUrl` (a thumbnail on the right) and `Botones = { { Texto, Variante, Callback }, ... }` (a row of buttons under the text; `Variante` can be `"primary"` or `"danger"`). Images are passed as `rbxassetid://...`. The returned control exposes `Set(text)`, `Instancia` and `Botones`.

#### 9. Label (Read-only)
Shows informational text with a value on the right that you can update from code (e.g. an FPS counter or a status). Not interactive for the user — it's updated with `Set()`.

```lua
local lblEstado = SeccionCombate:Label({
    Texto = "Server Status",
    Flag = "server_status",
    Valor = "Connecting..."
})

-- Later in your script:
lblEstado.Set("Connected ✅")
print(lblEstado.Get()) --> "Connected ✅"
```

> 🆕 **`Descripcion` (v2.12.5+):** `Label` accepts `Descripcion = "long text"` — an arrow appears on the left of the row that expands/collapses that explanatory text below it. `Parrafo` also accepts `Descripcion` (secondary text inside the block).

#### 10. Input (Text field)
An editable text box.

```lua
SeccionCombate:Input({
    Texto = "Name",
    Flag = "name",
    Defecto = "",
    Placeholder = "Type here...",
    Callback = function(valor)
        print("Text entered:", valor)
    end
})
```

> 🆕 **Validation with `Tipo` (v2.9+):** `Tipo = "number"` (with optional `Min`/`Max`) or `Tipo = "pattern"` (with `Regex`) validate what the user types before accepting it. Fires on focus loss (Enter/tap outside), not per keystroke. See the full example under "What's New in v2.9" above.

> 🆕 **Character limit with `MaxCaracteres`:** defaults to 200; set `MaxCaracteres = 50` to change it.

> 🆕 **Visible counter (v2.11.2+):** a small "180/200" shows up in the field's bottom-right corner once the text reaches 80% of `MaxCaracteres` — below that threshold nothing is shown, to avoid visual noise on short fields. Fully disableable with `OcultarContador = true`.

#### 11. RadioGroup (Horizontal picker)
An alternative to Dropdown when there are only a few options (2-4 is the typical case): all of them stay visible in a row, no dropdown needed.

```lua
SeccionCombate:RadioGroup({
    Texto = "Mode",
    Flag = "mode",
    Opciones = {"Farm", "PvP", "Raid"},
    Defecto = "Farm",
    Callback = function(v) print("Mode:", v) end,
})
```

#### 12. Progreso (Progress bar)
A read-only bar (not interactive), for cooldowns, auto-farm progress, data loading, etc. Updated with `Set(0-100)`.

```lua
local bar = SeccionCombate:Progreso({ Texto = "Farm progress" })
bar.Set(45) -- 45%
```

> ℹ️ **`Progreso` (and `Label`) never persist to disk** — even with a `Flag`, by design, since restoring an in-progress value on reload doesn't make sense.

#### 13. Divider (Section separator)
A lightweight visual separator between groups of related controls within a section — a thin line, optionally with a small label. Much lighter than `Parrafo` (no background box, no padding) for this purpose.

```lua
SeccionCombate:Divider() -- plain line
SeccionCombate:Divider({ Texto = "Advanced settings" }) -- line with a label above it
```

> 🆕 **`Alto` (v2.12.7):** `SeccionCombate:Divider({ Alto = 30 })` sets the separator's height, from 8 to 120 pixels (default 18, or 38 with `Texto`). With `Texto` it never goes below 38.

#### 14. RangeSlider (Range slider)
Two handles on one bar, to pick a **range** (minimum and maximum) instead of a single value — e.g. "distance between 20 and 80".

```lua
SeccionCombate:RangeSlider({
    Texto = "Distance",
    Flag = "distance",
    Min = 0, Max = 100, Incremento = 5, Sufijo = " studs",
    Defecto = { min = 20, max = 80 },
    Callback = function(rango)
        print(rango.min, rango.max)
    end,
})
```

- The value (in `Callback`, `Get()` and `AlanUI.Flags`) is a table `{ min = n, max = n }`. `Set` takes that same shape.
- Without `Defecto`, it starts with the full range (`Min`–`Max`) and warns in the console. If `Defecto.min > Defecto.max`, they're swapped automatically.
- Same validations as `Slider`: `Min >= Max` adjusts `Max` to `Min + 1`; `Incremento <= 0` uses `1`; it warns if `Incremento` doesn't divide the range and the maximum can't be reached.

> 🆕 **`Sufijo` as a function (v2.12.6):** same as in `Slider`: `Sufijo = function(v) return v >= 1000 and " km" or " m" end`. Each end of the range carries its own suffix (`200 m – 1500 km`).


> 🆕 **`SoloAlSoltar = true` (v2.12.6):** same as in `Slider`: the `Callback` receives `{ min, max }` once per gesture, when either handle is released.


#### 15. TagInput (Tag list)
A list of free-form texts shown as "chips" — e.g. keywords, or player names to ignore.

```lua
SeccionCombate:TagInput({
    Texto = "Ignored players",
    Flag = "ignored",
    Placeholder = "Name and Enter...",
    MaxTags = 10,
    MaxCaracteres = 30,
    Defecto = { "Friend1", "Friend2" },
    Callback = function(lista)
        print(#lista, "tags")
    end,
})
```

- The value is an ordered **array** (`{"Friend1","Friend2"}`), not a dictionary like a `Multi` `Dropdown`.
- Tags are added by typing and pressing Enter (or tapping outside). The separator is the **comma** — pasting `a,b,c` creates three tags; a space does not separate.
- Duplicates are discarded, case-insensitively. `Backspace` on an empty box removes the last tag.
- `MaxTags` limits the count (unlimited if omitted); `MaxCaracteres` limits the text length in the box (default 200).

#### 16. NumberStepper
A numeric field with **−** and **+** buttons, for values where typing or adjusting one step at a time matters (unlike `Slider`, it isn't a bar).

```lua
SeccionCombate:NumberStepper({
    Texto = "Amount",
    Flag = "amount",
    Min = 1, Max = 99, Incremento = 1,
    Defecto = 10,
    Prefijo = "x", Sufijo = " pcs",
    Callback = function(n) print("Amount:", n) end,
})
```

- With the field focused, the keyboard ↑ / ↓ arrows raise and lower the value.
- `Decimales` (optional) forces the number of displayed decimals; if omitted it's inferred from `Incremento` (`0.25` → 2 decimals).
- `Set(v)` ignores (with a console warning) any value that isn't a `number`, and clamps/rounds to the range and to `Incremento`.

#### 17. Imagen (Image)
Shows an image inside the section. Roblox only loads its own assets: use `rbxassetid://...` — a web URL (`https://...`) doesn't work and a console warning is shown.

```lua
local img = SeccionCombate:Imagen({
    Url = "rbxassetid://1234567890",
    Aspecto = "16:9",   -- or a number (1.78); if omitted, a fixed Alto is used
    Escala = "Crop",    -- "Fit", "Crop" or "Stretch"
    Radio = 8,
})
img.Set("rbxassetid://9876543210") -- changes the image live
```

With `Aspecto` the height is computed from the width; without it `Alto` is used (between 40 and 400, default 120). By default `Escala` is `"Crop"` when there's an `Aspecto` and `"Fit"` otherwise.

#### 18. Grupo (buttons in one row)
Groups several `Boton`s side by side. If the available width is less than `AnchoMinimo` per button, they stack vertically on their own (useful on mobile).

```lua
local grupo = SeccionCombate:Grupo({ Alto = 32, AnchoMinimo = 120 })
grupo:Boton({ Texto = "Save",   Callback = function() end })
grupo:Boton({ Texto = "Load",   Callback = function() end })
grupo:Boton({ Texto = "Delete", Callback = function() end })
```

`Alto` is clamped between 26 and 60 (default 32); `AnchoMinimo` defaults to 120. Each `grupo:Boton(cfg)` accepts the same fields as `Seccion:Boton`.

#### 19. Construir (build a section from a table)
`Seccion:Construir(lista)` creates several controls at once from a list of tables. Each entry carries `Control = "ControlName"` plus that control's normal fields.

```lua
local elementos = SeccionCombate:Construir({
    { Control = "Toggle", Texto = "Auto Mode", Flag = "auto_mode", Defecto = false },
    { Control = "Slider", Texto = "Speed", Flag = "speed", Min = 0, Max = 100, Defecto = 50 },
    { Control = "Divider", Texto = "Advanced" },
    { Control = "Boton",  Texto = "Apply", Callback = function() print("ok") end },
})
elementos.speed.Set(80) -- by Flag
elementos[1].Set(true)  -- or by position
```

- Valid types: `Boton, Toggle, Casilla, Slider, RangeSlider, NumberStepper, Input, TagInput, Dropdown, RadioGroup, ColorPicker, Keybind, Label, Progreso, Parrafo, Divider, Imagen`. An unknown type is skipped with a warning.
- Returns a table indexed by **position** and, if the control has a `Flag`, also by **Flag**.
- If an entry has no `Control` but its `Tipo` field is one of the names above, `Tipo` is used as the control name.

#### 20. Columnas (two columns in a section)
`Seccion:Columnas()` returns **two sub-sections**. Each one accepts the same controls as a section (`Boton`, `Toggle`, `Slider`, `Input`, `Dropdown`, `Grupo`, `Construir`...) and puts them in its column.

```lua
local left, right = SeccionCombate:Columnas({
    Proporcion  = 0.5,   -- width of the left column (0.15 to 0.85)
    Separacion  = 12,    -- pixels between columns (0 to 40)
    MinimoAncho = 400,   -- below this base width, they stack
})

left:Toggle({ Texto = "A", Flag = "a" })
left:Slider({ Texto = "Value A", Flag = "va", Min = 0, Max = 100, Defecto = 40 })
right:Toggle({ Texto = "B", Flag = "b" })
right:Dropdown({ Texto = "Mode B", Flag = "mb", Opciones = { "One", "Two" }, Defecto = "One" })
```

- `MinimoAncho` is measured in **base** pixels, without counting the interface scale. With the default window (560 px) the columns usually stack; at 640 px or more they sit side by side (approximate: it depends on the margins).
- Controls are created in the section and moved to their column, so `Locked`, `VisibleSi`, `Tooltip` and search work the same.
- Columns can't be nested inside a column.

---

### Window Functions

#### `Ventana:Buscar(texto)`
Manually filters visible controls by the given text, same as if the user typed into the search bar. Useful for triggering a search from your own code (e.g. a "search combos" button).

```lua
Ventana:Buscar("speed")
-- Leaves visible only controls whose Texto contains "speed"

Ventana:Buscar("") -- Clears the filter and shows everything again
```

#### `Ventana:CambiarOrientacion(modo)`
Switches on the fly between side tabs (`"vertical"`) and top-bar tabs (`"horizontal"`), without recreating the window. With the window already visible, the bar that appears slides in with a fade while the content rearranges.

```lua
Ventana:CambiarOrientacion("horizontal") -- tabs on top
Ventana:CambiarOrientacion("vertical")   -- tabs on the side (default)
```

#### `Ventana:CambiarTema(nombre)`
Applies one of the native themes to the whole interface with a smooth color transition, and shows a notification confirming the change. Only visible elements are animated: what sits in hidden tabs changes directly.

```lua
Ventana:CambiarTema("Verde")
-- Switches all interface colors to the "Verde" (Green) theme and notifies the user
```

#### `Ventana:Minimizar()` / `Ventana:Mostrar()` / `Ventana:EstaVisible()`
Control the window's visibility from your code, just like the `TeclaToggle` key. `EstaVisible()` returns `true` if it's open.

```lua
Ventana:Minimizar()
if not Ventana:EstaVisible() then Ventana:Mostrar() end
```

#### Mini mode and mode switching (v2.12.6)
Quick reference. The full explanation, with every parameter, is in [What's New in v2.12.7](#-whats-new-in-v2127).

| Function | What it does |
|---|---|
| `Ventana:CambiarModo("mini" \| "completo")` | Switches the window from one mode to the other without recreating it. Returns `true` if the switch started. Needs `Mini = true` or `PermiteAlternarModo = true`. |
| `Ventana:ObtenerModo()` | Returns `"mini"` or `"completo"`. |
| `Ventana:Plegar()` / `Desplegar()` / `AlternarPliegue()` | Folds or unfolds the Mini window. They do nothing in full mode. |
| `Ventana:EstaPlegada()` | `true` only if it is in Mini and folded. |
| `Ventana:CambiarEscalaMini(valor)` | Changes the Mini scale live (0.4 to 1.5); `nil` = automatic. Returns `false` outside Mini. |
| `Ventana:AgregarModuloPreinstalado(tab, name)` | Places a Preinstalled module in a tab of yours. |

In Mini mode, `Ventana:Minimizar()` / `Mostrar()` still minimize the window to the usual pill; to fold it use `Plegar()`.


#### Window position (v2.12.5+)
The window remembers where you left it between runs of the same script.

| Function | What it does |
|---|---|
| `Ventana:ResetearPosicion()` | Goes back to the center (or to `PosicionInicial`). |
| `Ventana:GuardarPosicion()` | Writes the current position now, without waiting. Returns `true`/`false`. |
| `Ventana:CargarPosicion()` | Moves the window to the last saved position. Returns `true`/`false`. |

- **Where it's saved:** in its own file per script, `AlanUI/Config/_ui/posicion_<NombreConfig>.json`. It doesn't use the Preinstalled tab's settings file (that one is global to all scripts and only written by its "Save" button). That's why you should set your own `NombreConfig`.
- **How:** it saves the offset from the center as a fraction of the screen, so it survives a resolution change. It writes by itself, a moment after you let go of the window.
- **Off-screen:** if the saved position leaves the window (partly) off the screen, it's corrected when it opens.
- **Reopening with the toggle key** (or the minimize button) still returns the window to its session start position, as always. The last position is applied when the script runs again.
- **Without file support** nothing is remembered. It can be turned off with `GuardarPosicion = false` or, for all windows, with `AlanUI.Opciones.GuardarPosicionVentana = false`.
- **Preinstalled** (Appearance section): the "📍 Recordar posición" toggle and the "🎯 Resetear posición" button.

#### `Ventana:Resetear()`
Returns **all** of your script's controls to their `Defecto` value (the one they had when created), running their `Callback`s. It doesn't touch the Preinstalled tab's settings or read-only controls (`Label`, `Progreso`).

#### `Ventana:AgregarTag(cfg)`
Adds a color pill in the title bar, next to the title — useful for "BETA", the version, or a status. Accepts a bare string (`Ventana:AgregarTag("BETA")`) or a table:

| Field | Effect |
|---|---|
| `Texto` | The pill's text. |
| `Icono` | Optional emoji/character prepended to the text. |
| `Color` | `"info"` (default), `"success"`, `"warning"`, `"danger"`, `"neutral"`, a `Color3`, `"rainbow"`, or a table of 2+ `Color3` (gradient). |
| `Animar` | `true` spins the gradient; with `"rainbow"` it animates by default unless `Animar = false`. |
| `Callback` | If a function is passed, the pill becomes clickable. |

Returns `{ Instancia, SetTexto(text), SetColor(color, animate), Remover() }`. If there isn't room in the bar, the oldest pills hide themselves.

```lua
local tag = Ventana:AgregarTag({ Texto = "BETA", Color = "warning" })
tag.SetColor("success")
tag.SetTexto("v1.2")
```

#### `Ventana:AgregarDivisorSidebar(cfg)` / `Tab:CrearDivisor(cfg)`
- `Ventana:AgregarDivisorSidebar({ Texto = "Group" })` inserts a line (with an optional title) **between tab buttons** in the side/top bar. It's placed in the order you call it relative to `CrearTab`.
- `Tab:CrearDivisor({ Texto = "Title" })` inserts a divider inside a tab, **at the end** of what it already has (if the page is taller than the screen, scroll to see it).

If created with the window already visible, the divider grows from zero with a fade and gently pushes its neighbors.

```lua
Ventana:AgregarDivisorSidebar({ Texto = "Advanced" })
local TabX = Ventana:CrearTab("Debug", "🐞")
TabX:CrearDivisor({ Texto = "Tools" })
```

#### `Ventana:ConstruirDesdeSchema(schema)`
Builds complete tabs, sections and controls from a single data table. It uses `Seccion:Construir` internally.

```lua
local elementos = Ventana:ConstruirDesdeSchema({
    Tabs = {
        {
            Nombre = "Main", Icono = "🏠",
            Secciones = {
                {
                    Nombre = "Combat", ColapsadaPorDefecto = false,
                    Controles = {
                        { Control = "Toggle", Texto = "Auto Mode", Flag = "auto_mode" },
                        { Control = "Slider", Texto = "Speed", Flag = "speed", Min = 0, Max = 100, Defecto = 50 },
                    },
                },
            },
        },
    },
})
elementos.speed.Set(70)
```

Returns a `Flag → control` table with every created control that has a `Flag`.

#### `Ventana:CrearTab(nombre, icono)` — icon forms
The second parameter accepts: an emoji/character (`"🏠"`), an asset as a string (`"rbxassetid://123"`), a number (treated as an asset ID), or a table `{ Icono = ..., ColorIcono = Color3 }` to tint an image icon. If a tab with that name already exists it isn't duplicated: a notification is shown and the existing one is returned.

#### The `Tab` object returned by `CrearTab`
Besides `CrearSeccion` and `CrearDivisor`, the object has these members, useful to switch tabs from code or customize one:

| Member | What it is |
|---|---|
| `Nombre` | The name the tab was created with. |
| `Seleccionar()` | Shows this tab (as if the user tapped it). Called with a **dot**: `Tab.Seleccionar()`. |
| `Pagina` | The `ScrollingFrame` holding the tab's content. |
| `Boton` / `BotonLat` | Side-bar button (`Boton` is an alias of `BotonLat`). |
| `BotonHoriz` | Top-bar button (horizontal orientation). |
| `IndicadorLat` / `IndicadorHoriz` | The color bar marking the active tab in each orientation. |
| `Secciones` | List of the sections created in this tab. |

The window keeps all its tabs, in creation order, in `Ventana.Tabs`.

```lua
local TabAjustes = Ventana:CrearTab("Settings", "⚙️")
TabAjustes.Seleccionar()                    -- opens this tab from code
print(#Ventana.Tabs, TabAjustes.Nombre)
```

#### `Ventana:GuardarConfiguracion()` / `Ventana:CargarConfiguracion()`
Manually saves or loads all current Flags to this window's config file (the one set in `NombreConfig`). You don't normally need to call these — autosave already handles it — but they're useful for a "Save now" or "Restore" button in your own script.

> ℹ️ **Not to be confused with the Preinstalled tab's own saving (v2.8+):** these two functions work on the same file used by the **script profiles** system (your own script's Flags). The Preinstalled tab's own settings (theme, window size, etc.) use a completely separate system — `SM:GuardarUI()`/`CargarUI()` — that never mixes with this one. See the "Preinstalled Tab" section further down.

```lua
SeccionAjustes:Boton({
    Texto = "💾 Save settings now",
    Callback = function()
        Ventana:GuardarConfiguracion()
    end
})

SeccionAjustes:Boton({
    Texto = "📂 Restore last configuration",
    Callback = function()
        Ventana:CargarConfiguracion()
    end
})
```

---

#### 🔑 Quick-access public API (`ObtenerFlag`, `Try`, `ObtenerElemento`)
Three ways to read a control's value from anywhere in your script, without holding onto the control's own reference — you just need the `Flag` you gave it.

```lua
-- ObtenerFlag: reads the raw value. Returns nil if the flag doesn't exist.
local speed = AlanUI:ObtenerFlag("speed")

-- Try: like ObtenerFlag, but with a fallback value if it doesn't exist
-- (saves you from having to check for nil yourself).
local speed = AlanUI:Try("speed", 16)

-- ObtenerElemento: returns the control's full {Set, Get} object, not
-- just its value -- useful if you also want to SET it from outside.
local element = AlanUI:ObtenerElemento("speed")
if element then
    print(element.Get())
    element.Set(50, true) -- the second argument fires the Callback
end
```

---

### 📦 Core Architecture Features (Under the Hood)

#### 🔄 The `AlanUI.Flags` proxy vs. `Elementos[flag].Set()`
`AlanUI.Flags` is not a regular table — every assignment (`AlanUI.Flags["something"] = value`) goes through an internal proxy that:
1. Stores the value.
2. Marks "there are unsaved changes" (for auto-save, see below).
3. Fires `AlanUI.Eventos.FlagCambiada`.

What it does **not** do is update the visual control or fire its `Callback`. That is what `AlanUI:ObtenerElemento(flag).Set(value, fireCallback)` is for: it does move the control on screen and, if you pass `true` as the second argument, it also runs the `Callback` as if the user had touched it.

```lua
AlanUI.Flags["speed"] = 50                       -- saves the value, does NOT move the Slider, does NOT call the Callback
AlanUI:ObtenerElemento("speed").Set(50, true)     -- moves the Slider AND calls the Callback
AlanUI:ObtenerElemento("speed").Set(50)           -- moves the Slider, without calling the Callback
AlanUI:ObtenerElemento("speed"):Set(50)           -- colon style works too (since v2.12.6)
```

In practice you will almost always use `Set(value, true)` when you want to change a control from your own code — writing to `AlanUI.Flags` directly is more for reading/debugging than for changing something live.

#### 💾 How auto-save works
Any change to a control (moving a Slider, tapping a Toggle) internally marks "there are unsaved changes". A background cycle checks that mark every **10 seconds**: if there was any real change since last time, it saves once; if nothing changed, it does not touch the disk. As a backup, it also saves when the window closes (in case the 10 s cycle did not get to run before the game closes abruptly). You do not need to call any of this manually — it is on by default (see `AutoGuardar` in `CrearVentana` to turn it off).

#### 📄 Saved `.json` format
If you need to inspect or migrate a save file by hand, most values are saved as they are (numbers, strings, booleans, tables). Three types need special packing because they cannot be serialized straight to JSON:

```jsonc
// A Color3 (from a ColorPicker) is saved like this:
{ "__color3": true, "R": 255, "G": 0, "B": 0 }

// A plain Enum.KeyCode (Keybind without ConModificadores) is saved like this:
{ "__enum": true, "EnumType": "KeyCode", "Name": "F" }

// A Keybind WITH ConModificadores is saved like this:
{ "__keybindMods": true, "KeyCode": "F", "Ctrl": true, "Shift": false, "Alt": false }
```

AlanUI rebuilds these three formats automatically on load — you do not need to do anything special when reading them from your own code with `SM:Cargar()`.

> 🆕 **`__version` field (v2.11.2+):** every `.json` saved from this version on carries an internal `__version` field at the start of the file, reserved for the save system — don't use it as the name of your own `Flag`. It lets AlanUI automatically migrate old-format files if the schema changes down the line. Files saved with earlier versions (without this field) still load completely normally.

#### 📱 What auto-adapts on mobile
None of these points requires configuration: AlanUI detects the device (via `AlanUI.Capacidades`) and adjusts this on its own.
- **Tooltip:** shown by pressing and holding (long-press) instead of needing a mouse hover.
- **`Keybind`:** if there is no keyboard or gamepad, it becomes a direct-action button (each tap "presses" the assigned key) instead of waiting for a key that will never arrive.
- **Touch areas:** small buttons (close, minimize) have an invisible touch zone larger than their visible icon.
- **`Slider`:** the real touch area is taller than the visual bar, so it does not depend on the precision of a mouse cursor.
- **Text size:** the minimum floor of the text scale goes from 6px to 9px (6px is unreadable on most phones).
- **Opening splash:** the window opening animation is shorter (0.25s, see What's New in v2.12.5).
- **Overall scale:** the window auto-adjusts to a different percentage of the viewport depending on PC or mobile, so it is neither tiny on a phone nor giant on a monitor.

#### 🗑️ `Ventana:Destruir()` vs. the "✕" button
They are two different paths on purpose:
- **`Ventana:Destruir()`** is instant, meant for **programmatic** use — your own script deciding to close the interface (for example, when a task ends). It asks nothing.
- **The "✕" button** the user sees asks for confirmation before destroying — it avoids losing the session to an extra tap, which is especially easy on mobile.

Both paths do **the same full cleanup** (v2.12.6): they disconnect registered connections, cancel threads, remove `Drawing` objects and registered instances, destroy the library's own GUIs, empty the internal registries (theme, search index, text scale, elements) and release the library's global connections. There is no behavioral difference apart from the confirmation. Calling `Destruir()` twice is safe.

#### ⚠️ Development Warnings (automatic)
AlanUI checks each control's configuration **before** creating it, and warns in the Roblox console (F9) if it spots a common mistake — never using `error()`, so your script never breaks. It always falls back to a safe value and keeps working.

Nothing to call — this just happens when you create controls normally.

```lua
-- This prints a warn() and uses Min (0) as the starting value:
SeccionCombate:Slider({
    Texto = "Volume",
    Min = 0, Max = 100,
    -- Defecto forgotten ⚠️
})

-- This prints a warn() and auto-fixes Max:
SeccionCombate:Slider({
    Texto = "Weird range",
    Min = 50, Max = 10, -- Min >= Max ⚠️
    Defecto = 20,
})
```

Currently checked cases:
- `Slider` with no `Defecto` → falls back to `Min`.
- `Slider` with `Min >= Max` → auto-fixes `Max` to `Min + 1`.
- Any control with a `Callback` present but not actually a function → ignored.
- `Button` with no `Callback` → always warned, since it does nothing at all.
- **Duplicate Flag (v2.12.6):** two controls with the same `Flag` → warns that the first one is no longer reachable with `ObtenerElemento`. It also warns when you **don't pass a `Flag`** and two controls would use the same `Texto` as their Flag (controls that store a value derive it from `Texto`). Always on.
- **Unknown keys (v2.12.6, only with `AlanUI.Opciones.ModoDev = true`):** a key the library doesn't know (for example `Defaut`) → warns and suggests the closest one (`did you mean 'Defecto'?`). It checks the config keys of each control; it doesn't validate values.
- **`Set` on a `Multi` `Dropdown` (only with `ModoDev`):** warns if it receives a list instead of `{ Option = true }` or names that don't exist in `Opciones`.
- **Notification queue full (v2.12.6):** warns once when `AlanUI.Opciones.MaxColaNotificaciones` is reached.

> This is different from `AlanUI:ObtenerErrores()` (see below): that system catches errors thrown by your own `Callback` **at runtime**. This validator checks the **configuration** before the control even exists.

#### 🛠️ Callback Error Capture (`ObtenerErrores`)
Whenever one of your `Callback` functions throws an error while running, AlanUI catches it (the UI doesn't crash), shows an on-screen notification, and logs it to a queryable history (last 50 errors).

```lua
-- If this Callback throws, AlanUI catches it automatically:
SeccionCombate:Boton({
    Texto = "Risky action",
    Callback = function()
        error("Something went wrong here")
    end,
})

-- Check the history at any time:
local errores = AlanUI:ObtenerErrores()
for _, e in ipairs(errores) do
    print(e.Contexto, e.Mensaje)
end
```

#### 🐞 Debug Mode (`AlanUI.DebugMode`)
By default (`false`) behavior stays exactly as before. When `true`, on top of everything already logged to the console normally, certain `pcall`s that today fail silently **on purpose** (because failing there is expected and warning on every single one would be noise for the end user — e.g. syncing a theme color on an already-destroyed element) also `warn()`. Built for when you're testing your own script and want to see those "expected" failures while developing.

```lua
AlanUI.DebugMode = true
```

#### 📡 Global Events (`AlanUI.Eventos`)
React to important changes from anywhere in your script, without manually wrapping every control.

```lua
AlanUI.Eventos.FlagCambiada:Connect(function(flag, valor)
    print("Changed:", flag, "→", valor)
end)

AlanUI.Eventos.TabCambiada:Connect(function(nombreTab)
    print("Active tab:", nombreTab)
end)

AlanUI.Eventos.TemaCambiado:Connect(function(nombreTema)
    print("Theme applied:", nombreTema)
end)
```

There are also `AlanUI.Eventos.TipoCambiado` (`function(tipo)`, fired when the device is reclassified — screen rotation, `ForzarTipo`; since v2.11) and `AlanUI.Eventos.HistorialCambiado` (`function(nDeshacer, nRehacer)`; since v2.12.5). `AlanUI.Eventos.ControlRegistrado` (`function({ Tipo, Flag, Texto })`) is fired when each control finishes being created; `Flag` is `nil` if the control has none.

`Connect` returns an object with `:Disconnect()` in case you ever want to stop listening:

```lua
local conexion = AlanUI.Eventos.FlagCambiada:Connect(function() end)
conexion.Disconnect()
```

#### 🔄 Auto-Cleanup Engine
Prevents memory leaks: re-running your script detects any active UI and cleans it up before creating a new one. Since v2.12.6 the same cleanup also happens **when the window is closed** (✕ or `Ventana:Destruir()`), without waiting for a new run.

```lua
-- Register your own thread (task.spawn) so it gets cancelled
-- automatically if the script re-runs -- without this, the old loop
-- would keep running in parallel with the new one forever.
local myThread = task.spawn(function()
    while true do
        task.wait(1)
        print("My loop keeps running...")
    end
end)
AlanUI:RegistrarHilo(myThread)

-- Same applies to your own connections (RunService, UserInputService, etc.):
local myConnection = game:GetService("RunService").Heartbeat:Connect(function() end)
AlanUI:RegistrarConexion(myConnection)
```

There are 4 registration functions total, one per resource type — use whichever fits:

| Function | For |
|---|---|
| `AlanUI:RegistrarConexion(connection)` | Event connections (`:Connect(...)`) |
| `AlanUI:RegistrarHilo(thread)` | Your own threads (`task.spawn`, `task.delay`) |
| `AlanUI:RegistrarDibujo(drawingObject)` | `Drawing.new(...)` objects (lines, boxes, ESP text, etc.) |
| `AlanUI:RegistrarInstancia(instance)` | Any loose `Instance` you create yourself (BillboardGui, Highlight, etc.) that isn't already parented under the window |

All 4 functions return the same resource they receive, so you can also register inline:

```lua
local drawing = AlanUI:RegistrarDibujo(Drawing.new("Line"))
```

**What it cleans on close (v2.12.6):** everything registered with the 4 functions above, plus the connections the library creates once when it loads (screen size, global drag, automatic `Label` updates). `AlanUI.Flags` values are kept; `AlanUI.Elementos` is emptied. Whatever you do **not** register with those functions is yours: the library doesn't know it and can't clean it. `AlanUI:Profiler(true)` helps detect it.


#### 🔔 Notifications (Notificar)
Shows a floating panel on screen for important alerts (e.g. when the script finishes loading).

```lua
AlanUI:Notificar({
    Titulo = "AlanUI Loaded!",
    Texto = "The script ran successfully.",
    Duracion = 5 -- seconds on screen
})
```

**Optional parameters (v2.7+):**

| Parameter | What it does |
|---|---|
| `Tipo` | `"Info"` (default), `"Success"`, `"Warning"`, or `"Error"` — each with its own fixed accent color (`Info` follows the active theme). |
| `Persistente` | `true` so it does NOT auto-close on a timer — dismissed with a click/tap anywhere on the card. |
| `Prioridad` | Number (default `0`). If 4 notifications are already on screen, one with a higher `Prioridad` jumps ahead of ones waiting with lower priority, instead of always going to the back of the queue. |
| `Id` | Text or number (optional, v2.12.6). If a notification arrives with the same `Id` as another one **still visible**, that card is updated (title, text and timer) instead of creating another; if the other one is waiting in the queue, its content is replaced. Without `Id`, everything works as always. |

```lua
AlanUI:Notificar({
    Titulo = "Critical error",
    Texto = "Couldn't load the configuration",
    Tipo = "Error",
    Prioridad = 2,
    Persistente = true, -- the user closes it by tapping it
})
```

**Waiting queue (v2.12.6):** notifications that don't fit on screen wait in a queue. Its cap is `AlanUI.Opciones.MaxColaNotificaciones` (`50` by default, `0` = no cap). With a full queue, a notification with a higher `Prioridad` goes in front and the last one in the queue is dropped (the lowest priority; among equals, the newest). If the arriving one would have ended up last, the arriving one is dropped. Without `Prioridad` everything is first-come-first-served. A single console warning is shown.


**Pause on hover (v2.12.6):** with `EstiloVisual = "moderno"` and a mouse, a notification's timer stops while the cursor is over it (the color strip freezes) and continues with the time that was left when the cursor leaves. On touch and in the classic style there is no pause.


#### 🎨 Theme Selector (AgregarSelectorTemas)
Adds a button to the sidebar (or to the top bar, if you're in horizontal mode) letting the user cycle between available themes (Dark, Light, Green, Purple, Red) with a click. Takes no parameters — it can't be placed inside a section, it always goes in the navigation bar.

```lua
Ventana:AgregarSelectorTemas()
```

#### 🔧 Preinstalled Tab (`AgregarPestanaPreinstalada`)
**In full mode it is added automatically inside `CrearVentana` — you don't call this yourself.** Since v2.12.6 it is built from **five modules**:

| Module | What it includes |
|---|---|
| `Sistema` | Executor info and AlanUI version. **Performance** in a single indicator (FPS, frame time in ms and a 🟢/🟡/🔴 traffic light), approximate memory (if the executor exposes it) and a "Health" status (object/connection growth since the window opened). **Environment diagnostics:** detected device, supported features, specific warnings only when something is missing, and a selector to override the device type. **Quick keys**, showing the real key you set in `TeclaToggle`. The monitor only writes while the tab and the window are visible. |
| `Apariencia` | Theme selector, tab orientation (vertical/horizontal), size sliders (overall scale, width, height, text size), window border (style, animation, thickness, colors) and "📍 Recordar posición" with "🎯 Resetear posición". |
| `Configuracion` | "Interface configuration": Save / Load / Delete, but ONLY for the interface's own settings (theme, size, orientation). It doesn't touch your script's Flags. |
| `Perfiles` | "Script profiles": a Dropdown of saved profiles + Save as new + Load + Delete, for YOUR script's Flags. Includes Duplicate, Rename, Export and Import. Completely separate from the previous module. |
| `Historial` | "Change history": ↩️ Undo / ↪️ Redo buttons with a counter of available steps. |

If for some reason you don't want it (for example, your script already brings its own settings tab and you don't want to duplicate), you turn it off like this:

```lua
local Ventana = AlanUI:CrearVentana({
    Titulo = "My Script",
    PestanaPreinstalada = false, -- disables the automatic tab
})
```

You can customize it without disabling it, by passing a table instead of `false`:

```lua
local Ventana = AlanUI:CrearVentana({
    Titulo = "My Script",
    PestanaPreinstalada = {
        Nombre  = "⚙️ System",                   -- changes the tab name
        Modulos = { "Sistema", "Perfiles" },     -- only these modules (fixed order: Sistema, Apariencia, Configuracion, Perfiles, Historial)
    },
})
```

**A single module, in your own tab** (v2.12.6) — this also works in Mini mode, where the full tab isn't added:

```lua
local Tab = Ventana:CrearTab("Settings", "⚙️")
Ventana:AgregarModuloPreinstalado(Tab, "Perfiles")   -- returns the tab, or nil with a warning
```

- A module is created **only once per window**: if it is already in another tab, the second attempt warns and returns `nil`.
- `Ventana:AgregarPestanaPreinstalada({ Modulos = {...} })` can be called by hand. Without `Modulos` it brings every module that doesn't exist yet; it returns `nil` if none is left to create.
- `CargarUI` only restores the settings of the modules that exist in the window.


#### 🏷️ `AlanUI:MarcarComoUI(flag)` (new in v2.8)
Marks one or more Flags as interface-only — the script profile system (`SM:Guardar`/`Cargar`/`Listar`/`Eliminar`) will never include or overwrite them. This is what the Preinstalled tab uses internally to keep its own settings separate from your script's; you rarely need to call it yourself unless you're adding your own "interface" controls (e.g. a text field for naming profiles) that also shouldn't be saved inside every profile.

```lua
SeccionTuya:Dropdown({
    Texto = "Internal picker (not game config)",
    Flag = "mi_selector_ui",
    Opciones = {"A", "B", "C"},
})
AlanUI:MarcarComoUI("mi_selector_ui")
```

#### 💾 `SM:GuardarUI(nombre)` / `CargarUI(nombre)` / `ListarUI()` / `EliminarUI(nombre)` (new in v2.8)
The same four operations you already know from the profile system (`Guardar`/`Cargar`/`Listar`/`Eliminar`), but operating exclusively on Flags marked with `MarcarComoUI` — in a separate folder that never mixes with script profiles. This is the system the Preinstalled tab's "Configuration" section uses internally.

```lua
AlanUI.SaveManager:GuardarUI("my_interface_settings")
AlanUI.SaveManager:CargarUI("my_interface_settings")
```

#### 🔎 `AlanUI.Capacidades` — what the current executor supports
A table of booleans, computed only once when the library loads, so your script (or AlanUI internally) can adapt to the executor without assuming anything:

```lua
AlanUI.Capacidades.Archivos    -- true/false: writefile/readfile support (needed for saving)
AlanUI.Capacidades.Drawing     -- true/false: Drawing.new() support
AlanUI.Capacidades.ProtectGUI  -- true/false: protected GUI (syn.protect_gui, protectgui or the hidden container of gethui and its aliases)
AlanUI.Capacidades.GetHUI      -- true/false: gethui() support or its aliases get_hidden_gui and gethiddengui (so the GUI survives a blocked CoreGui)
AlanUI.Capacidades.ArchivosCompletos -- true/false: isfile, isfolder, makefolder, delfile and listfiles besides writefile/readfile (v2.13.2)
AlanUI.Capacidades.Portapapeles      -- true/false: setclipboard or its aliases toclipboard and set_clipboard (v2.13.2)
AlanUI.Capacidades.NavegacionGamepad -- true/false: whether the engine has GUI navigation with D-pad or stick enabled (v2.13.2)
AlanUI.Capacidades.Teclado     -- true/false: whether the device has a physical/bluetooth keyboard
AlanUI.Capacidades.Gamepad     -- true/false: whether a gamepad is connected
```

`Teclado` and `Gamepad` are what the library itself uses to decide whether a `Keybind` can wait for a real key or must become a direct-action button (see "What auto-adapts on mobile" above) — but they are available so your own script can make similar decisions.

#### 🎞️ Animation helpers (`AlanUI.Animaciones`)

Four standalone functions to animate your own objects with the same engine the interface uses. They take the object, the target and, optionally, the duration in seconds. Since they go through `Utils.Tween`, they respect `AlanUI.Opciones.Animaciones`: with `"ninguna"` they apply the value at once, and with `"fantasma"` a size change of a heavy container is also instant.

```lua
local A = AlanUI.Animaciones
A.Fade(frame, 0.5, 0.2)                          -- BackgroundTransparency to 0.5 in 0.2 s
A.Slide(frame, UDim2.new(0.3, 0, 0.4, 0), 0.2)   -- Position to that value
A.Scale(frame, UDim2.new(0, 50, 0, 40), 0.2)     -- Size to that value
A.Bounce(frame, UDim2.new(0, 80, 0, 60))         -- grows a little and returns to that size
```


#### 🔑 Quick Flags API (`ObtenerFlag`, `Try`, `ObtenerElemento`)
Three ways to read a control's current value from your own code, without depending on the `Callback` having fired:

```lua
AlanUI:ObtenerFlag("speed")        -- current value, or nil if the flag doesn't exist
AlanUI:Try("speed", 16)            -- same, but returns 16 (the fallback) if it is nil
AlanUI:ObtenerElemento("speed")    -- the whole control: { Set(value), Get() }
```

`Try` is especially useful for controls without a `Callback` (a valid pattern in AlanUI: create the control only to save the flag, and read it when needed instead of reacting to every change).

#### 🔌 `AlanUI:DesconectarYLimpiar(conexion)`
Disconnects a Roblox connection and removes it from the internal cleanup registry in one step. Only needed if your own script manually registers connections via `AlanUI:RegistrarConexion()` and needs to disconnect one before the window is destroyed (for example, a temporary listener) — in every other case, the automatic cleanup when the window is destroyed already takes care of it.

```lua
local conexion = AlanUI:RegistrarConexion(workspace.ChildAdded:Connect(function() end))
-- ... later, if it's no longer needed:
AlanUI:DesconectarYLimpiar(conexion)
```

#### ⚙️ `AlanUI.EventManager` (internal)
Centralizes dragging: a single global connection to `InputChanged` for `Slider`, `RangeSlider`, `ColorPicker` and the draggable window, instead of one per control. It is exposed as `AlanUI.EventManager` for compatibility, but it is **not public API**: its methods (`Arrastrar`, `DetenerArrastre`, `HayArrastreActivo`) may change between versions, so a script should not call them.

#### 🩺 On-Demand Profiler (`AlanUI:Profiler()`)
Returns an instant snapshot of the library's internal state — Flags, Elementos, connections, threads, drawings, GUI objects and approximate memory — and also prints it to the console on a single line. It complements the Health panel of the Preinstalled tab: that one runs live while the tab is open, this one you can ask for at any time from your own code.

```lua
local datos = AlanUI:Profiler()
print(datos.Conexiones, datos.ObjetosGui)
```

> 🆕 **v2.13.2:** `Profiler()` also returns `MemoriaLuaMb` (the Lua heap, separate from `MemoriaMb`, which is the whole client's) and `InstanciasUI` (the live UI instances the library counts). Both appear in the `DiagnosticoCompleto(true)` report.


**`AlanUI:Profiler(true)` (v2.12.6)** also **compares** with the last time you called it and adds a `Comparacion` field. The first call only saves the baseline.

```lua
AlanUI:Profiler(true)               -- baseline
-- ...use your script for a while...
local c = AlanUI:Profiler(true).Comparacion
print(c.Detalle)                    --> "Sin crecimiento desde la lectura anterior."
```

| `Comparacion` field | What it is |
|---|---|
| `PrimeraLectura` | `true` if there was no previous reading (only the baseline was saved). |
| `HayCrecimiento` | `true` if any counter grew. **It's a signal to look at, not a verdict**: creating controls on purpose also makes the counters grow. |
| `Deltas` | Difference per counter: `Conexiones`, `Hilos`, `Dibujos`, `Instancias`, `ObjetosGui`. |
| `DeltaMemoriaMb` | Change in approximate memory (informational; doesn't count toward `HayCrecimiento`). |
| `GlobalesDisponibles` | `true` if the executor has `getconnections`. If `false`, "no growth" only speaks about the library's internal registry, not the engine's connections. |
| `DeltasGlobales` | Only with `getconnections`: difference in live connections on `InputBegan`, `InputChanged`, `InputEnded`, `Heartbeat` and `RenderStepped`. Detects listeners that were left unreleased. |
| `Muertas` | `{ Conexiones, Hilos }`: registry entries that were already disconnected or finished. |
| `Detalle` | One-line summary. |

> The `Detalle` text is returned in Spanish, like the rest of the library's messages.

#### 📋 `AlanUI:DiagnosticoCompleto()`
Returns a table with the state of the environment: `Tipo`, `Plataforma`, `EsStudio`, `Ejecutor`, `Viewport`, `Forzado`, `FeaturesOk`, `FeaturesTotal`, `Advertencias` and `Capacidades`.

**`AlanUI:DiagnosticoCompleto(true)` (v2.12.6)** also builds a **text report** meant to be pasted into a bug report, and copies it to the clipboard. It includes version and build, mode (Mini or full), executor, environment, viewport, supported features with their warnings, **every active `AlanUI.Opciones` value**, a `Profiler` snapshot and the last 5 errors. It returns the same table as always plus `Reporte` (the text) and `Copiado` (`true` if it could be copied). If the executor has no `setclipboard`, the report is printed to the console. Without the `true`, nothing changes.


#### 💾 SaveManager — `SM:Listar()`
Returns the list of saved configuration names (`.json` files inside AlanUI's folder). Useful if you want, for example, a Dropdown so the user can pick between several saved profiles.

> ⚠️ Depends on `AlanUI.Capacidades.Archivos`. On an executor without file support, it returns an empty table (`{}`) instead of erroring.

```lua
local perfiles = AlanUI.SaveManager:Listar()
-- perfiles --> { "AlanUI_Settings", "combat_profile", "farming_profile" }

SeccionAjustes:Dropdown({
    Texto = "Load profile",
    Opciones = perfiles,
    Callback = function(nombre)
        AlanUI.SaveManager:Cargar(nombre)
    end
})
```

#### 💾 SaveManager — `SM:CambiarPerfil(ventana, nombre)`
Switches a window's active "profile" in a single call: saves the current profile, points native auto-save plus `GuardarConfiguracion`/`CargarConfiguracion` at the new name, and loads that file if it already exists. Useful for several complete sets of settings ("Farm", "PvP", "Raid") the user switches between with a button or Dropdown.

> This is a convenience function — the named-file infrastructure already existed before (`SM:Guardar("Farm")` / `SM:Cargar("PvP")` always worked). What's new is that it also redirects auto-save and the window's own functions to the active name.

```lua
SeccionPerfiles:Dropdown({
    Texto = "Active profile",
    Opciones = {"Farm", "PvP", "Raid"},
    Callback = function(nombre)
        AlanUI.SaveManager:CambiarPerfil(Ventana, nombre)
    end
})
```

#### 🎨 ThemeManager — `TM:AgregarTema(nombre, tabla)`
Registers your own custom theme (custom colors) so it shows up alongside the native themes in the theme selector.

A full theme has **14 base keys** (plus 4 optional status colors, see below). Here are the real ones (note: the main background color key is `Background`, not `Fondo`):

```lua
AlanUI.ThemeManager:AgregarTema("MyBlueTheme", {
    Background      = Color3.fromRGB(45, 60, 90),   -- general window background color
    BackgroundDark  = Color3.fromRGB(30, 42, 68),    -- darker variant (borders, shading)
    BackgroundLight = Color3.fromRGB(60, 78, 112),   -- lighter variant (highlights)
    Accent          = Color3.fromRGB(60, 120, 255),  -- accent color (active toggles, tab bar)
    AccentLight     = Color3.fromRGB(110, 160, 255), -- light accent variant (hover over accent)
    Highlight       = Color3.fromRGB(160, 195, 255), -- extra highlight (text over accent, etc.)
    Text            = Color3.fromRGB(230, 230, 240), -- main text color
    TextDark        = Color3.fromRGB(200, 200, 215), -- secondary/dimmed text
    Border          = Color3.fromRGB(15, 20, 35),    -- window and control borders
    Panel           = Color3.fromRGB(25, 30, 50),    -- main window background
    PanelClaro      = Color3.fromRGB(35, 42, 68),    -- light Panel variant (inner panels)
    Fila            = Color3.fromRGB(30, 36, 58),    -- background of each control row (Toggle, Slider, etc.)
    Entrada         = Color3.fromRGB(20, 25, 42),    -- input field background (Input, Slider bar)
    Apagado         = Color3.fromRGB(60, 60, 60),    -- color of disabled elements
})

-- You can now apply it like any other:
Ventana:CambiarTema("MyBlueTheme")
```

> ⚠️ **A partial theme (fewer than the 14 base keys) does NOT reset the missing ones.** `AgregarTema`/`CambiarTema` only overwrite the keys you actually passed — the ones you left out keep the value the **previous theme** had, not any default. If your custom theme only defines `Background` and `Accent`, the rest of the interface (`Fila`, `Entrada`, `Border`, etc.) keeps showing the colors of whatever theme was active before the change — it can look like a strange mix of two themes if the 14 base keys are not all covered.

> ℹ️ **Status colors:** `Exito`, `Aviso`, `Peligro` and `Info` are the exception. If your theme does not define them, it gets a neutral set, light or dark depending on its `Background`, instead of inheriting the previous theme's.

#### 🎨 `TM:AplicarTema(nombreOTabla)`
Applies the colors of a registered theme (by name) or of a color table. It is the function that changes the colors live; the Preinstalled tab's theme selector calls it. With a name that does not exist it does nothing. A partial table only overwrites the keys it carries (see the warning above).

```lua
AlanUI.ThemeManager:AplicarTema("Blanco")                                   -- a registered theme
AlanUI.ThemeManager:AplicarTema({ Background = Color3.fromRGB(30, 30, 40) })  -- a color table
```

`AplicarTema` also accepts a **color** (v2.13.0): `AlanUI.ThemeManager:AplicarTema(Color3.fromRGB(200, 60, 90))` builds a dark theme with that accent, and `AplicarTema({ Base = Color3.fromRGB(200, 60, 90), Claro = true })` a light one. With `Opciones.AutoContraste = true`, text with low contrast becomes white or black.


#### 🎨 `TM:GuardarTemaActual()`
Saves the currently active theme's colors to disk (`tema.json`, in the profiles folder). One-liner, useful for persisting a dynamically applied theme outside the normal `AgregarTema` flow.

```lua
AlanUI.ThemeManager:GuardarTemaActual()
```


#### 🔒 Control locking and highlighting (v2.12.5+)
Any interactive control (see the list in the `Locked` note above) can be locked: it's covered with a semi-transparent layer and a "🔒 reason" badge, and stops responding.

```lua
-- Born locked:
local t = SeccionCombate:Toggle({ Texto = "VIP Mode", Flag = "vip", Locked = true, LockedTitle = "VIP only" })

-- Or at any time:
t.Lock("Requires level 20")   -- locks (the reason is optional)
t.SetLockedTitle("Level 30")  -- changes the reason live
print(t.IsLocked())           --> true
t.Unlock()                    -- unlocks

-- Highlights the control with a border pulse to draw attention:
t.Highlight(3)                -- 3 seconds (allowed range: 0.5 to 10)
t.Highlight({ Duracion = 2 })
```

The returned control also exposes `Fila` (the row's `Frame`, for your own tweaks). The methods accept being called with `.` or with `:`.

#### ↩️ Change history: Undo / Redo (v2.12.5+)
Every change to one of your script's controls (moving a slider, tapping a toggle, picking an option) is recorded automatically in a history of up to **50 steps**. No setup needed.

```lua
AlanUI:Deshacer()            -- true (and the entry) if it undid something; false if there was nothing
AlanUI:Rehacer()
AlanUI:PuedeDeshacer()       -- boolean
AlanUI:PuedeRehacer()        -- boolean
AlanUI:ObtenerHistorial()    -- { Deshacer = n, Rehacer = n }
AlanUI:LimpiarHistorial()    -- empties both stacks

local ok, entrada = AlanUI:Deshacer()
if ok then print(AlanUI:DescribirCambio(entrada)) end --> "speed: 80 -> 50"

AlanUI.Eventos.HistorialCambiado:Connect(function(nDeshacer, nRehacer) end)
```

- Continuously moving the same slider (less than 0.6 s between changes) is merged into **a single step**; several flags changing at once (e.g. loading a profile) are also grouped.
- Making a new change after undoing discards the "redo" stack.
- Left out of the history: interface flags (`MarcarComoUI`) and read-only controls (`Label`, `Progreso`).
- Undo/Redo re-apply the value **running the control's `Callback`**, as if the user had moved it.
- Loading a profile or the interface settings (`SM:CargarSilencioso`, `SM:CargarUI`) **clears** the history, so steps from one profile don't mix with another's.

#### ❓ Confirmation modal (`AlanUI:Confirmar`) (v2.12.5+)
Shows a modal dialog over the window, in the same style as the "✕" one. Requires an active AlanUI window (otherwise it warns in the console and returns `nil`).

```lua
AlanUI:Confirmar({
    Icono = "⚠️",
    Titulo = "Reset everything?",
    Contenido = "Current values will be lost.",
    BotonCancelar = { Texto = "Cancel" },
    BotonAceptar  = { Texto = "Reset", Variante = "danger", Callback = function() Ventana:Resetear() end },
})
```

- **Simple form:** `BotonAceptar` (default "Aceptar", `primary` variant) and `BotonCancelar` (only appears if you pass it).
- **Free form:** `Botones = { { Texto, Variante, Callback }, ... }` for as many buttons as you like (more than 3 stack vertically).
- `Variante`: `"primary"` (accent), `"danger"` (red), `"tertiary"` (border only) or `"neutral"` (default).
- `Ancho` (240 to 480, default 300) and `ColorBorde` (a `Color3`: the border becomes 2 px with that color and stops following the theme).
- `Casilla = { Texto = "Don't ask again", Defecto = false }` adds a checkbox. Its state reaches the buttons' `Callback`s: `Callback = function(marcada) ... end`.
- `Input = { Defecto = "", Placeholder = "", Area = false, Validar = function(text) return ok, message end, SoloLectura = false, Monoespaciado = false }` adds a text field (v2.12.7). The text arrives as the second argument of each button's `Callback`: `Callback = function(checked, text) ... end`. `Validar` runs when any button except the cancel one is pressed (`BotonCancelar`, or a `Botones` entry with `Cancelar = true`): if it returns `false, "message"`, the modal stays open and shows the warning. If `Validar` fails with an error, it is logged and let through.
- Any button closes the modal before running its `Callback`. Returns `{ Cerrar(), Presionar(i), Fondo, ObtenerCasilla(), ObtenerTexto() }`.

#### 💬 `AlanUI:Dialogo(cfg)` (v2.12.5+)
A modal that picks its icon, border color and accept button from its `Tipo`. It isn't another implementation: it uses `AlanUI:Confirmar`.

```lua
AlanUI:Dialogo({
    Tipo = "warning",
    Titulo = "Delete profile?",
    Contenido = "This can't be undone.",
    Botones = {
        { Texto = "Cancel", Variante = "neutral", Callback = function() end },
        { Texto = "Delete", Variante = "danger",  Callback = function() end },
    },
})
```

| `Tipo` | Icon | Border | Default buttons |
|---|---|---|---|
| `"info"` (default) | ℹ️ | the theme's | Entendido |
| `"question"` | ❓ | the theme's | Sí + Cancelar |
| `"success"` | ✅ | green | Genial |
| `"warning"` | ⚠️ | yellow | Aceptar + Cancelar |
| `"error"` | ❌ | red | Cerrar (red) |

It accepts the same fields as `Confirmar` (`Titulo`, `Contenido`, `Icono`, `Ancho`, `ColorBorde`, `Casilla`, `Botones`, `BotonAceptar`, `BotonCancelar`); whatever you pass overrides the preset. `MostrarCancelar = false` removes the "Cancelar" from `question` and `warning`. An unknown `Tipo` warns in the console and uses `"info"`.

#### 🛡️ `AlanUI:CrearVentanaConSeguridad(config)` (v2.12.5+)
`CrearVentana` always cleans up everything from the previous run without asking — ideal when the **same** script is re-executed. But if you load two **different** scripts that use AlanUI in the same executor, the second would silently overwrite the first. `CrearVentanaConSeguridad` takes the same table as `CrearVentana` and, if it detects another live window, **asks** before replacing it.

```lua
local Ventana = AlanUI:CrearVentanaConSeguridad({ Titulo = "My Script", NombreConfig = "myscript" })
if not Ventana then return end -- the user chose not to replace
```

Returns the created window, or `nil` if the user chose not to replace. The "always replace" preference is remembered per script (by its `Titulo`), inside its own `NombreConfig`.

The detection modal ("Nuevo script detectado") is an `AlanUI:Dialogo` of type `warning`: yellow border, **No** / **Sí, reemplazar** buttons and the "Don't ask again for this script" checkbox. It only appears with `CrearVentanaConSeguridad`: `CrearVentana` always replaces without asking, so re-running the **same** script shows no message. If the modal is closed some other way (for example, the window is destroyed), it counts as "No".

#### 🌈 Gradient and animated borders (v2.12.5+)
The window (and modals) can carry a solid, gradient or animated border. It accepts the same as a tag plus **the interface colors**, which follow the theme when you change it.

```lua
Ventana:EstablecerBorde("tema")                       -- gradient with the theme colors
Ventana:EstablecerBorde({ Color = "tema", Animar = true, Grosor = 3 })
Ventana:EstablecerBorde({ Color = { "Accent", Color3.fromRGB(255, 90, 140), "AccentLight" }, Animar = true })
Ventana:EstablecerBorde(nil)                          -- back to the usual border

AlanUI:CrearVentana({ Titulo = "My Script", Borde = "rainbow" })   -- or when creating it
AlanUI:Dialogo({ Tipo = "info", Titulo = "Hi", Borde = { Color = { "Accent", "AccentLight" }, Animar = true } })
```

| Value | Result |
|---|---|
| `nil` / `false` / `"ninguno"` | The usual border. |
| `"tema"` | `Accent` → `AccentLight` gradient. Follows the theme. |
| `"acento"` | Solid `Accent` color. Follows the theme. |
| `"borde"` | The theme's border color. |
| `"rainbow"` | Rainbow. Animates by itself (unless `Animar = false`). |
| `"info"`, `"success"`, `"warning"`, `"danger"`, `"neutral"` | The tag colors. |
| `Color3` | Solid color. |
| `{ c1, c2, ... }` | Gradient of 2 or more. Each `c` is a `Color3`, a theme key (`"Accent"`, `"AccentLight"`, `"Highlight"`...) or a tag color. Theme keys follow the theme. |
| `{ Color = ..., Grosor = 2, Animar = true, Velocidad = 4, Transparencia = 0 }` | Configuration table: `Color` is any of the forms above. |

- `Animar = true` spins the gradient (`Velocidad` = seconds per turn, default 4). The gradient closes on itself when animated, so the turn has no seam. Each animated border uses a single looping tween, cancelled when the window is destroyed.
- `Grosor` goes from 1 to 8 px (default 2).
- It reuses the border the frame already has (two borders can't be stacked) and leaves it as it was when removed.
- **Preinstalled** (Appearance): "🌈 Borde de la ventana" selector (Normal, Tema, Acento, Arcoíris, Personalizado), "✨ Animar el borde", "Grosor del borde" and two colors for the Personalizado style. They're saved with the Preinstalled tab's "Save" button.
- An unrecognized color value warns in the console and keeps the normal border.

#### ⚙️ `AlanUI.Opciones` (v2.12.5+)
Global switches: they change the behavior of the whole library without passing the same thing control by control. All of them keep the usual behavior by default.

**Appearance**

| Option | Default | What it does |
|---|---|---|
| `ColorPickerEstiloPredeterminado` | `"RGB"` | Style of `ColorPicker`s without their own `Estilo`: `"RGB"` or `"2D"`. Affects the ones created afterwards. |
| `EscalaInterfazPredeterminada` | `125` | Initial interface size, in % (70 to 130). It's what is applied on opening if there are no saved settings. |
| `EscalaTextoPredeterminada` | `150` | Initial text size, in % (80 to 150). |
| `BordeVentanaPredeterminado` | `nil` | Border of windows that don't pass their own `Borde` (same format as `CrearVentana({ Borde = ... })`). |
| `BordeAdaptativo` | `false` | Adjusts the transparency of theme borders according to the background's luminance: more opaque on light themes, subtler on dark ones. Applied on the next theme change. |
| `EstiloVisual` | `"clasico"` | (v2.12.6) `"clasico"` or `"moderno"`: look of windows created afterwards. Only changes visuals. It can be chosen per window with `CrearVentana({ EstiloVisual = ... })`. |
| `IconosPropios` | `false` | Uses the icons in `AlanUI.Iconos` (referenced as `"@exito"`) instead of emojis in the Preinstalled tab and in per-type `Dialogo()`. |
| `TextoFijo` | `false` | Texts with `Truncar` (tab names, row values) keep their size and are cut with "…" when they do not fit, instead of shrinking. It is read when controls are created: set it before `CrearVentana`. |
| `MicroInteracciones` | `false` | The `Dropdown` arrow and the `ColorPicker` swatch react along with the row's hover. |
| `TransparenciaEnControles` | `false` | (v2.12.8) With `true`, the window's transparency is extended, softer (60% of the value), to the control rows and the slider bars, including the ones created afterwards. With `false`, only the background, the title bar and the sidebar. |
| `PrecargarIconos` | `true` | (v2.12.8) Requests icons from the engine in the background right after they are created, so they do not appear late when scrolling fast. With `false`, the engine downloads them the first time they are drawn. |
| `Animaciones` | `"fantasma"` | (v2.13.0) How much the interface is animated. `"fantasma"`: the window minimizes by animating a lightweight frame and size changes of heavy containers (more than 80 descendants) are instant; `"tamano"`: everything is animated, including the real window's size; `"ninguna"`: nothing is animated (not even spinning borders). |
| `AnimacionVentana` | `"auto"` | Animation mode only for minimizing and showing the window. `"auto"` follows `Animaciones`; `"fantasma"`, `"tamano"` or `"ninguna"` force it. |
| `AutoContraste` | `false` | (v2.13.0) With `true`, when a theme is applied, text that does not reach a 4.5:1 contrast with the backgrounds becomes white or black. |
| `IndicadorGuardado` | `false` | (v2.13.0) With `true`, a small dot in the title bar shows the autosave state: gray, amber (pending) or green (just saved). |

**Window and interaction**

| Option | Default | What it does |
|---|---|---|
| `GuardarPosicionVentana` | `true` | Remember the window position between runs. It can be overridden per window with `GuardarPosicion`. |
| `ConfirmarCierre` | `true` | Show the "Delete interface?" modal when pressing the ✕. With `false`, the ✕ destroys the window directly. |
| `ClickDirectoEnBarras` | `true` | With a mouse, a click on a `Slider` or `RangeSlider` bar puts the handle there and starts dragging. With `false` you have to move the cursor a few pixels first. On a touch screen the touch waits for the gesture so it doesn't fight with scrolling: if the finger lifts without moving (a short tap), the handle jumps to the tapped point on release (since v2.14.2). |
| `AtajosHistorial` | `true` | `Ctrl+Z` undoes and `Ctrl+Y` (or `Ctrl+Shift+Z`) redoes the last change to a control, with a short notification. It does not act while typing in a text field. |
| `Atajos` | table | Window key combinations, keyboard only: `Ocultar = "RightShift+H"`, `Resetear = "RightShift+R"`, `Reejecutar = "RightShift+L"`, `Cerrar = "RightShift+Q"`. Format `"Modifier+Key"` (`Ctrl`, `Shift`, `Alt` or `RightShift`, `LeftControl`...). `false` on an action turns it off. |

**Development**

| Option | Default | What it does |
|---|---|---|
| `ModoDev` | `false` | (v2.12.6) Warns in the console about unknown keys when each control is created, with a suggestion, and about options of this table that do not exist (for example `EstiloVisul`). `AlanUI.DebugMode = true` also turns it on. Warnings are kept in `AlanUI:ObtenerErrores("aviso")`. |

**Notifications**

| Option | Default | What it does |
|---|---|---|
| `MaxColaNotificaciones` | `50` | (v2.12.6) Cap of the waiting notification queue. `0` = no cap. |

```lua
AlanUI.Opciones.ConfirmarCierre = false
AlanUI.Opciones.ColorPickerEstiloPredeterminado = "2D"
AlanUI.Opciones.ModoDev = true   -- while you develop your script
```


#### 💾 SaveManager — `SM:Duplicar` / `SM:Renombrar` / `SM:Exportar` / `SM:Importar` (v2.12.5+)
Operations on saved script profiles. They all return `true`/`false` (or text) plus a reason message if something fails, and require `AlanUI.Capacidades.Archivos`.

```lua
local SM = AlanUI.SaveManager
SM:Duplicar("Farm", "Farm_copy")         --> true  | false, "Ya existe un perfil con ese nombre"
SM:Renombrar("Farm_copy", "Farm_v2")     --> true
local texto, copiado = SM:Exportar("Farm_v2") -- the profile text; 'copiado' = true if it could be sent to the clipboard
SM:Importar("Farm_imported", texto)      --> true | false, reason   (3rd parameter: true to overwrite)
```

- Profile names are valid if they're 1 to 60 characters long and don't include `/ \ : * ? " < > |` or control characters.
- `Importar` checks that the text is valid JSON and at most 200000 characters; it doesn't overwrite an existing profile unless you pass `true`.
- The Preinstalled tab's "Script Profiles" section already includes Duplicate, Rename, Export and Import buttons.

#### 🧹 Full Teardown (Destruir)
Closes the UI and does the full cleanup: it disconnects registered connections, cancels threads, removes `Drawing` objects and registered instances, and releases the library's global connections (screen size, drag and `Label` updates), fully freeing the memory. It also empties the library's internal registries (theme, search index, text scale, elements), leaving everything ready in case your script creates another window afterwards — in that case the global connections re-attach by themselves. It is instant — it shows no confirmation dialog (that confirmation only appears when the end user taps the window's "✕", not when your code calls this function). It is safe to call more than once, and calling it on an old window doesn't affect a new window that already exists.

```lua
Ventana:Destruir()
```

---

## 📜 Previous version history

Versions before 2.12.6, from the most recent to the oldest. They remain valid for anyone working with an older version of the library; what changed afterwards is in [What's New in v2.14.3](#-whats-new-in-v2143), [What's New in v2.14.2](#-whats-new-in-v2142), [What's New in v2.13.3](#-whats-new-in-v2133), [What's New in v2.13.2](#-whats-new-in-v2132), [What's New in v2.13.1](#-whats-new-in-v2131), [What's New in v2.13.0](#-whats-new-in-v2130), [What's New in v2.12.9](#-whats-new-in-v2129), [What's New in v2.12.8](#-whats-new-in-v2128) and [What's New in v2.12.7](#-whats-new-in-v2127).

## 🆕 What's New in v2.12.5

A round of new API capabilities. The library code already included them, but they were missing from this README — they are now documented with their real fields (verified against the code):

- **Three new controls:** [`RangeSlider`](#14-rangeslider-range-slider) (min–max range with two handles), [`NumberStepper`](#16-numberstepper) (− / + buttons with an editable field) and [`TagInput`](#15-taginput-tag-list) (a "chips" tag list).
- **Two new layout elements:** `Seccion:Imagen` (an image with an aspect ratio) and `Seccion:Grupo` (several buttons in one row, which stack vertically on their own when there isn't enough width).
- **Table-driven building:** `Seccion:Construir(lista)` and `Ventana:ConstruirDesdeSchema(schema)` build whole controls, sections and tabs from data, without one call per control.
- **Change history (Undo / Redo):** `AlanUI:Deshacer()`, `AlanUI:Rehacer()` and query functions. It's automatic — it records any control change (50 steps max). The Preinstalled tab includes a ready-made section with the buttons.
- **`AlanUI:Confirmar(cfg)` modal:** a confirmation dialog with customizable buttons, in the same style as the "✕" one.
- **Control locking and highlighting:** every interactive control accepts `Locked`/`LockedTitle` and exposes `Lock`, `Unlock`, `IsLocked`, `SetLockedTitle` and `Highlight`.
- **Title-bar tags:** `Ventana:AgregarTag(cfg)` adds color pills (e.g. "BETA", "v1.2") next to the title, with gradient and animated rainbow support.
- **New window functions:** `Minimizar`, `Mostrar`, `EstaVisible`, `Resetear`, `AgregarDivisorSidebar` and `Tab:CrearDivisor`.
- **`AlanUI:CrearVentanaConSeguridad(config)`:** like `CrearVentana`, but asks before replacing a window that belongs to **another** script and is already open.
- **More profile control in `SaveManager`:** `Duplicar`, `Renombrar`, `Exportar` (copies the profile as text to the clipboard) and `Importar` (from text). The Preinstalled tab's "Script Profiles" section already has the buttons.
- **Extra fields on existing controls:** `Boton` (`Interact`), `Label` and `Parrafo` (`Descripcion`), `Parrafo` (image, thumbnail and its own buttons), `Dropdown` (options with description, icon, lock and separators), `CrearTab` (asset icon and icon color) and `CrearVentana` (`Orientacion`).
- **New events:** `AlanUI.Eventos.TipoCambiado` and `AlanUI.Eventos.HistorialCambiado`.
- **`Keybind` modes:** `Modo = "Press"` (default), `"Hold"` (`true` on press, `false` on release) or `"Toggle"` (alternates `true`/`false`). See [Keybind](#5-keybind).
- **`AlanUI:Dialogo` and extended `Confirmar`:** a modal that picks its icon, border and button from a `Tipo` (`info`, `question`, `success`, `warning`, `error`). `Confirmar` now accepts `Ancho`, `ColorBorde` and `Casilla`.
- **"New script detected" message redesigned:** it uses the same modal as the rest, with a yellow border and **visible** buttons and "Don't ask again" checkbox. Before, only their texts showed: they were built with `Utils.BotonBase` without a `Transparencia`, and `BotonBase` is transparent by default.
- **Remembered window position:** `GuardarPosicion` (default `true`), `PosicionInicial` and `Ventana:ResetearPosicion` / `GuardarPosicion` / `CargarPosicion`. The Preinstalled tab has a toggle and a button.
- **`Seccion:Columnas`:** splits a section into two columns that stack by themselves when they don't fit.
- **`ColorPicker` with `Estilo = "2D"`:** saturation/value square and hue bar. It's optional; the default is still the `"RGB"` style.
- **`AlanUI.Opciones`:** `ColorPickerEstiloPredeterminado`, `GuardarPosicionVentana`, `ConfirmarCierre`, `EscalaInterfazPredeterminada`, `EscalaTextoPredeterminada` and `BordeVentanaPredeterminado`.
- **Real initial size (bigger):** the "Interface size" and "Text size" sliders **showed** 125 % and 150 %, but the interface started at 100 % (the `Slider` doesn't run its `Callback` when created, so nothing applied those values). They are now really applied on open: the text starts bigger. Change them with `AlanUI.Opciones.EscalaInterfazPredeterminada` and `EscalaTextoPredeterminada` (in %); saved settings still win.
- **A new window no longer inherits the previous one's text size:** that factor belongs to the module and was never reset, so a script's second window could be born with the text the first one left behind.
- **Gradient and animated borders:** `CrearVentana({ Borde = ... })`, `Ventana:EstablecerBorde(...)` and `Borde` on modals. They accept the same as a tag plus the **theme colors**. See [Gradient and animated borders](#-gradient-and-animated-borders-v2125). The Preinstalled tab has its selector.
- **Active tab:** besides the bar, it gets a very soft accent tint. And a bug was fixed: when toggling the orientation, the active tab was painted with the accent color and stayed that way after switching tabs.
- **Slider with a handle:** a circle at the end of the fill shows where the value is (`Manija = false` removes it).
- **Focus ring:** text fields (`Input`, `NumberStepper`, `TagInput`, the `ColorPicker` hex, search boxes and the `Slider` value) show an accent border while you type.
- **Notifications:** the accent strip is consumed over the notification's duration.
- **Drawn header icons:** the ✕ and the "—" are no longer text/emoji (they changed with each executor's font) but drawn bars.
- **Search "No results":** if nothing matches, a message appears instead of a blank page.
- **Lighter Preinstalled tab:** FPS, frametime, memory and health are only written when the tab and the window are visible. The frame counter and the health reference (at 5 s) keep running.

> ℹ️ Each one has its own reference section further down, under "API Reference". For the full field list, see those sections — this list is just the summary.

## 🎬 Animation consistency review (v2.12.5)

- **Direct feedback without tween:** what responds to the finger or cursor while dragging (slider fill, window size and scale from the Preinstalled tab, and the TextBox number) no longer animates: it follows the movement instantly. Changes made by code (loading a profile, `Set()`) still animate.
- **Interface animation durations come from `AlanUI.Motion`.** `Motion.Directo = 0` applies a change without a tween. A few decorative or continuous effects are fixed on purpose (the `Highlight` pulse, the tags' rainbow spin, the lock shake) as are interaction timers (long-press, `NumberStepper` auto-repeat).
- **Curves with purpose:** `EaseEntrar` (Quart Out) for things that enter, `EaseSalir` (Quad In) for things that leave, `EasePop` for bounces. Before, `EaseSalir` was identical to `EaseEntrar`.
- **Tabs and window buttons use the same click as everything else:** they no longer use a plain `MouseButton1Click`; they get the anti-scroll threshold and the touch pop.
- **Visible entrances and exits:** `AgregarTag` pills and `TagInput` chips pop in; chips shrink out when removed; the arrow of collapsible sections and panels rotates with animation.
- **Fix:** the window shadow used the wrong property (`Transparencia` instead of `BackgroundTransparency`), so its fade-in never ran.
- **Fix:** the numeric counter of a `Slider` with decimals showed wrong values while animating (e.g. "0" instead of "0.3"). It now uses the decimals of `Incremento`.
- **Faster window:** close 0.18s, restore 0.25s, and the splash loading bar is capped at 1.0s (it could reach 2.2s with many controls).
- **Animated locking:** `Lock()` now fades in the veil and slides in the "🔒 reason" badge with a bounce; `Unlock()` fades it out. `IsLocked()` and the veil's `Visible` still change instantly. A control born with `Locked = true` appears directly, without animation.
- **Tapping a locked control:** the badge shakes (±3px, 0.25s) and flashes red, to signal it can't be used.
- **Persistent notification:** tapping it gives feedback (pop + lit border) before it closes. If tapped while still entering, it closes directly.
- **Splash:** the background panel now also fades in (before, it appeared fully opaque at once and only its texts animated).
- **Tabs and sidebar dividers:** they fade in, but **only if created once the window is already visible**. Ones created during the initial build are covered by the splash and are not animated.
- **Fix (Dropdown / ColorPicker):** the panel no longer closes when a finger starts a scroll outside it. It now closes only on a real tap (same anti-scroll threshold as `ClickConfiable`: 18px on touch, 10px with a mouse). With a mouse, it closes on release instead of on press.
- **Fix (memory):** notifications, `TagInput` chips and dialogs destroyed at runtime used to leave their entry in the internal theme and text-scale registries, never freed. Each entry is now marked when its instance is destroyed and the registries are compacted in batches.
- **Animated orientation change:** when switching between side tabs and the top bar, the bar that appears slides in with a fade (before, the change was instant).
- **Animated theme change:** colors transition smoothly instead of jumping. Only visible elements are animated; what is in hidden tabs changes directly, to avoid animating hundreds of instances nobody sees. During the initial build and when restoring the saved theme under the splash, it is applied directly.
- **Animated dividers:** `Ventana:AgregarDivisorSidebar` and `Tab:CrearDivisor` grow from zero with a fade when created with the window already visible.
- **Fix (hold-to-show tooltip):** reinforced on touch. It uses the same threshold as `ClickConfiable` (18px on touch; it was 10px, too strict for a finger), watches the touch every 50 ms instead of checking once at the end, and adds the `TouchLongPress` event as a second trigger. I couldn't reproduce it without Roblox: this is a reinforcement based on the code, not a confirmed cause.

## 🆕 What's New in v2.12.4 (patch)

A round of visual and feedback improvements, aimed at making the interface confirm more clearly when an action registered:

- **Clearer, animated collapsible sections:** the whole header now responds with a subtle hover on touch/cursor (before, only the arrow hinted it was interactive), and collapsing/expanding now animates the height instead of snapping instantly. Transitions triggered by the search bar (expand all while searching, restore on clear) stay instant on purpose — animating many sections at once while typing a search would feel slow.
- **Shinier sliders:** the fill bar's gradient (it already existed, but was very subtle) now has more intensity on `Slider` and on `ColorPicker`'s R/G/B channels.
- **Validation flash (green/red) on 3 controls:** `Slider` (value TextBox), `Input` with `Tipo = "number"` or `Tipo = "pattern"`, and `ColorPicker`'s Hex field. Before, typing an invalid value and pressing Enter reverted silently, with no sign anything happened — now a red flash confirms it was rejected, a green one confirms it was accepted.

## 🆕 What's New in v2.12.3 (patch)

- **Text no longer gets cut off as easily:** controls with single-line text in a fixed space (any control's name, `Label` values, etc.) now automatically shrink the font just enough to fit fully, before falling back to a "…" cut as a last resort. Recalculates on its own when the window is resized, the text-scale slider moves, or a control's text changes live.
- **Preinstalled tab warnings, fully readable:** the "System warnings" messages (ProtectGUI, Teclado, Gamepad) no longer cut off mid-sentence — now shown in full, wrapping to multiple lines if needed.
- **`RadioGroup` no longer "burns out" white on mobile:** holding a finger down or tapping a control repeatedly no longer stacks the hover-brightening effect up to pure white. Affects most of the library's controls, not just `RadioGroup`.
- **Sliders no longer steal scroll on mobile:** before, if a finger passed over a `Slider` (or `ColorPicker`'s channels) while trying to scroll the page, the slider would move instead of letting the page scroll. Now the gesture waits to be resolved by its dominant direction (horizontal = drag, vertical = scroll) before reacting. Behavior change: a short tap with no drag no longer jumps the slider's value to the touched point — it used to, and that was exactly what caused this bug.

## 🆕 What's New in v2.12.2 (patch)

`Seccion:Label` gets four new capabilities, aimed at cases like showing FPS, a detected key, or a script's live status:

- **`RichText` on the dynamic value:** until now `RichText` only applied to the Label's title; it can now also be passed for the value that changes via `Set()`, allowing tags like `<font color='#00FF00'>OK</font>` directly in the text.
- **`SetColor(color)`:** changes the displayed value's color on the spot (e.g. green for "OK", red for "Error"), without touching the title's color. The chosen color persists even if the user switches themes afterward — before this fix, a theme change would have silently overwritten any custom color.
- **`SetTexto(texto)`:** alias for `Set()`, for when "Set" reads ambiguous next to "SetColor".
- **Optional auto-update with `Cada` + `Actualizar`:** passing `Cada = 0.5` (seconds) and an `Actualizar` function that returns the new value makes the Label refresh itself — no need to build your own loop. Internally, **all** auto-updating Labels in a window share a single global loop (not one per Label), so creating several doesn't cost extra threads.
- **`AlanUI:ActualizarLabel(flag, texto)`:** shortcut to update a Label by its `Flag` without having to keep the reference returned by `Seccion:Label(...)`.

```lua
-- With RichText
local lbl = Seccion:Label({ Texto = "Status", Flag = "st", Valor = "–", RichText = true })
lbl:Set("<font color='#00FF00'>OK</font>")

-- With dynamic color
local lbl = Seccion:Label({ Texto = "Ping", Flag = "ping", Valor = "–" })
lbl:Set("25ms")
lbl:SetColor(Color3.fromRGB(0, 255, 0)) -- green = good

-- With auto-update (every 0.5s)
Seccion:Label({
    Texto = "FPS", Flag = "fps", Valor = "–",
    Cada = 0.5,
    Actualizar = function() return tostring(math.floor(workspace:GetRealPhysicsFPS())) end,
})

-- Global helper, no need to keep the Label's reference
AlanUI:ActualizarLabel("ping", "30ms")
```

## 🆕 What's New in v2.12.1 (patch)

A round of fragility and touch-accessibility fixes, found during a code audit + retest on a real device (Android, Delta executor):

- **Type guards on all 11 controls with a public `Set`** (`Slider, Input, Dropdown, ColorPicker, Keybind, RadioGroup, Toggle, Casilla, Progreso, Label, Parrafo`): passing the wrong type now logs a warning (`AlanUI:_RegistrarError`) and that particular `Set` call is ignored, instead of crashing the developer's script with a cryptic error like `invalid argument #1 to 'clamp'`.
- **`:Set(v)` and `.Set(v)` now behave the same (observable behavior change):** before, calling a public `Set` with a colon (`control:Set(50)`, a very common Lua syntax mistake) accidentally passed the control's own table as the value instead of the real `50` — this usually ended in a crash. Both call styles are now normalized and work identically. This is additive and shouldn't break any existing script that was already calling `.Set(v)` correctly.
- **Dynamic `ClickConfiable` threshold based on device:** 18px on touch, 10px on mouse (previously a fixed 10px for both). A normal tap on mobile drifts 15-20px between touch-down and lift-off without the user perceiving it as a scroll; with the old threshold, that normal movement got discarded as "was a scroll" and the click never registered.
- **Enlarged hitboxes on 6 controls:** `Toggle`, `Casilla`, `RadioGroup`, `Dropdown` options, `ColorPicker` swatches, and tab buttons (both sidebar and horizontal bar) now respond to touch in a larger area than their visual size, with zero change in appearance — more generous on isolated controls (`Toggle`/`Casilla`, +20px in diameter) and more conservative on controls that sit right next to a neighbor in a list (`RadioGroup`, swatches and tabs, +14px; `Dropdown`, +12px, the tightest one because its options are only 2px apart). On mobile, this feels like the controls are bigger than they actually are.
- **Visual fix in `RadioGroup` on mobile:** the chosen option could lose its blue highlight right after being tapped (a `Utils.Hover` issue restoring a stale color on release, unrelated to the stored value itself). Not noticeable on PC because the mouse doesn't fire the same event on click.
- **Adjusted Tablet vs. Mobile heuristic:** before, a phone in landscape with enough width (e.g. 714×360) could be classified as "Tablet" based on width alone. Height is now also considered: under 500px, it's classified as "Mobile" regardless of width. If your script relied on the previous classification in that viewport range, `AlanUI:ForzarTipo("Tablet")` is still available to force it manually.
- **`AlanUI:Profiler()` miscounted active Flags:** it always returned `Flags: 0`, no matter how many existed. `AlanUI.Flags` is a proxy table (the real values live elsewhere internally), and `pairs()` doesn't go through that proxy — it was iterating over a table that's always empty by design. Now it counts from the right place. Only affected that one diagnostic number, nothing functional.

## 🆕 What's New in v2.12

Collapsible sections: every section can now be collapsed/expanded with a click, so users can temporarily hide parts of the UI they aren't using without losing their place.

- **Collapsible by default:** `Tab:CrearSeccion("Name")` creates a section with a clickable header — arrow on the left (▶ collapsed / ▼ expanded) plus title. Clicking the entire header (not just the arrow) expands/collapses. The header is a full-width transparent button, easy to tap on mobile.
- **Backwards compatible:** `Tab:CrearSeccion("Name")` with no second argument still works as always, now with the collapsible behavior added. To revert to the old text-only header: `Tab:CrearSeccion("Name", { Colapsable = false })`.
- **Start collapsed:** `Tab:CrearSeccion("Name", { ColapsadaPorDefecto = true })` — useful for advanced sections not every user needs to see. Only takes effect if the section is collapsible.
- **Collapsed state does NOT persist between sessions:** it's an ephemeral visual setting, not saved in the `.json`. Every time the window opens, all sections start in their default state (expanded, or collapsed if `ColapsadaPorDefecto = true` was passed).
- **Interaction with the global search bar:** while a search is active, all sections auto-expand so the user sees the results without having to open each section by hand. When the search is cleared, each section returns to its previous state (collapsed ones stay collapsed).

```lua
-- Collapsible by default
local Section = Tab:CrearSeccion("General")

-- No collapse (old behavior)
local FixedSection = Tab:CrearSeccion("Other", { Colapsable = false })

-- Collapsible, but starts collapsed
local AdvancedSection = Tab:CrearSeccion("Advanced", { ColapsadaPorDefecto = true })
```

> 📝 **Update (v2.12.4):** in v2.12, collapsing/expanding was instant (`Visible`, no size tween). Since v2.12.4 it **does animate the height** when you click; only the transitions triggered by the search bar remain instant on purpose.

## 🆕 What's New in v2.11

New environment diagnostics system: AlanUI now knows what kind of device it's running on and clearly reports what it supports, instead of failing silently.

- **Extended `AlanUI.Capacidades`** with `Tipo` (`PC`/`Movil`/`Tablet`/`Consola`/`Studio`/`Desconocido`), `Plataforma`, `ViewportSize`, `EsStudio`, `TieneTouch`, `TieneMouse`, and derived `EsTactil`/`EsEscritorio`/`EsTouchOnly`. Recalculates live if the viewport changes (rotating a phone, resizing the Studio window).
- **`AlanUI:VerificarSoporte(nombre)`** — checks if a specific feature (`"Archivos"`, `"Drawing"`, `"SetClipboard"`, etc.) is available, with a level (`requerido`/`recomendado`/`opcional`) and a message explaining what's lost if it's not.
- **`AlanUI:ForzarTipo(tipo)` / `LiberarForzado()`** — manually fix a wrong classification (a tablet detected as mobile, for example). Persists across script re-runs within the same session.
- **`AlanUI:DiagnosticoCompleto()`** — full snapshot meant for bug reports.
- **New "🖥️ Environment Diagnostics" section** in the Preinstalled tab, between "Information" and "Appearance": shows the detected device, how many features are supported, and specific warnings only when something's missing.

```lua
if AlanUI:VerificarSoporte("Drawing").ok then
    myESP()
end

AlanUI.Eventos.TipoCambiado:Connect(function(tipo) print("Now:", tipo) end)
```

## 🆕 What's New in v2.11.2 (patch)

Small fixes and improvements to `Keybind`, `Input`, and the save system, from a code-review pass:

- **`Keybind` now actually keeps listening for the assigned key after it's assigned:** before, the `Callback` fired exactly once, at the moment the key capture closed — pressing it afterward in-game did nothing at all, and you had to wire up your own `UserInputService.InputBegan` on the side. There's now a persistent listener running for as long as the window is alive (plain keyboard, with modifiers, and gamepad).
- **The `Callback` no longer fires when assigning or reassigning the key, only when pressing it in-game:** before, the act of capturing a new key already fired the `Callback` once — for a toggle-style `Callback`, this meant assigning the key already flipped the state before the user ever pressed it. If your script relied on that fire-on-assign behavior, move that logic to your own listener on `AlanUI.Eventos.FlagCambiada` for that flag.
- **Conflict detection between `Keybind`s:** if two `Keybind`s in the same window end up sharing the same key (and the same modifiers, if using `ConModificadores`), a notification warns which ones — without blocking the assignment or changing either one automatically; the decision stays with whoever's using the script. Checked both when reassigning a key by hand and when loading a saved profile that already had the conflict (one grouped notification per combination, not one per involved Keybind).
- **`GetPlatform()` can no longer take the whole module down:** in Studio (and in executors with a restrictive sandbox), that `UserInputService` method requires a capability a `LocalScript` doesn't have — calling it unprotected meant the exception cut off AlanUI's entire load. Now wrapped in `pcall`, falling back to `nil` as a safe value (the rest of the code already knows how to handle that, falling back to the normal environment-detection heuristic).
- **Character counter on `Input`:** shows up as a warning ("180/200") once the text gets close to the `MaxCaracteres` limit (80% or more) — before, the limit was invisible and only noticeable once the text had already been cut. Can be turned off per field with `OcultarContador = true`.
- **Versioned save format:** saved `.json` files now carry an internal `__version` field, meant to let old files be migrated automatically if the format changes down the line. Doesn't affect anything you already have saved — files from before this change still load exactly the same way.

## 🆕 What's New in v2.10.2 (patch)

Code fixes and improvements found while auditing the docs:

- The window shadow now covers the **whole screen** (was an edge-hugging halo before), with a smooth 0.25s fade-in on open. (Before, its fade-in never ran because of a wrong property name; it does now.)
- `Dropdown`/`ColorPicker` headers now use the same anti-"lost tap" system as every other control.
- `AlanUI.Motion.HoverIntensidad` is now actually wired into `Utils.Hover`'s default (was declared but unused).
- `ColorPicker` swatches now update their border color on theme change.
- Row/toggle/slider hover used a fixed 0.15s duration instead of `AlanUI.Motion.Hover` (0.12s) — now consistent, and `Utils.Hover` accepts an optional fourth `duracion` parameter for cases that need to override it.
- The tab sidebar now scrolls: with 15+ tabs, it used to overflow with no way to see them all.

## 🆕 What's New in v2.10.1 (patch)

Four fixes on top of the v2.10 visual improvements, found in a follow-up review. No new functionality.

- **Window shadows stayed visible after minimizing:** minimizing the window shrinks it to (0,0) and hides it, but the 3 shadow layers behind it never hid along with it — they stayed as dark squares floating in the center of the screen, especially visible on light backgrounds. Shadows now follow the window's visibility in addition to its size and position.
- **Inconsistent hover on tabs and `RadioGroup`:** due to a parameter mix-up, tab buttons (sidebar and top bar) and `RadioGroup` buttons got a 12% hover intensity instead of the 20% used everywhere else — they felt "duller" than the rest of the controls. Fixed in all three spots.
- **The "lost first tap in scroll" fix (v2.10) only covered `Boton`:** extended to every control living inside a tab's scrollable page — `Toggle`/`Casilla`, `Dropdown` options, `RadioGroup`, `ColorPicker` swatches, and all three `Keybind` variants.
- **Small overlap between the `Slider`'s expanded hitbox and its value field:** the Slider's enlarged touch area overlapped 2px with the bottom edge of the text field above it. Adjusted so both sit exactly flush, with no overlap or gap.

---

## 🆕 What's New in v2.10

Twelve visual and touch-experience improvements, no business logic touched and nothing existing broken.

### 🎨 Visual

- **Soft shadow behind the window:** three layers of semi-transparent `Frame` behind the main window, giving it a sense of depth — it used to float "stuck" to the game with no elevation effect at all.
- **Rounder corners:** the main window's corner radius went from 10 to 14px, a more modern look.
- **More noticeable hover:** the brightening on mouse-over went from 14% to 20% — the interface feels more responsive.
- **More breathing room between sections:** vertical spacing between sections within a tab went from 8 to 14px.

### 📱 Touch / mobile experience

- **Bigger hitbox on `Slider`:** the real touch area is now 20px (up from 10px, the same height as the visual bar) — much easier to tap with a finger, without changing how the bar looks.
- **More responsive buttons inside scrollable lists:** buttons used `MouseButton1Click`, which inside a `ScrollingFrame` sometimes "ate" the first tap thinking it might be the start of a scroll. They now use a press/release pattern with a movement tolerance — just as precise, without that issue.
- **Faster opening on all devices:** the window's opening animation now lasts 0.25s (was 0.45s with a keyboard and 0.3s on mobile).
- **Higher minimum text size on mobile:** the text scale floor went from 6px to 9px on touch devices — 6px is practically unreadable on a high-res phone.

### 🧩 New controls

- **`Seccion:Divider`:** a lightweight visual separator between groups of related controls within a section — a thin line, with or without text, much lighter than using `Parrafo` for the same purpose.
- **Optional `Icono` on `Seccion:Boton`:** buttons like "💾 Save" or "🗑️ Delete" with a simple `cfg.Icono = "💾"`, no extra instance added.
- **Common color palette in `ColorPicker`:** a row of 8 swatches (red, green, blue, yellow, magenta, cyan, white, black) above the R/G/B sliders — one click for the most-used colors, instead of typing hex or dragging 3 sliders.

```lua
Seccion:Divider({ Texto = "Advanced settings" })

Seccion:Boton({
    Texto = "Save",
    Icono = "💾",
    Callback = function() end,
})
```

---

## 🆕 What's New in v2.9.1 (patch)

Six fixes on top of the v2.9 new controls, found in a follow-up review. No new functionality.

- **Crash in `Keybind` with `Defecto = Enum.KeyCode.X` + `ConModificadores = true`:** passing a plain `Enum.KeyCode` as `Defecto` together with `ConModificadores = true` made the control fail on creation (it tried to read `.KeyCode` off an `EnumItem`). `Defecto` now gets normalized automatically to the table format `ConModificadores` expects.
- **Type inconsistency in touch `Keybind` with modifiers:** on mobile without a keyboard, cycling through common keys via long-press could leave `valor` sometimes as a table, sometimes as a plain `Enum.KeyCode`, depending on timing. Type now stays consistent with `ConModificadores`.
- **Loading a `Keybind` with an invalid key returned `nil`:** if the saved `.json` had the name of a key that no longer exists, reconstruction returned `nil` instead of falling back to the safe default (`Enum.KeyCode.Unknown`).
- **`Input` with `Tipo = "pattern"` and a `Regex` that already had `^`/`$` never validated anything:** in a Lua pattern, `^` is only an anchor as the first character — passing `Regex = "^%d+$"` ended up anchoring twice (`^^%d+$$`), which never matches. Patterns with or without explicit anchors are now accepted the same way.
- **`ColorPicker.Set()` (public) wasn't firing the `Callback`:** an internal cache meant for live dragging made updating the color from code never actually run the `Callback`, unlike typing the hex by hand (which did fire it). Both paths now behave the same.
- **`Seccion:Progreso` triggered an unnecessary auto-save cycle on creation:** it wrote its initial value through the same mechanism that schedules an auto-save, same issue already fixed for `Label` in v2.8. It now writes straight to internal storage, without that side effect.

> ⚠️ **If you saved any `Keybind` with v2.8 or earlier:** due to the serialization bug fixed in v2.9, those saves ended up corrupted or empty — they don't recover on their own after updating. Reassign those Keybinds once after updating and they'll save/load correctly from then on.

> 📝 **Note on `Input` with `Tipo = "number"`:** like the rest of `Input`, validation and the `Callback` fire on focus loss (`FocusLost`), typically by pressing Enter or tapping outside the field — not on every keystroke while typing. If the user switches fields without pressing Enter, the value is still saved to the Flag, but the `Callback` only runs if `FocusLost` reports it closed via Enter.

---

## 🆕 What's New in v2.9

Five new controls, filling concrete gaps in the API without touching the behavior of anything that already existed.

### 🎨 `ColorPicker` with a Hex field
Below the three R/G/B sliders there's now a `#RRGGBB` text field (also accepts the short form `#RGB`). Typing a valid hex moves all three sliders at once; moving the sliders updates the hex automatically. An invalid hex simply reverts to the last valid color on focus loss, without flagging an error.

### 🔢 `Input` with validation (`Tipo`)
`Seccion:Input` now accepts an optional `cfg.Tipo`:
- `Tipo = "number"` — only accepts numbers; with optional `Min`/`Max`, the value gets clamped to that range. The `Callback` receives an actual number, not a string.
- `Tipo = "pattern"` — validates against a Lua pattern (`cfg.Regex`), anchored to the full string.

Without `Tipo`, behavior is exactly as before (free text).

```lua
Seccion:Input({
    Texto = "Target level",
    Flag = "targetLevel",
    Tipo = "number", Min = 1, Max = 100,
    Callback = function(n) print("Level:", n) end, -- n is a number
})
```

### 🔘 `Seccion:RadioGroup` (new control)
An alternative to `Dropdown` when there are only a few options (2-4 is the typical case): all of them stay visible in a horizontal row, no dropdown needed. Single selection.

```lua
Seccion:RadioGroup({
    Texto = "Mode",
    Flag = "mode",
    Opciones = {"Farm", "PvP", "Raid"},
    Defecto = "Farm",
    Callback = function(v) print("Mode:", v) end,
})
```

### 📊 `Seccion:Progreso` (new control)
A read-only progress bar (the user can't drag it), meant for cooldowns, auto-farm progress, data loading, etc. Updated with `Set(0-100)`.

```lua
local bar = Seccion:Progreso({ Texto = "Farm progress" })
bar.Set(45) -- 45%
```

### ⌨️ `Keybind` with modifiers (`ConModificadores`)
With `cfg.ConModificadores = true`, the Keybind also captures whether Ctrl/Shift/Alt were held down along with the key — the value goes from a plain `Enum.KeyCode` to a table `{KeyCode, Ctrl, Shift, Alt}`. Without that option, behavior is identical to before. The displayed text builds itself, e.g. "Ctrl+Shift+F".

```lua
Seccion:Keybind({
    Texto = "Attack combo",
    Flag = "attackCombo",
    ConModificadores = true,
    Callback = function(v)
        print(v.Ctrl, v.Shift, v.Alt, v.KeyCode)
    end,
})
```

### 🐛 Save fix

- **`Keybind` values weren't saving or loading correctly:** `Enum.KeyCode` (and now the modifiers table too) never had special handling on save, unlike `Color3` — `HttpService:JSONEncode` doesn't know how to serialize an `EnumItem`, so a saved Keybind ended up corrupted or empty on reload. It now gets packed into its text name and correctly rebuilt on load, same as colors already were. **Keybinds saved with v2.8 or earlier don't recover on their own after updating — they need to be reassigned once** (see the note under "What's New in v2.9.1" above).

---

## 🆕 What's New in v2.8

This round comes from several internal audits focused on performance, connection cleanup, and separating responsibilities inside the Preinstalled tab.

### 💾 Redesigned saving: two independent systems

- **Preinstalled now manages ONLY its own settings** (theme, orientation, scale, window width/height, text size) with its own Save/Load/Delete (`SM:GuardarUI`/`CargarUI`/`ListarUI`/`EliminarUI`), in a folder separate from everything else.
- **New "Script Profiles" section inside Preinstalled:** manages your own script's Flags (everything that isn't an interface setting) with a Dropdown + Save as new profile + Load + Delete. Shows up automatically in any script using AlanUI, no extra code required.
- `AlanUI:MarcarComoUI(flag)` (new): marks a Flag as interface-only so the profile system never includes or overwrites it.
- **Redesigned auto-save:** instead of writing to disk ~0.4s after each change, it now checks every 10 seconds whether anything actually changed and only then saves once — same result, far fewer disk writes over a long session.
- **Check before overwriting:** the manual "Save" button now compares against the existing file — if nothing changed, it reports "Already up to date" instead of rewriting the same content.
- Every load (profile, interface settings, or the automatic load on script start) now always shows a notification.

### 🐛 Title bar button fix

- **The "✕" button wasn't clearing internal registries:** confirming "Delete" called `sg:Destroy()` directly, without going through the same registry cleanup (`registroTema`, `indiceBusqueda`, `registroEscalaTexto`, `AlanUI.Elementos`) that `Ventana:Destruir()` does. Both paths now clean up exactly the same things.
- **Overlapping "close" and "minimize" touch areas:** each button's real touch area is bigger than its visible icon (to make them easier to tap, especially on mobile), but the spacing between the two buttons didn't account for that extra margin — a slightly imprecise tap on "minimize" could end up triggering "close" instead (which also asks you to confirm destroying the interface). The spacing between centers is now enough that the invisible touch zones don't overlap either.

### 🐛 Tooltip fix

- **Unpredictable closing when holding down on a full row:** since the "hold to show" tooltip extended to the whole row (not just the "?" icon), closing on an outside click only worked if the next tap landed outside that entire row and the panel — a large area, so most "next" taps landed inside and closed nothing. The next click or tap anywhere now closes an open tooltip (not counting the same tap that opened it).

### 🐛 Animation fix

- **Dropdown/ColorPicker sometimes not opening all the way:** the system that prevents two animations from fighting over the same property (canceling the previous one before starting the new one) used to cache by object only, without checking which property was being animated. The same `Frame` can have its color animated by the hover effect AND its size animated when opening (the Dropdown/ColorPicker case) — with the object-only cache, a simple mouse pass near a click would cancel the opening animation halfway through, leaving the panel visually closed (or "shaking" mid-way) even though internal state said it had opened. The cache now distinguishes by object **and** by the animated properties — two animations on different properties of the same object no longer cancel each other out.

### 🐛 Save fix

- **`Label.Set()` was writing to disk on every call:** a `Label` passed its value through the `AlanUI.Flags` proxy, which schedules a disk save every time something is assigned to it. `Label` is typically used for values that change constantly (FPS counter, combat HUD, distance to target) — that meant nonstop disk writes for a value that should never persist, and on top of that, reopening the script would briefly restore the last saved number before your own code updated it. `Label` now writes straight to internal storage (still readable via `ObtenerFlag`/`Get()` as always) without going through the proxy that triggers a save.
- **Colors (`ColorPicker`) getting lost on save:** `SM:Guardar` encoded `_flagsReales` as an argument to the `pcall` call itself, so if `HttpService:JSONEncode` failed, that error wasn't actually protected by the `pcall` and escaped directly. On top of that, `JSONEncode` doesn't know how to serialize a `Color3` (it's not a valid JSON type) and silently turned it into `null` — any saved `ColorPicker` was lost without warning. All the work (packing `Color3` into `{R,G,B}`, encoding, writing) now runs inside the same `pcall`.

### 🧹 Connection cleanup

- `AlanUI:DesconectarYLimpiar(conexion)` (new): disconnects a connection and removes it from the global cleanup registry in a single step — for connections that were already registered with `RegistrarConexion` but get disconnected manually before the window is destroyed (tooltips, expandable panels). Without this, the entry stayed "dead" but kept piling up in the registry.
- The camera (`Workspace.CurrentCamera`) now re-detects itself if it changes at runtime, instead of staying locked forever to whichever one was active when the window opened.

### ⚡ Performance

- The "Health" indicator on the Preinstalled tab no longer walks the entire GUI tree (`GetDescendants()`) every second just to count objects — it now keeps a live counter that goes up and down on its own as instances are created/destroyed.
- The FPS counter moved from its own loop with `task.wait()` to a standard `RunService.Heartbeat` connection, plugged into the same cleanup system as the rest of the library.
- `Dropdown.ActualizarOpciones()` (used to refresh lists, like the saved-profiles one) no longer destroys and rebuilds every button in the list — it reuses whatever still exists and only touches what actually changed.
- Dragging a `Slider` no longer goes through the generic animation machinery on every single pixel of movement — it uses a dedicated, lightweight `Tween` built specifically for high-frequency events.

### 🎨 Visual

- Sidebar/top-bar tab buttons now actually change color when the theme changes (they used to stay stuck with whatever theme was active when they were created).
- The tooltip "?" circle no longer overlaps the text on narrow rows with long right-aligned values (for example "Memory (approx...)" or "Interface size" on the Preinstalled tab).

---

## 🆕 What's New in v2.7

This round comes from an external technical audit (13 concrete proposals), evaluated one by one against the actual code before touching anything — none were applied blindly. Here's what got implemented:

* 🔀 **Conditional visibility between controls (`VisibleSi`, new):** any element can hide or show based on the value of ANOTHER flag, without you having to call `.Set()` by hand. Built for the typical case "if Auto Farm is on, show Distance/Priority/Ignore Friends". Re-evaluates automatically whenever any flag changes.
  ```lua
  SeccionCombate:Slider({
      Texto = "Distance",
      VisibleSi = function() return AlanUI.Flags.AutoFarm == true end,
  })
  ```
* 📡 **Global events (`AlanUI.Eventos`, new):** react to important changes without manually wrapping every control. `FlagCambiada` (any write to `AlanUI.Flags`), `TabCambiada`, and `TemaCambiado` already fire on their own.
  ```lua
  AlanUI.Eventos.FlagCambiada:Connect(function(flag, valor)
      print("Changed:", flag, "→", valor)
  end)
  ```
* 🔔 **Notifications with `Tipo`, `Prioridad`, and `Persistente` (new):** four semantic types (`Info` / `Success` / `Warning` / `Error`) each with their own fixed accent color, notifications that don't auto-close (`Persistente = true`, dismissed with a click), and a queue that respects priority instead of always being FIFO.
  ```lua
  AlanUI:Notificar({ Titulo = "Error", Texto = "Something failed", Tipo = "Error", Prioridad = 2 })
  ```
* 💾 **Config profiles (`SM:CambiarPerfil`, new):** switch between complete config files ("Farm", "PvP", "Raid"...) with a single call, no need to recreate the window. The named-file infrastructure already existed (`Guardar`/`Cargar` always accepted a name); this is the convenience method that also redirects native auto-save.
  ```lua
  AlanUI.SaveManager:CambiarPerfil(Ventana, "Farm")
  ```
* 🩺 **On-demand profiler (`AlanUI:Profiler()`, new):** an instant snapshot (Flags, Elements, connections, threads, drawings, GUI objects, approximate memory) without needing the Preinstalled tab open. Complements the Health panel that already ran live there.
* 🐞 **`AlanUI.DebugMode` (new):** when `true`, some `pcall`s that today fail silently on purpose (e.g. syncing the color of an already-destroyed theme element) also warn to the console — useful while you're developing your own script.

### 🔧 Internal fixes (no API changes)

- **Memory leak in `AlanUI.Elementos`:** flags from an already-destroyed window used to live forever in this global table. It now gets cleared along with the other internal registries (theme, search, text scale) when a window is created or destroyed.
- **Aliasing in Multi Dropdown:** the selection of a `Dropdown` with `Multi = true` was exposed by direct reference — mutating the table you got from `AlanUI.Flags` or `Get()` from the outside could silently corrupt the control's visual state. It now always hands out a copy (`table.clone`, with a manual fallback for older executors).
- **Toggle and Casilla now share their internal logic** (Flag, registration, assigned key, Callback firing, Set/Get) in a single place instead of being duplicated word-for-word. No visible change for library users, but a future fix in either one now automatically applies to the other.

> 💡 The audit evaluated 13 proposals in total; 5 were left out on purpose (splitting the theme registry by category, indexing the search bar by word, an external plugin system, and splitting `CrearVentana` into internal modules) because they'd add complexity without a measurable benefit at the actual scale this library is used at, or because they're better tackled after another structural change first.

---

## 🆕 What's New in v2.6

* 📏 **Bigger Slider value boxes:** the entire row height for each `Slider` grew (44px → 54px) so the value box could get a real size (110×32, up from 54×20) without cramping against the bar or the label. Affects every slider in your interface, including the Preinstalled tab.
* 🏷️ **Fixed AlanUI credit:** the window's `Titulo`/`Subtitulo` are still 100% customizable (that's **your** script's own identity), but the subtitle now always ends in "• AlanUI" — with no way to strip it out from `CrearVentana(cfg)`. The creator credit (`@alanbeikersFFXD`) stays fixed in the Preinstalled tab, as it already was.
* 👆 **Hold-to-show tooltip (new, in addition to the "?"):** holding down anywhere on a row (not just the icon) also reveals its tooltip — built especially for mobile. It automatically tells apart a genuine "hold still" from a scroll gesture (moving more than the threshold —18px on touch, 10px with a mouse— while holding cancels it). Besides watching the touch, it also reacts to the row's `TouchLongPress` event. The **next** click or tap anywhere closes an open tooltip.
* ⚠️ **Confirmation before deleting the window:** tapping "✕" now asks you to confirm ("Cancel" / "Delete") before destroying the interface — protects against losing your session from one extra tap, especially on mobile. The `Ventana:Destruir()` API (for programmatic use from your own script) stays instant on purpose, with no dialog.

### 🔧 Bug fixes (two audit rounds)

Two full external reviews of the library were checked line-by-line against the actual code before touching anything. These fixes came out of that:

- **Real leak on re-executions:** two `UserInputService` connections (`InputChanged`/`InputEnded`) lived at the module level, outside the auto-cleanup system — they piled up forever on every script re-execution. The most important fix in this round.
- The text-scale registry (`registroEscalaTexto`) also never reset between executions — same kind of leak, now fixed.
- `UIStroke` borders on the main window, the tooltip, the Casilla, the ColorPicker, notifications, section cards, and the minimize pill weren't updating on theme change — they stayed stuck on the initial theme's color. `Utils.Frame` now accepts `ClaveTemaBorde` to register this automatically.
- An open tooltip wasn't closing if the window got destroyed while it was visible (its overlay is a separate `ScreenGui` that survives on its own).
- `Input.Set(v)` (the public method) wasn't firing the `Callback`, unlike Toggle/Slider/Dropdown/Keybind/ColorPicker, which do — now consistent across every control.
- Auto-save writing to the wrong file: re-executing the script with `AutoGuardar = false` after a session with `AutoGuardar = true` could silently keep saving under the previous (already-destroyed) window's `NombreConfig`.
- Drag connections (`Utils.Arrastrable`) and keybind-capture connections (Keybind waiting for a key) are now registered with the global cleanup system, instead of relying solely on the user finishing the gesture/assignment on their own.

---

## 🆕 What's New in v2.5

* 🔎 **Smarter Dropdown search:** as you type, the first visible match is automatically highlighted, and pressing **Enter** selects it instantly — no need to click it. Works on any `Dropdown` with more than 8 options (where the search box already gets added automatically).
* 🧭 **Redesigned active-tab indicator:** the selected tab used to fill its entire background with the accent color. Now it uses a thin bar instead (side bar in vertical mode, bottom line in horizontal mode) — accent now means "this is active" instead of being one big block of color. The tab's background stays neutral at all times.
* 🎯 **More accurate tooltips:** the "?" circle now calculates its position against the real width of the text AND against where the row's right-side content actually starts (switch, badge, textbox, button), instead of a fixed margin — it adapts differently per control type automatically. It also updates live if you change the text size from the Preinstalled tab.
* 🌗 **More contrast in the Black and White themes:** section backgrounds (`Panel`) are now more clearly distinguishable from the general background (`Background`), so the window's visual hierarchy reads better at a glance.
* 🎬 **`AlanUI.Motion`:** a table of named animation durations (`Directo`, `Hover`, `Press`, `Expand`, `Page`, `Modal`, `Spin`) instead of loose numbers scattered across the code — a foundation so future library animations (and yours, if you want to reuse it) follow the same movement personality.

```lua
-- AlanUI.Motion IS public — you can use its durations in your own
-- Tweens so they feel consistent with the rest of the interface:
local info = TweenInfo.new(AlanUI.Motion.Hover, Enum.EasingStyle.Quad)
game:GetService("TweenService"):Create(myFrame, info, {BackgroundTransparency = 0}):Play()
```

---

## 🆕 What's New in v2.4

* 📊 **Real performance monitor:** the "Preinstalled" tab now shows, besides FPS, **Frame Time (ms)**, a **traffic-light status** (🟢 Excellent / 🟡 Normal / 🔴 Degraded based on FPS), and **approximate memory usage** for the client (when the executor exposes it — if not, the field is simply omitted instead of showing a fake number).
* ✨ **Hover feedback:** buttons, Toggle/Casilla/Slider rows, Dropdown, ColorPicker, and tabs now subtly brighten on mouse-over. Fully automatic — no code changes needed on your end.
* 🎨 **Subtle accent gradient:** the Slider fill, ColorPicker bars, and the initial loading bar now use a light gradient instead of a flat color, and it recalculates automatically on theme change. Also automatic, no code changes required.
* ⚠️ **Development warnings (new):** AlanUI now catches incomplete or mistyped configuration **before** creating the control, and warns in the Roblox console (F9) without ever breaking your script:
  - A `Slider` with no `Defecto` → warns and falls back to `Min`.
  - A `Slider` where `Min` is greater than or equal to `Max` → warns and auto-fixes `Max` so the bar doesn't break.
  - Any control whose `Callback` isn't actually a function (a common typo) → warns and ignores it instead of crashing.
  - A `Button` with no `Callback` → warns, since a button like that does nothing at all.

  > 💡 By design, a `Toggle` or `Casilla` **without** a `Callback` does NOT trigger a warning — that's a valid pattern in AlanUI (saving the flag and reading it later with `AlanUI:Try()`), not a mistake.

  This is separate from the error-catching system that already existed (`AlanUI:ObtenerErrores()`), which still catches errors thrown by your own `Callback` **while it runs** — now both work together: one checks the configuration before the control is created, the other protects execution afterward.

---

## 📄 License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.
