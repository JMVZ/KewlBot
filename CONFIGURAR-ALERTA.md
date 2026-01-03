# 🚨 Guía para Configurar Alertas Automáticas

## 📋 Paso a Paso para Configurar la Alerta

### 1. 🔍 **Obtener el ID del Grupo**

**Opción A: Usar el bot actual**
1. Ejecuta el bot normal: `node bot.js`
2. Envía un mensaje al grupo desde WhatsApp
3. El bot mostrará el ID del grupo en la consola

**Opción B: Usar WhatsApp Web**
1. Abre WhatsApp Web en tu navegador
2. Ve al grupo donde quieres enviar la alerta
3. Mira la URL, el ID está después de `chat/`
4. Ejemplo: `web.whatsapp.com/send?phone=120363123456789012` → ID: `120363123456789012`

### 2. ⚙️ **Configurar la Alerta**

1. **Abrir el archivo `alerta-simple.js`**
2. **Buscar la línea:**
   ```javascript
   grupoId: 'CAMBIAR_POR_ID_DEL_GRUPO@g.us',
   ```
3. **Reemplazar por el ID real del grupo:**
   ```javascript
   grupoId: '120363123456789012@g.us', // Tu ID real aquí
   ```

### 3. 🚀 **Ejecutar la Alerta**

```bash
node alerta-simple.js
```

### 4. 📱 **Conectar con WhatsApp**

1. Escanea el código QR que aparece
2. El bot se conectará automáticamente
3. La alerta se programará para 4 minutos

## ⚠️ **IMPORTANTE: Configuración del Grupo**

### **Formato del ID del Grupo:**
- **Individual:** `120363123456789012@c.us`
- **Grupo:** `120363123456789012@g.us`

### **Ejemplo de Configuración:**
```javascript
const ALERTA_CONFIG = {
    grupoId: '120363123456789012@g.us', // ID real del grupo
    mensaje: '🚨 ALERTA: Juan no hizo sus actividades 🚨\n\n⏰ Hora: ' + new Date().toLocaleString('es-ES'),
    tiempoMinutos: 4 // 4 minutos
};
```

## 🎯 **Comandos Disponibles**

Una vez conectado, puedes usar:
- `hola` - Saludo del bot
- `alerta` - Ver estado de alertas
- `estado` - Información del sistema

## 🔧 **Personalizar la Alerta**

### **Cambiar el Mensaje:**
```javascript
mensaje: '🚨 ALERTA PERSONALIZADA: Juan no hizo sus actividades 🚨\n\n⏰ Hora: ' + new Date().toLocaleString('es-ES'),
```

### **Cambiar el Tiempo:**
```javascript
tiempoMinutos: 10 // 10 minutos en lugar de 4
```

### **Cambiar el Destinatario:**
```javascript
grupoId: 'NUEVO_ID_DEL_GRUPO@g.us',
```

## 🚨 **Ejemplo de Uso Completo**

1. **Configurar el grupo:**
   ```javascript
   grupoId: '120363123456789012@g.us',
   ```

2. **Ejecutar el bot:**
   ```bash
   node alerta-simple.js
   ```

3. **Escanear QR y esperar 4 minutos**

4. **La alerta se enviará automáticamente**

## 📞 **Solución de Problemas**

**Problema: No encuentra el grupo**
- Verifica que el ID del grupo sea correcto
- Asegúrate de que el bot esté en el grupo
- Usa el formato correcto: `@g.us` para grupos

**Problema: No se envía la alerta**
- Verifica la conexión a internet
- Asegúrate de que WhatsApp esté conectado
- Revisa que el bot tenga permisos en el grupo

**Problema: Error de autenticación**
- Elimina la carpeta `.wwebjs_auth` si existe
- Reinicia el bot
- Escanea el QR nuevamente

## 🎉 **¡Listo!**

Una vez configurado, el bot enviará automáticamente la alerta en 4 minutos. ¡Perfecto para monitorear actividades! 🚨
