class BotConfigurator {
    constructor() {
        this.estado = {
            botActivo: false,
            configurado: false
        };
        
        this.init();
    }

    init() {
        this.bindEvents();
        this.actualizarEstado();
        this.log('Sistema iniciado');
    }

    bindEvents() {
        // Botón iniciar bot
        document.getElementById('btn-iniciar').addEventListener('click', () => {
            this.iniciarBot();
        });

        // Formulario de configuración
        document.getElementById('config-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.guardarConfiguracion();
        });

        // Botón obtener chats
        document.getElementById('btn-obtener-chats').addEventListener('click', () => {
            this.obtenerChats();
        });

        // Botón detectar automáticamente
        document.getElementById('btn-detectar-auto').addEventListener('click', () => {
            this.detectarAutomaticamente();
        });

        // Botón programar alerta
        document.getElementById('btn-programar').addEventListener('click', () => {
            this.programarAlerta();
        });
    }

    async actualizarEstado() {
        try {
            const response = await fetch('/api/estado');
            const data = await response.json();
            
            this.estado = data;
            this.mostrarEstado();
            
            if (data.qrCode) {
                this.mostrarQR(data.qrCode);
            }
            
        } catch (error) {
            this.log('Error obteniendo estado: ' + error.message, 'error');
        }
    }

    mostrarEstado() {
        const statusIndicator = document.getElementById('status-indicator');
        const statusText = document.getElementById('status-text');
        const btnIniciar = document.getElementById('btn-iniciar');
        
        if (this.estado.botActivo) {
            statusIndicator.classList.add('connected');
            statusText.textContent = 'Conectado';
            btnIniciar.textContent = '✅ Bot Activo';
            btnIniciar.disabled = true;
        } else {
            statusIndicator.classList.remove('connected');
            statusText.textContent = 'Desconectado';
            btnIniciar.textContent = '🚀 Iniciar Bot';
            btnIniciar.disabled = false;
        }
    }

    mostrarQR(qrCode) {
        const qrCard = document.getElementById('qr-card');
        const qrImage = document.getElementById('qr-image');
        
        qrImage.src = qrCode;
        qrCard.style.display = 'block';
        qrCard.classList.add('fade-in');
        
        this.log('Código QR generado - Escanea con WhatsApp');
    }

    async iniciarBot() {
        try {
            this.log('Iniciando bot...', 'warning');
            
            const response = await fetch('/api/iniciar-bot', {
                method: 'POST'
            });
            
            const data = await response.json();
            
            if (data.success) {
                this.log('Bot iniciando...', 'success');
                this.actualizarEstado();
                
                // Verificar estado cada 2 segundos
                const interval = setInterval(() => {
                    this.actualizarEstado();
                    if (this.estado.botActivo) {
                        clearInterval(interval);
                    }
                }, 2000);
                
            } else {
                this.log('Error: ' + data.message, 'error');
            }
            
        } catch (error) {
            this.log('Error iniciando bot: ' + error.message, 'error');
        }
    }

    async guardarConfiguracion() {
        const grupoId = document.getElementById('grupo-id').value;
        const mensajeAlerta = document.getElementById('mensaje-alerta').value;
        const tiempoMinutos = document.getElementById('tiempo-minutos').value;
        
        if (!grupoId) {
            this.log('Por favor, ingresa el ID del grupo', 'error');
            return;
        }
        
        try {
            const response = await fetch('/api/config', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    grupoId,
                    mensajeAlerta,
                    tiempoMinutos: parseInt(tiempoMinutos)
                })
            });
            
            const data = await response.json();
            
            if (data.success) {
                this.log('Configuración guardada exitosamente', 'success');
                this.estado.configurado = true;
                this.actualizarBotonProgramar();
            } else {
                this.log('Error guardando configuración', 'error');
            }
            
        } catch (error) {
            this.log('Error: ' + error.message, 'error');
        }
    }

    async obtenerChats() {
        if (!this.estado.botActivo) {
            this.log('El bot debe estar conectado para obtener chats', 'error');
            return;
        }
        
        try {
            this.log('Obteniendo grupos disponibles...', 'warning');
            
            const response = await fetch('/api/chats');
            const data = await response.json();
            
            if (data.success) {
                this.mostrarGrupos(data.grupos);
                this.log(`Encontrados ${data.grupos.length} grupos`, 'success');
            } else {
                this.log('Error obteniendo chats: ' + data.message, 'error');
            }
            
        } catch (error) {
            this.log('Error: ' + error.message, 'error');
        }
    }

    async detectarAutomaticamente() {
        if (!this.estado.botActivo) {
            this.log('El bot debe estar conectado para detectar grupos', 'error');
            return;
        }
        
        try {
            this.log('🔍 Detectando grupos automáticamente...', 'warning');
            
            const response = await fetch('/api/chats');
            const data = await response.json();
            
            if (data.success && data.grupos.length > 0) {
                this.mostrarGrupos(data.grupos);
                this.log(`✅ Detección automática completada: ${data.grupos.length} grupos encontrados`, 'success');
                
                // Si solo hay un grupo, seleccionarlo automáticamente
                if (data.grupos.length === 1) {
                    const grupo = data.grupos[0];
                    document.getElementById('grupo-id').value = grupo.id;
                    this.log(`🎯 Grupo único detectado y seleccionado: ${grupo.name}`, 'success');
                }
            } else {
                this.log('❌ No se encontraron grupos donde esté el bot', 'error');
                this.log('💡 Asegúrate de que el bot esté agregado a algún grupo', 'warning');
            }
            
        } catch (error) {
            this.log('Error en detección automática: ' + error.message, 'error');
        }
    }

    mostrarGrupos(grupos) {
        const gruposCard = document.getElementById('grupos-card');
        const gruposList = document.getElementById('grupos-list');
        
        gruposList.innerHTML = '';
        
        if (grupos.length === 0) {
            gruposList.innerHTML = '<p>No se encontraron grupos donde esté el bot</p>';
            return;
        }
        
        grupos.forEach((grupo, index) => {
            const grupoItem = document.createElement('div');
            grupoItem.className = 'grupo-item';
            grupoItem.innerHTML = `
                <h4>${grupo.name}</h4>
                <p><strong>ID:</strong> ${grupo.id}</p>
                <p><strong>Participantes:</strong> ${grupo.participants}</p>
                <p><strong>Tipo:</strong> ${grupo.isGroup ? 'Grupo' : 'Individual'}</p>
            `;
            
            grupoItem.addEventListener('click', () => {
                document.getElementById('grupo-id').value = grupo.id;
                this.log(`✅ Grupo seleccionado: ${grupo.name}`, 'success');
                this.log(`📋 ID copiado: ${grupo.id}`, 'success');
                
                // Resaltar el grupo seleccionado
                document.querySelectorAll('.grupo-item').forEach(item => {
                    item.style.background = '#f7fafc';
                });
                grupoItem.style.background = '#e6fffa';
                grupoItem.style.borderColor = '#38a169';
            });
            
            gruposList.appendChild(grupoItem);
        });
        
        gruposCard.style.display = 'block';
        gruposCard.classList.add('fade-in');
        
        this.log(`📋 Encontrados ${grupos.length} grupos donde está el bot`, 'success');
    }

    async programarAlerta() {
        if (!this.estado.botActivo) {
            this.log('El bot debe estar conectado', 'error');
            return;
        }
        
        if (!this.estado.configurado) {
            this.log('Debes configurar el grupo primero', 'error');
            return;
        }
        
        try {
            this.log('Programando alerta...', 'warning');
            
            const response = await fetch('/api/programar-alerta', {
                method: 'POST'
            });
            
            const data = await response.json();
            
            if (data.success) {
                this.log(`Alerta programada: ${data.message}`, 'success');
                this.log(`Se enviará a las: ${data.tiempoEnvio}`, 'success');
                
                // Deshabilitar botón
                document.getElementById('btn-programar').disabled = true;
                document.getElementById('btn-programar').textContent = '✅ Alerta Programada';
                
            } else {
                this.log('Error: ' + data.message, 'error');
            }
            
        } catch (error) {
            this.log('Error: ' + error.message, 'error');
        }
    }

    actualizarBotonProgramar() {
        const btnProgramar = document.getElementById('btn-programar');
        const alertaInfo = document.getElementById('alerta-info');
        
        if (this.estado.botActivo && this.estado.configurado) {
            btnProgramar.disabled = false;
            alertaInfo.innerHTML = '<p>✅ Bot configurado y listo para programar alerta</p>';
            alertaInfo.className = 'success';
        } else {
            btnProgramar.disabled = true;
            alertaInfo.innerHTML = '<p>Configura el bot y el grupo antes de programar la alerta</p>';
            alertaInfo.className = '';
        }
    }

    log(mensaje, tipo = '') {
        const logContainer = document.getElementById('log-container');
        const logEntry = document.createElement('div');
        logEntry.className = `log-entry ${tipo}`;
        logEntry.textContent = `[${new Date().toLocaleTimeString()}] ${mensaje}`;
        
        logContainer.appendChild(logEntry);
        logContainer.scrollTop = logContainer.scrollHeight;
        
        // Mantener solo los últimos 50 logs
        while (logContainer.children.length > 50) {
            logContainer.removeChild(logContainer.firstChild);
        }
    }
}

// Inicializar cuando se carga la página
document.addEventListener('DOMContentLoaded', () => {
    new BotConfigurator();
    
    // Actualizar estado cada 5 segundos
    setInterval(() => {
        if (window.botConfigurator) {
            window.botConfigurator.actualizarEstado();
        }
    }, 5000);
});

// Hacer disponible globalmente
window.BotConfigurator = BotConfigurator;
