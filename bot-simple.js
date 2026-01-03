const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const config = require('./config.js');

// Configuración del bot simple
const BOT_CONFIG = {
    name: "🤖 Bot Universal",
    version: "6.0.0",
    adminNumbers: config.adminNumbers,
    welcomeMessage: `🎉 ¡Bienvenido al mejor grupo!!`,
    
    groupRules: `📋 REGLAS DEL GRUPO:

1. 🤝 Respetar a todos los miembros
2. 🚫 No spam ni contenido inapropiado
3. 💬 Mantener el tema del grupo
4. ⚠️ Respetar las decisiones de los administradores

💡 Comandos: /help, /close, /open, /members, /noti, /kick`
};

// Almacenamiento de datos del grupo
const groupData = {
    members: new Map(),
    isGroupClosed: false
};

// Crear el cliente de WhatsApp
const client = new Client({
    authStrategy: new LocalAuth(),
    puppeteer: {
        headless: true,
        args: [
            '--no-sandbox',
            '--disable-setuid-sandbox',
            '--disable-dev-shm-usage',
            '--disable-accelerated-2d-canvas',
            '--no-first-run',
            '--no-zygote',
            '--single-process',
            '--disable-gpu'
        ]
    }
});

// Función para verificar si es administrador del grupo
async function isAdmin(contact, chat) {
    const contactNumber = contact.number;
    const contactId = contact.id._serialized;
    
    // Solo verificar si es administrador del grupo
    try {
        const participant = chat.participants.find(p => p.id._serialized === contactId);
        const isGroupAdmin = participant ? participant.isAdmin : false;
        
        if (isGroupAdmin) {
            console.log(`✅ ${contact.name || contactNumber} es admin del grupo`);
        } else {
            console.log(`❌ ${contact.name || contactNumber} NO es admin del grupo`);
        }
        
        return isGroupAdmin;
    } catch (error) {
        console.error('Error al verificar admin del grupo:', error);
        return false;
    }
}

// Función para obtener información del miembro
function getMemberInfo(contactNumber) {
    if (!groupData.members.has(contactNumber)) {
        groupData.members.set(contactNumber, {
            name: '',
            joinDate: new Date(),
            lastSeen: new Date()
        });
    }
    return groupData.members.get(contactNumber);
}


