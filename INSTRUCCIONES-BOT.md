# 🤖 Bot Administrador de Grupos WhatsApp

## 📋 Descripción
Bot completo para administrar grupos de WhatsApp con funcionalidades avanzadas de moderación, detección de spam y gestión de miembros.

## 🚀 Instalación y Configuración

### 1. Instalar dependencias
```bash
npm install
```

### 2. Configurar administradores
Edita el archivo `config.js` y agrega tu número de teléfono:
```javascript
adminNumbers: [
    "521234567890", // Tu número con código de país
    // Agrega más números de administradores aquí
],
```

### 3. Ejecutar el bot
```bash
node bot.js
```

### 4. Conectar con WhatsApp
- Escanea el código QR que aparece en la consola
- El bot se conectará automáticamente

## 🔧 Comandos de Administración

### Comandos básicos (solo para administradores):
- `/help` - Mostrar todos los comandos disponibles
- `/members` - Listar todos los miembros del grupo
- `/rules` - Mostrar reglas del grupo
- `/stats` - Estadísticas del grupo

### Comandos de moderación:
- `/warn @usuario` - Advertir a un usuario
- `/mute @usuario` - Silenciar usuario (elimina sus mensajes)
- `/unmute @usuario` - Quitar silencio
- `/kick @usuario` - Expulsar usuario del grupo

### Comandos de configuración:
- `/welcome on/off` - Activar/desactivar bienvenida automática

## 🛡️ Funcionalidades Automáticas

### ✅ Bienvenida Automática
- Envía mensaje de bienvenida a nuevos miembros
- Incluye reglas del grupo
- Se puede activar/desactivar con `/welcome`

### 🚫 Detección de Spam
- Detecta usuarios que envían muchos mensajes
- Límite configurable (por defecto: 5 mensajes por minuto)
- Advertencia automática a usuarios que hacen spam

### ⚠️ Sistema de Advertencias
- Máximo 3 advertencias por usuario
- Seguimiento automático de advertencias
- Recomendación de expulsión al alcanzar el límite

### 🔇 Sistema de Silencio
- Silencia usuarios problemáticos
- Elimina automáticamente sus mensajes
- Se puede quitar el silencio cuando sea necesario

## 📊 Estadísticas del Grupo
- Total de miembros
- Usuarios silenciados
- Usuarios inactivos
- Advertencias activas

## ⚙️ Configuración Avanzada

### Archivo `config.js`
```javascript
module.exports = {
    // Números de administradores
    adminNumbers: ["521234567890"],
    
    // Configuración del bot
    botName: "🤖 Administrador de Grupo",
    version: "3.0.0",
    
    // Mensaje de bienvenida personalizable
    welcomeMessage: "Tu mensaje personalizado aquí...",
    
    // Configuración de moderación
    maxWarnings: 3,
    maxMessagesPerMinute: 5,
    autoWelcome: true,
    antiSpam: true,
    
    // Reglas del grupo
    groupRules: "Tus reglas personalizadas aquí..."
};
```

## 🔒 Seguridad
- Solo los números en `adminNumbers` pueden usar comandos
- Verificación automática de permisos
- Protección contra comandos no autorizados

## 📱 Uso en Grupos
1. Agrega el bot a tu grupo de WhatsApp
2. Asegúrate de que el bot tenga permisos de administrador
3. Usa `/help` para ver comandos disponibles
4. Configura las reglas del grupo con `/rules`

## 🆘 Solución de Problemas

### El bot no responde a comandos:
- Verifica que tu número esté en `adminNumbers`
- Asegúrate de que el bot tenga permisos de administrador en el grupo

### El bot no detecta nuevos miembros:
- Verifica que `autoWelcome` esté en `true`
- Asegúrate de que el bot tenga permisos para enviar mensajes

### Problemas de conexión:
- Reinicia el bot con `node bot.js`
- Escanea nuevamente el código QR
- Verifica tu conexión a internet

## 📞 Soporte
Si tienes problemas, verifica:
1. Que todas las dependencias estén instaladas
2. Que tu número esté correctamente configurado
3. Que el bot tenga permisos de administrador en el grupo
