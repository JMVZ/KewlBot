# 🤖 Guía de Configuración del Bot de WhatsApp

## 📋 Configuración Paso a Paso

### 1. ✅ Verificar Requisitos Previos

**Requisitos del Sistema:**
- Node.js versión 14 o superior
- WhatsApp instalado en tu teléfono
- Conexión a internet estable
- Sistema operativo: Windows, macOS o Linux

**Verificar Node.js:**
```bash
node --version
npm --version
```

### 2. 🚀 Instalación y Configuración

**Paso 1: Instalar Dependencias**
```bash
npm install
```

**Paso 2: Ejecutar el Bot**
```bash
# Opción 1: Bot principal (recomendado)
npm start

# Opción 2: Bot alternativo (con navegador visible)
npm run start:alt
```

### 3. 📱 Conectar con WhatsApp

**Cuando ejecutes el bot, verás:**

1. **Código QR en la consola** - Se mostrará automáticamente
2. **Abrir WhatsApp en tu teléfono**
3. **Ir a Configuración > Dispositivos vinculados**
4. **Tocar "Vincular un dispositivo"**
5. **Escanear el código QR de la consola**

### 4. 🎯 Comandos Disponibles

Una vez conectado, puedes probar estos comandos:

| Comando | Descripción |
|---------|-------------|
| `hola` | Saludo del bot |
| `ayuda` | Ver todos los comandos |
| `hora` | Hora actual |
| `fecha` | Fecha actual |
| `info` | Información del bot |
| `ping` | Prueba de conexión |
| `estado` | Estado del bot |
| `echo [texto]` | Repetir texto |

### 5. 🔧 Configuración Avanzada

**Archivos de Multimedia:**
- Coloca imágenes en `assets/ejemplo.jpg`
- Coloca audios en `assets/ejemplo.mp3`
- Usa los comandos `foto` y `audio` para enviarlos

**Personalización:**
- Edita `bot.js` para modificar respuestas
- Añade nuevos comandos en la sección de mensajes
- Cambia la configuración de Puppeteer si es necesario

### 6. 🛠️ Solución de Problemas

**Problema: No aparece el código QR**
```bash
# Solución 1: Reinstalar dependencias
npm install --force

# Solución 2: Usar bot alternativo
npm run start:alt
```

**Problema: Error de autenticación**
- Elimina la carpeta `.wwebjs_auth` si existe
- Reinicia el bot
- Escanea el QR nuevamente

**Problema: Bot no responde**
- Verifica que WhatsApp esté conectado en tu teléfono
- Revisa la conexión a internet
- Reinicia el bot

### 7. 📁 Estructura del Proyecto

```
whatsapp-bot-independiente/
├── bot.js                 # Bot principal
├── bot-alternativo.js     # Bot alternativo
├── package.json           # Configuración del proyecto
├── assets/                # Archivos multimedia
│   ├── ejemplo.jpg        # Imagen de ejemplo
│   └── ejemplo.mp3        # Audio de ejemplo
├── CONFIGURACION.md       # Esta guía
└── README.md             # Documentación principal
```

### 8. 🔒 Seguridad

**Importante:**
- No compartas el código QR con otros
- El bot funciona solo en tu servidor
- Tus datos se quedan en tu computadora
- No uses en servidores públicos sin protección

### 9. 🚀 Comandos de Inicio Rápido

```bash
# Instalar y ejecutar
npm install && npm start

# Solo ejecutar (si ya está instalado)
npm start

# Bot con navegador visible
npm run start:alt
```

### 10. 📞 Soporte

Si tienes problemas:
1. Verifica que Node.js esté instalado correctamente
2. Asegúrate de tener conexión a internet
3. Revisa que WhatsApp esté actualizado
4. Prueba con el bot alternativo

¡Tu bot está listo para funcionar! 🎉