// Función para procesar comandos
async function processCommand(message, chat, contact) {
    const messageBody = message.body.toLowerCase().trim();
    const contactNumber = contact.number;
    
    if (messageBody.startsWith('/')) {
        const args = messageBody.split(' ');
        const command = args[0];
        
        
        // Para todos los demás comandos, verificar permisos de administrador
        if (!(await isAdmin(contact, chat))) {
            await message.reply('❌ No tienes permisos de administrador para usar comandos.');
            return;
        }
        
        switch (command) {
            case '/help':
                await message.reply(`🤖 *COMANDOS DISPONIBLES*\n\n` +
                    `👑 *SOLO ADMINISTRADORES:*\n` +
                    `📋 /help - Mostrar esta ayuda\n` +
                    `🔒 /close - Cerrar grupo (solo admins escriben)\n` +
                    `🔓 /open - Abrir grupo (todos escriben)\n` +
                    `👥 /members - Listar miembros del grupo\n` +
                    `📢 /noti - Copiar mensaje y notificar a todos (responde a un mensaje)\n` +
                    `👢 /kick @usuario - Expulsar usuario (usa @ para mencionar)\n` +
                    `📋 /rules - Mostrar reglas del grupo\n` +
                    `🔧 /check - Verificar permisos del bot`);
                break;
                
            case '/close':
                try {
                    // Verificar si el bot es admin del grupo
                    const me = await client.getContactById(client.info.wid._serialized);
                    const botIsAdmin = chat.participants.find(p => p.id._serialized === me.id._serialized)?.isAdmin;
                    
                    if (!botIsAdmin) {
                        await message.reply('❌ Necesito ser administrador del grupo para cerrarlo. Hazme admin e intenta de nuevo.');
                        return;
                    }
                    
                    // Cerrar el grupo usando la función nativa de WhatsApp
                    await chat.setMessagesAdminsOnly(true);
                    groupData.isGroupClosed = true;
                    await message.reply('🔒 *GRUPO CERRADO*\n\n❌ Solo los administradores pueden escribir mensajes.\n\n💡 Usa /open para abrir el grupo nuevamente.');
                    console.log('🔒 Grupo cerrado - Solo admins pueden escribir');
                } catch (error) {
                    await message.reply('❌ Error al cerrar el grupo. Asegúrate de que soy administrador.');
                    console.error('Error al cerrar grupo:', error);
                }
                break;
                
            case '/open':
                try {
                    // Verificar si el bot es admin del grupo
                    const me = await client.getContactById(client.info.wid._serialized);
                    const botIsAdmin = chat.participants.find(p => p.id._serialized === me.id._serialized)?.isAdmin;
                    
                    if (!botIsAdmin) {
                        await message.reply('❌ Necesito ser administrador del grupo para abrirlo. Hazme admin e intenta de nuevo.');
                        return;
                    }
                    
                    // Abrir el grupo usando la función nativa de WhatsApp
                    await chat.setMessagesAdminsOnly(false);
                    groupData.isGroupClosed = false;
                    await message.reply('🔓 *GRUPO ABIERTO*\n\n✅ Todos los miembros pueden escribir mensajes ahora.\n\n💡 Usa /close para cerrar el grupo nuevamente.');
                    console.log('🔓 Grupo abierto - Todos pueden escribir');
                } catch (error) {
                    await message.reply('❌ Error al abrir el grupo. Asegúrate de que soy administrador.');
                    console.error('Error al abrir grupo:', error);
                }
                break;
                
            case '/members':
                const members = await chat.participants;
                let memberList = '👥 *MIEMBROS DEL GRUPO*\n\n';
                
                for (let index = 0; index < members.length; index++) {
                    const member = members[index];
                    const memberInfo = getMemberInfo(member.id._serialized);
                    
                    // Crear un objeto contact temporal para la verificación
                    const tempContact = {
                        number: member.id.user || member.id._serialized.split('@')[0],
                        id: { _serialized: member.id._serialized },
                        name: member.name || 'Sin nombre'
                    };
                    
                    const isMemberAdmin = await isAdmin(tempContact, chat);
                    const role = isMemberAdmin ? '👑 Admin' : '👤 Miembro';
                    const number = member.id.user || member.id._serialized.split('@')[0];
                    memberList += `${index + 1}. ${role} ${member.name || 'Sin nombre'} (${number})\n`;
                }
                
                memberList += `\n💡 Para expulsar usa: /kick [número]`;
                await message.reply(memberList);
                break;
                
            case '/noti':
                try {
                    // Verificar si el mensaje es una respuesta a otro mensaje
                    if (!message.hasQuotedMsg) {
                        await message.reply('❌ Debes responder a un mensaje para usar /noti. Responde al mensaje que quieres notificar y escribe /noti');
                        return;
                    }
                    
                    // Obtener el mensaje al que se está respondiendo
                    const quotedMsg = await message.getQuotedMessage();
                    const quotedText = quotedMsg.body;
                    
                    // Obtener todos los participantes
                    let mentions = [];
                    let text = `📢 *Aviso general del grupo*\n\n`;
                    
                    for (let participant of chat.participants) {
                        mentions.push(participant.id._serialized);
                    }
                    
                    // Agregar el texto del mensaje citado
                    text += quotedText;
                    
                    // Enviar el mensaje con las menciones pero sin mostrar los @
                    await chat.sendMessage(text, { mentions });
                    console.log(`📢 Notificación enviada a ${mentions.length} miembros del grupo`);
                    console.log(`📝 Mensaje copiado: "${quotedText}"`);
                    
                } catch (error) {
                    await message.reply('❌ Error al enviar notificación. Asegúrate de que soy administrador.');
                    console.error('Error al enviar notificación:', error);
                }
                break;
                
            case '/kick':
                // Verificar si hay menciones en el mensaje
                if (message.mentionedIds && message.mentionedIds.length > 0) {
                    // Usar menciones de WhatsApp (método más confiable)
                    try {
                        // Verificar si el bot es admin del grupo
                        const me = await client.getContactById(client.info.wid._serialized);
                        const botIsAdmin = chat.participants.find(p => p.id._serialized === me.id._serialized)?.isAdmin;
                        
                        if (!botIsAdmin) {
                            await message.reply('❌ Necesito ser administrador del grupo para expulsar usuarios. Hazme admin e intenta de nuevo.');
                            return;
                        }
                        
                        // Expulsar a todos los usuarios mencionados
                        for (const mentionedId of message.mentionedIds) {
                            try {
                                await chat.removeParticipants([mentionedId]);
                                const contact = await client.getContactById(mentionedId);
                                await message.reply(`👢 Usuario expulsado: ${contact.name || mentionedId.split('@')[0]}`);
                                console.log(`👢 Usuario expulsado: ${contact.name || mentionedId.split('@')[0]}`);
                            } catch (kickError) {
                                const contact = await client.getContactById(mentionedId);
                                await message.reply(`❌ No se pudo expulsar a ${contact.name || mentionedId.split('@')[0]}`);
                                console.error('Error al expulsar usuario mencionado:', kickError);
                            }
                        }
                    } catch (error) {
                        await message.reply('❌ Error al procesar la expulsión. Asegúrate de que soy administrador.');
                        console.error('Error al expulsar:', error);
                    }
                } else {
                    // Método alternativo con número (para compatibilidad)
                    if (args.length < 2) {
                        await message.reply('❌ Debes mencionar a alguien. Ejemplo: /kick @usuario');
                        return;
                    }
                    
                    let kickTarget = args[1];
                    
                    // Si empieza con @, remover el @
                    if (kickTarget.startsWith('@')) {
                        kickTarget = kickTarget.substring(1);
                    }
                    
                    try {
                        // Verificar si el bot es admin del grupo
                        const me = await client.getContactById(client.info.wid._serialized);
                        const botIsAdmin = chat.participants.find(p => p.id._serialized === me.id._serialized)?.isAdmin;
                        
                        if (!botIsAdmin) {
                            await message.reply('❌ Necesito ser administrador del grupo para expulsar usuarios. Hazme admin e intenta de nuevo.');
                            return;
                        }
                        
                        // Limpiar el número de entrada
                        let cleanTarget = kickTarget.replace('@c.us', '').replace('c.us', '').replace(/[+\s-]/g, '');
                        
                        // Si empieza con 52, mantenerlo; si no, agregar 52
                        if (!cleanTarget.startsWith('52')) {
                            cleanTarget = '52' + cleanTarget;
                        }
                        
                        // Buscar el participante en el grupo
                        let participant = chat.participants.find(p => {
                            const participantNumber = p.id.user || p.id._serialized.split('@')[0];
                            return participantNumber === cleanTarget || 
                                   p.id._serialized === `${cleanTarget}@c.us` ||
                                   p.id._serialized.includes(cleanTarget);
                        });
                        
                        if (!participant) {
                            await message.reply(`❌ No se encontró al usuario ${kickTarget} en el grupo. Usa /members para ver la lista.`);
                            return;
                        }
                        
                        // Expulsar usando el ID serializado
                        await chat.removeParticipants([participant.id._serialized]);
                        await message.reply(`👢 ${participant.name || kickTarget} ha sido expulsado del grupo`);
                        console.log(`👢 Usuario expulsado: ${participant.name || kickTarget}`);
                        
                    } catch (error) {
                        await message.reply(`❌ No se pudo expulsar a ${kickTarget}. Asegúrate de que soy administrador y el usuario está en el grupo.`);
                        console.error('Error al expulsar:', error);
                    }
                }
                break;
                
            case '/rules':
                await message.reply(BOT_CONFIG.groupRules);
                break;
                
            case '/check':
                try {
                    const me = await client.getContactById(client.info.wid._serialized);
                    const botIsAdmin = chat.participants.find(p => p.id._serialized === me.id._serialized)?.isAdmin;
                    
                    if (botIsAdmin) {
                        await message.reply('✅ *ESTADO DEL BOT*\n\n🔧 Soy administrador del grupo\n✅ Puedo eliminar mensajes\n✅ Puedo expulsar usuarios\n✅ Puedo cerrar/abrir grupo\n\n🎉 ¡Todo funcionando correctamente!');
                    } else {
                        await message.reply('⚠️ *ESTADO DEL BOT*\n\n❌ NO soy administrador del grupo\n❌ No puedo eliminar mensajes\n❌ No puedo expulsar usuarios\n❌ No puedo cerrar/abrir grupo\n\n💡 Hazme administrador para que funcione correctamente');
                    }
                } catch (error) {
                    await message.reply('❌ Error al verificar permisos del bot');
                    console.error('Error al verificar permisos:', error);
                }
                break;
                
                
            default:
                await message.reply('❌ Comando no reconocido. Usa /help para ver comandos disponibles.');
        }
    }
}

