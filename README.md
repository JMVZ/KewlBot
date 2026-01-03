#  Bot de WhatsApp Independiente

Un bot de WhatsApp completamente independiente que no depende de servicios externos.

##  Características

-  **Completamente independiente** - No depende de servicios externos
-  **Autenticación local** - Tus datos se quedan en tu servidor
-  **Fácil de usar** - Solo escanea el QR y listo
-  **Altamente personalizable** - Modifica el código como quieras
-  **Múltiples comandos** - Hora, fecha, info, ping, etc.

##  Requisitos

- Node.js (versión 14 o superior)
- WhatsApp instalado en tu teléfono
- Conexión a internet

##  Instalación

1. Clona o descarga este proyecto
2. Instala las dependencias:
   `ash
   npm install
   `

3. Ejecuta el bot:
   `ash
   npm start
   `

4. Escanea el código QR con WhatsApp
5. Listo! Tu bot está funcionando

##  Comandos Disponibles

- hola - Saludo del bot
- yuda - Ver todos los comandos
- hora - Hora actual
- echa - Fecha actual
- info - Información del bot
- ping - Prueba de conexión
- estado - Estado del bot
- echo [texto] - Repetir texto

##  Personalización

Puedes modificar el archivo ot.js para:
- Añadir nuevos comandos
- Cambiar las respuestas
- Integrar con APIs externas
- Añadir funcionalidades avanzadas

##  Estructura del Proyecto

`
whatsapp-bot-independiente/
 bot.js              # Archivo principal del bot
 package.json        # Dependencias del proyecto
 assets/             # Archivos multimedia (opcional)
 README.md          # Este archivo
`

##  Importante

- Este bot usa WhatsApp Web, por lo que tu teléfono debe estar conectado
- No compartas el código QR con otros
- El bot funciona solo en tu servidor/computadora

##  Soporte

Si tienes problemas:
1. Verifica que Node.js esté instalado
2. Asegúrate de tener conexión a internet
3. Revisa que WhatsApp esté actualizado

Disfruta tu bot independiente! 
