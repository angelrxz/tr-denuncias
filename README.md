# Denuncias y rescate animal

Módulo 5 del sistema de denuncias y rescate animal (TI3043, grupo G01).

## Cómo ejecutarlo

### Stack tecnológico

- **Lenguaje:** JavaScript (Node.js)
- **Servidor:** Express 5
- **Base de datos:** MongoDB, conectado mediante Mongoose
- **Interfaz:** HTML, CSS y JavaScript
- **Integración:** Núcleo municipal y registro de animales (M1)

### Requisitos

- Node.js y npm
- Una instancia de MongoDB accesible
- Acceso al Núcleo/M1 y credenciales de servicio para consultar el registro de animales

### Ejecución local

1. Instala las dependencias:

   ```sh
   npm install
   ```

2. Copia `.env.example` a `.env` (en PowerShell: `Copy-Item .env.example .env`).
3. Completa en `.env` los valores de `MONGODB_URI` y `SERVICIO_CLAVE`. Configura también `NUCLEO_URL`, `M1_URL` y `SERVICIO_RUT` si tu entorno usa valores distintos. No compartas ni subas el archivo `.env`.
4. Inicia el servidor:

   ```sh
   npm start
   ```

5. Abre <http://localhost:3000>.

La aplicación está desplegada en <https://tr-denuncias.onrender.com/>.

## Usuarios de prueba del Núcleo

Usa estas cuentas de prueba para iniciar sesión. La clave indicada es la compartida por el equipo para estas cuentas.

| Perfil | RUT | Clave |
|---|---|---|
| Vecino | `11111111-1` | `tenencia2026` |
| Funcionario | `17777777-3` | `tenencia2026` |

Para probar el rechazo asociado a la RN-04 (prohibición de tenencia), también está disponible el vecino de prueba `9876543-3`, con la misma clave.

## SHA del commit mostrado en el video

`22e80e1246285f214006c7e5c450a548ba877f05`

## Enlaces de la presentación

- **Video demo:** Pendiente de agregar.
- **Diapositivas:** Pendiente de agregar.

## Historias del módulo

| ID | Historia | Responsable (GitHub) | Estado |
|---|---|---|---|
| HU-01 | Como vecino quiero registrar una denuncia para reportar una situación de maltrato o abandono animal. | [angelrxz](https://github.com/angelrxz) | funciona |
| HU-03 | Como funcionario quiero asignar denuncias a inspectores para organizar su atención. | [TheZzenKy](https://github.com/TheZzenKy) | funciona |
| HU-04 | Como funcionario quiero registrar el rescate de un animal para dejar constancia de la atención en terreno. | [pallmall07](https://github.com/pallmall07) | funciona |
| HU-05 | Como funcionario quiero cerrar una denuncia resuelta para actualizar su estado y dejar registro de la resolución. | [phipee](https://github.com/phipee) | funciona |

**HU-04 está parcial:** el servidor cuenta con el endpoint para registrar rescates, pero no se identificó un flujo para hacerlo desde la interfaz web.

## Enlaces del proyecto

- [Repositorio en GitHub](https://github.com/angelrxz/tr-denuncias)
- [Tablero de Taiga](https://tree.taiga.io/project/lamentemaestra-ti3043-grupo-1-modulo-5-denuncias-y-rescate)