// Evento cuando se genera el QR
client.on('qr', (qr) => {
    console.log('\n🔗 Escanea este código QR con WhatsApp:');
    console.log('═══════════════════════════════════════════════════════════════');
    qrcode.generate(qr, {small: false});
    console.log('═══════════════════════════════════════════════════════════════');
    console.log('\n📱 Instrucciones:');
    console.log('   1. Abre WhatsApp en tu teléfono');
    console.log('   2. Ve a Configuración > Dispositivos vinculados');
    console.log('   3. Toca "Vincular un dispositivo"');
    console.log('   4. Escanea el código QR de arriba');
    console.log('\n⏳ Esperando conexión...\n');
});

// Evento cuando el cliente está listo
client.on('ready', () => {
    console.log('\n✅ ¡Bot Universal conectado y listo!');
    console.log('🤖 Bot Universal v6.0.0');
    console.log('📋 Funcionalidades activas:');
    console.log('   🔒 Cerrar/abrir grupo');
    console.log('   👥 Listar miembros');
    console.log('   👢 Expulsar usuarios');
    console.log('\n💡 Usa /help en un grupo para ver comandos disponibles\n');
});

// Evento cuando llega un mensaje
client.on('message', async (message) => {
    try {
        const chat = await message.getChat();
        const contact = await message.getContact();
        const messageBody = message.body;
        const contactNumber = contact.number;

        console.log(`📨 Mensaje de: ${contact.name || contact.number}`);
        console.log(`💬 Contenido: "${messageBody}"`);
        console.log(`📍 Chat: ${chat.isGroup ? 'Grupo' : 'Privado'}`);
        
        // Solo procesar en grupos
        if (chat.isGroup) {
            // Actualizar información del miembro
            const memberInfo = getMemberInfo(contactNumber);
            memberInfo.name = contact.name || contactNumber;
            memberInfo.lastSeen = new Date();
            
            // Procesar comandos primero
            await processCommand(message, chat, contact);
            
        }
        
    } catch (error) {
        console.error('❌ Error al procesar mensaje:', error);
    }
});

