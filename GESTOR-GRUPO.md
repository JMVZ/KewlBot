# 🤖 Bot Gestor de Grupo WhatsApp

## Descripción
Bot inteligente para gestionar grupos de WhatsApp con funciones de moderación, bienvenida automática, detección de usuarios inactivos y más.

## 🚀 Funcionalidades Principales

### ✅ Bienvenida Automática
- Mensaje de bienvenida personalizado cuando alguien se une al grupo
- Incluye reglas del grupo automáticamente
- Registro automático de nuevos miembros

### 👻 Detección de Fantasmones
- Detecta usuarios inactivos (configurable, por defecto 7 días)
- Comando `!fantasmones` para ver usuarios inactivos
- Comando `!limpiar` para remover usuarios inactivos automáticamente
- Detección automática cada 24 horas

### 🛠️ Moderación
- **Expulsar usuarios**: `!expulsar @usuario` o `!kick @usuario`
- **Advertir usuarios**: `!advertir @usuario` o `!warn @usuario`
- **Sistema de advertencias**: Máximo 3 advertencias antes de expulsión automática
- **Resaltar mensajes**: `!resaltar` para destacar mensajes importantes

### 📊 Estadísticas y Gestión
- **Estadísticas del grupo**: `!estadisticas` o `!stats`
- **Reglas del grupo**: `!reglas` o `!rules`
- **Información del bot**: `!info`
- **Ayuda**: `!ayuda` o `!help`

## 🎯 Comandos Disponibles

### Para Todos los Usuarios
- `!hola` - Saludo del bot
- `!reglas` - Ver reglas del grupo
- `!info` - Información del bot
- `!ayuda` - Mostrar ayuda

### Para Administradores
- `!expulsar @usuario` - Expulsar usuario del grupo
- `!advertir @usuario` - Advertir a un usuario
- `!resaltar` - Resaltar el mensaje anterior
- `!fantasmones` - Ver usuarios inactivos
- `!limpiar` - Remover usuarios inactivos
- `!estadisticas` - Ver estadísticas del grupo
- `!reglas` - Mostrar reglas del grupo
- `!ayuda` - Mostrar comandos de administración

## ⚙️ Configuración

### Variables de Configuración
```javascript
const BOT_CONFIG = {
    name: "Gestor de Grupo",
    version: "2.0.0",
    adminNumbers: [], // Se configuran automáticamente
    welcomeMessage: "¡Bienvenido al grupo! 🎉\n\nPor favor lee las reglas y participa activamente.",
    inactiveDays: 7, // Días para considerar inactivo
    maxWarnings: 3, // Máximo de advertencias
    autoWelcome: true,
    autoDetectInactive: true
};
```

### Reglas del Grupo (Personalizables)
```javascript
groupData.groupRules = "1. Respetar a todos los miembros\n2. No spam\n3. Mantener el tema del grupo\n4. No contenido inapropiado";
```

## 🔧 Instalación y Uso

1. **Instalar dependencias**:
   ```bash
   npm install
   ```

2. **Ejecutar el bot**:
   ```bash
   npm start
   ```

3. **Escanear QR** con WhatsApp Web

4. **Agregar el bot al grupo** como administrador

5. **¡Listo!** El bot comenzará a funcionar automáticamente

## 🛡️ Características de Seguridad

- **Verificación de permisos**: Solo administradores pueden usar comandos de moderación
- **Protección de admins**: No se pueden expulsar otros administradores
- **Sistema de advertencias**: Progresivo antes de expulsión
- **Detección automática**: Identifica usuarios inactivos sin intervención manual

## 📈 Monitoreo y Estadísticas

El bot mantiene estadísticas detalladas:
- Número total de miembros
- Miembros activos vs inactivos
- Usuario más activo del grupo
- Número de advertencias activas
- Tiempo de inactividad por usuario

## 🔄 Funciones Automáticas

- **Bienvenida**: Automática cuando alguien se une
- **Detección de inactivos**: Cada 24 horas
- **Limpieza**: Manual con comando `!limpiar`
- **Moderación**: Sistema de advertencias progresivo

## 🎨 Personalización

### Cambiar Mensaje de Bienvenida
```javascript
welcomeMessage: "¡Tu mensaje personalizado aquí! 🎉"
```

### Ajustar Días de Inactividad
```javascript
inactiveDays: 14 // Cambiar a 14 días
```

### Modificar Reglas del Grupo
```javascript
groupRules: "Tus reglas personalizadas aquí"
```

## 🚨 Solución de Problemas

### El bot no responde
- Verificar que el bot esté agregado como administrador
- Comprobar que los comandos empiecen con `!`
- Revisar la consola para errores

### No detecta usuarios inactivos
- Verificar que `autoDetectInactive` esté en `true`
- Comprobar que `inactiveDays` esté configurado correctamente
- Usar `!fantasmones` para verificar manualmente

### Error de permisos
- Asegurar que el bot tenga permisos de administrador
- Verificar que el usuario que ejecuta comandos sea admin
- Comprobar que el grupo permita la moderación

## 📞 Soporte

Para problemas o dudas:
1. Revisar este archivo de documentación
2. Verificar la consola del bot para errores
3. Comprobar la configuración del grupo
4. Asegurar que todas las dependencias estén instaladas

---

**¡Disfruta gestionando tu grupo con el Bot Gestor! 🤖✨**
