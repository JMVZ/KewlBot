// Configuración del Bot Administrador de Grupos
module.exports = {
    // Números de administradores (agrega tu número aquí)
    // Formato: "521234567890" (con código de país, sin + ni @)
    adminNumbers: [
        "5216673758356", // Tu número de administrador (formato correcto)
        "526673758356", // Tu número alternativo
        // "521234567890", // Ejemplo: México
        // "5491123456789", // Ejemplo: Argentina
        // "5511999999999"  // Ejemplo: Brasil
    ],
    
    // Configuración del bot
    botName: "🤖 Administrador de Grupo",
    version: "3.0.0",
    
    // Mensaje de bienvenida personalizable
    welcomeMessage: `🎉 ¡Bienvenido al grupo!

📋 Por favor lee las reglas:
1. 🤝 Respetar a todos los miembros
2. 🚫 No spam ni mensajes repetitivos  
3. 💬 Mantener el tema del grupo
4. 🚫 No contenido inapropiado
5. 📱 No enviar mensajes excesivos
6. ⚠️ Máximo 3 advertencias antes de expulsión

¡Disfruta tu estadía! 😊`,
    
    // Configuración de moderación
    maxWarnings: 3, // Máximo de advertencias antes de expulsar
    maxMessagesPerMinute: 5, // Máximo mensajes por minuto (anti-spam)
    autoWelcome: true, // Bienvenida automática
    antiSpam: true, // Detección de spam
    
    // Reglas del grupo
    groupRules: `📋 REGLAS DEL GRUPO:

1. 🤝 Respetar a todos los miembros
2. 🚫 No spam ni mensajes repetitivos
3. 💬 Mantener el tema del grupo
4. 🚫 No contenido inapropiado
5. 📱 No enviar mensajes excesivos
6. ⚠️ Máximo 3 advertencias antes de expulsión

💡 Usa /help para ver comandos de administración`
};