// Evento cuando se agregan nuevos miembros al grupo
client.on('group_join', async (notification) => {
    try {
        console.log('👥 Nuevo miembro agregado al grupo');
        
        const chat = await notification.getChat();
        
        // Obtener los IDs de los nuevos miembros (quienes se unieron)
        const newMemberIds = notification.recipientIds;
        
        // Procesar cada nuevo miembro
        for (const memberId of newMemberIds) {
            try {
                // Obtener información del nuevo miembro
                const newMember = await client.getContactById(memberId);
                
                // Crear mensaje personalizado con el nombre del nuevo usuario
                const userName = newMember.name || newMember.number || 'Usuario';
                const welcomeText = `🎉 ¡Bienvenido al mejor grupo!! ${userName}`;
                
                // Enviar mensaje de bienvenida con mención
                await chat.sendMessage(welcomeText, { 
                    mentions: [memberId] 
                });
                
                console.log(`✅ Bienvenida enviada a: ${newMember.name || newMember.number}`);
                
                // Registrar el nuevo miembro
                const memberInfo = getMemberInfo(newMember.number);
                memberInfo.name = newMember.name || newMember.number;
                memberInfo.joinDate = new Date();
                memberInfo.lastSeen = new Date();
                
                console.log(`✅ Bienvenida enviada a: ${newMember.name || newMember.number}`);
                
            } catch (memberError) {
                console.error(`❌ Error procesando miembro ${memberId}:`, memberError);
            }
        }
        
    } catch (error) {
        console.error('❌ Error al procesar nuevo miembro:', error);
    }
});

// Evento cuando alguien sale del grupo
client.on('group_leave', async (notification) => {
    try {
        console.log('👋 Miembro salió del grupo');
        
        const contact = await notification.getContact();
        const contactNumber = contact.number;
        
        // Limpiar datos del miembro que salió
        groupData.members.delete(contactNumber);
        
        console.log(`🧹 Datos limpiados para: ${contact.name || contactNumber}`);
    } catch (error) {
        console.error('❌ Error al procesar salida del grupo:', error);
    }
});

// Evento cuando se desconecta
client.on('disconnected', (reason) => {
    console.log('❌ Bot desconectado:', reason);
});

// Evento de autenticación exitosa
client.on('authenticated', () => {
    console.log('✅ Autenticación exitosa');
});

// Manejo de errores
client.on('auth_failure', (msg) => {
    console.error('❌ Error de autenticación:', msg);
});

// Inicializar el cliente
console.log('🚀 Iniciando Bot Universal...');
console.log('⏳ Preparando conexión...');
console.log('📡 Iniciando WhatsApp Web...');
console.log('🤖 Modo bot universal activado\n');

// Forzar salida de información
setTimeout(() => {
    console.log('⏰ Esperando conexión a WhatsApp...');
}, 2000);

client.initialize();
