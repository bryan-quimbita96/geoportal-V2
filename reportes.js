// ============================================
// SISTEMA DE REPORTES Y DENUNCIAS MEJORADO
// ============================================

const ReportesManager = {
    // Lista de reportes almacenados
    reportes: [],
    
    /**
     * Abrir formulario de reporte
     */
    openForm: function() {
        const modal = document.getElementById('reporte-modal');
        if (modal) {
            modal.classList.add('show');
            // Auto-llenar ubicación si es posible
            this.autoFillLocation();
        }
    },

    /**
     * Cerrar formulario de reporte
     */
    closeForm: function() {
        const modal = document.getElementById('reporte-modal');
        if (modal) {
            modal.classList.remove('show');
        }
    },

    /**
     * Obtener geolocalización automáticamente
     */
    autoFillLocation: function() {
        if ('geolocation' in navigator) {
            navigator.geolocation.getCurrentPosition(
                position => {
                    const lat = position.coords.latitude;
                    const lng = position.coords.longitude;
                    
                    const latInput = document.getElementById('lat');
                    const lngInput = document.getElementById('lng');
                    
                    if (latInput && lngInput) {
                        latInput.value = lat.toFixed(6);
                        lngInput.value = lng.toFixed(6);
                    }
                    
                    showToast('Ubicación obtenida correctamente', 'success');
                },
                error => {
                    console.log('No se pudo obtener ubicación:', error);
                    showToast('No se pudo obtener tu ubicación. Ingresa manualmente.', 'warning');
                }
            );
        }
    },

    /**
     * Obtener ubicación manualmente (por botón)
     */
    getGeolocalizacion: function() {
        if ('geolocation' in navigator) {
            showToast('📍 Obteniendo ubicación...', 'info');
            navigator.geolocation.getCurrentPosition(
                position => {
                    const lat = position.coords.latitude;
                    const lng = position.coords.longitude;
                    
                    document.getElementById('lat').value = lat.toFixed(6);
                    document.getElementById('lng').value = lng.toFixed(6);
                    
                    // Centrar mapa en ubicación (si map existe)
                    if (typeof map !== 'undefined' && map.setCenter) {
                        map.flyTo({
                            center: [lng, lat],
                            zoom: 14,
                            duration: 1000
                        });
                    }
                    
                    showToast('✓ Ubicación obtenida: ' + lat.toFixed(4) + ', ' + lng.toFixed(4), 'success');
                },
                error => {
                    console.error('Error de geolocalización:', error);
                    showToast('❌ No se pudo obtener la ubicación', 'error');
                }
            );
        } else {
            showToast('⚠️ Geolocalización no disponible', 'warning');
        }
    },

    /**
     * Validar formulario
     */
    validateForm: function() {
        const lat = document.getElementById('lat').value;
        const lng = document.getElementById('lng').value;
        const tipo = document.getElementById('tipo-denuncia').value;
        const titulo = document.getElementById('titulo').value;
        const descripcion = document.getElementById('descripcion').value;
        const severidad = document.querySelector('input[name="severidad"]:checked');
        const nombre = document.getElementById('nombre').value;
        const email = document.getElementById('email').value;

        if (!lat || !lng) {
            showToast('⚠️ Ingresa la ubicación', 'warning');
            return false;
        }

        if (!tipo) {
            showToast('⚠️ Selecciona un tipo de denuncia', 'warning');
            return false;
        }

        if (!titulo) {
            showToast('⚠️ Ingresa un título', 'warning');
            return false;
        }

        if (!descripcion) {
            showToast('⚠️ Describe el problema', 'warning');
            return false;
        }

        if (!severidad) {
            showToast('⚠️ Selecciona el nivel de severidad', 'warning');
            return false;
        }

        if (!nombre) {
            showToast('⚠️ Ingresa tu nombre', 'warning');
            return false;
        }

        if (!email) {
            showToast('⚠️ Ingresa tu email', 'warning');
            return false;
        }

        // Validar email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showToast('⚠️ Email inválido', 'warning');
            return false;
        }

        return true;
    },

    /**
     * Enviar formulario
     */
    submitForm: function(event) {
        event.preventDefault();

        if (!this.validateForm()) {
            return;
        }

        // Recopilar datos
        const formData = {
            id: 'REP-' + Date.now(),
            timestamp: new Date().toLocaleString(),
            latitud: parseFloat(document.getElementById('lat').value),
            longitud: parseFloat(document.getElementById('lng').value),
            tipo: document.getElementById('tipo-denuncia').value,
            titulo: document.getElementById('titulo').value,
            descripcion: document.getElementById('descripcion').value,
            severidad: document.querySelector('input[name="severidad"]:checked').value,
            nombre: document.getElementById('nombre').value,
            email: document.getElementById('email').value,
            telefono: document.getElementById('telefono').value || 'No proporcionado',
            anonimo: document.getElementById('anonimo').checked,
            estado: 'Pendiente'
        };

        // Guardar reporte localmente
        this.reportes.push(formData);
        localStorage.setItem('reportes', JSON.stringify(this.reportes));

        // Simular envío a base de datos
        this.sendToDatabase(formData);

        // Limpiar formulario
        document.getElementById('reporte-form').reset();

        // Cerrar modal
        this.closeForm();

        // Mostrar confirmación
        showToast('✓ Reporte enviado exitosamente! ID: ' + formData.id, 'success');

        // Actualizar lista de reportes
        this.updateReportesList();

        // Agregar marcador en el mapa (si existe)
        if (typeof map !== 'undefined' && map.setCenter) {
            this.addReporteMarker(formData);
        }
    },

    /**
     * Enviar a base de datos (Supabase)
     */
    sendToDatabase: async function(formData) {
        try {
            // Aquí iría la integración con Supabase
            // Ejemplo (comentado):
            /*
            const { data, error } = await supabase
                .from('reportes')
                .insert([formData]);
            
            if (error) throw error;
            console.log('Reporte guardado en BD:', data);
            */

            console.log('Reporte a guardar:', formData);
            showToast('📤 Sincronizando con servidor...', 'info');

            // Simular delay de envío
            setTimeout(() => {
                console.log('Reporte sincronizado con la BD');
            }, 1000);
        } catch (error) {
            console.error('Error al enviar reporte:', error);
            showToast('⚠️ Error al sincronizar con servidor', 'warning');
        }
    },

    /**
     * Actualizar lista de reportes en sidebar
     */
    updateReportesList: function() {
        const container = document.getElementById('reportes-list');
        if (!container) return;

        container.innerHTML = '';

        if (this.reportes.length === 0) {
            container.innerHTML = '<p style="text-align: center; color: #94a3b8; padding: 20px;">No hay reportes aún</p>';
            return;
        }

        // Mostrar reportes recientes (últimos 5)
        const recent = this.reportes.slice(-5).reverse();

        recent.forEach(reporte => {
            const item = document.createElement('div');
            item.className = `reporte-item ${reporte.estado.toLowerCase()}`;
            
            const statusEmoji = {
                'Pendiente': '🟡',
                'Revisado': '🔵',
                'Atendido': '🟢'
            };

            item.innerHTML = `
                <div class="reporte-item-title">
                    ${statusEmoji[reporte.estado] || '⚪'} ${reporte.titulo}
                </div>
                <small style="color: #64748b;">
                    ${reporte.timestamp}
                </small>
                <br>
                <span class="reporte-item-status">${reporte.severidad.toUpperCase()}</span>
            `;

            item.onclick = () => this.showReporteDetail(reporte);
            container.appendChild(item);
        });
    },

    /**
     * Mostrar detalles de un reporte
     */
    showReporteDetail: function(reporte) {
        // Mostrar detalles (podría ser un modal o panel)
        console.log('Detalles del reporte:', reporte);
        
        // Zoom al reporte en el mapa
        if (typeof map !== 'undefined' && map.setCenter) {
            map.flyTo({
                center: [reporte.longitud, reporte.latitud],
                zoom: 14,
                duration: 1000
            });
        }

        showToast(`📍 ${reporte.titulo} - ${reporte.estado}`, 'info');
    },

    /**
     * Agregar marcador del reporte en el mapa
     */
    addReporteMarker: function(formData) {
        try {
            // Aquí iría la lógica para agregar marcadores al mapa
            // usando MapLibre GL

            const severityColor = {
                'baja': '#10b981',
                'media': '#f59e0b',
                'alta': '#ef4444'
            };

            const color = severityColor[formData.severidad] || '#00a0e0';

            console.log('Agregar marcador:', {
                latlng: [formData.latitud, formData.longitud],
                titulo: formData.titulo,
                color: color
            });

            // Ejemplo con MapLibre (requiere implementación completa):
            // const popup = new maplibregl.Popup({offset: 25})
            //     .setText(formData.titulo);
            // 
            // new maplibregl.Marker({color: color})
            //     .setLngLat([formData.longitud, formData.latitud])
            //     .setPopup(popup)
            //     .addTo(map);
        } catch (error) {
            console.error('Error al agregar marcador:', error);
        }
    },

    /**
     * Cargar reportes del localStorage
     */
    loadReportes: function() {
        try {
            const stored = localStorage.getItem('reportes');
            if (stored) {
                this.reportes = JSON.parse(stored);
                this.updateReportesList();
            }
        } catch (error) {
            console.error('Error cargando reportes:', error);
        }
    }
};

/**
 * Funciones globales para acceso desde HTML
 */
window.openReporteForm = function() {
    ReportesManager.openForm();
};

window.closeReporteForm = function() {
    ReportesManager.closeForm();
};

window.getGeolocalizacion = function() {
    ReportesManager.getGeolocalizacion();
};

window.toggleAnonimo = function() {
    const anonimo = document.getElementById('anonimo').checked;
    const nombre = document.getElementById('nombre');
    const email = document.getElementById('email');
    
    if (anonimo) {
        nombre.disabled = true;
        email.disabled = true;
        nombre.value = 'Anónimo';
        email.value = 'anonimo@reportes.local';
        nombre.style.opacity = '0.6';
        email.style.opacity = '0.6';
    } else {
        nombre.disabled = false;
        email.disabled = false;
        nombre.value = '';
        email.value = '';
        nombre.style.opacity = '1';
        email.style.opacity = '1';
    }
};

/**
 * Inicializar cuando DOM esté listo
 */
document.addEventListener('DOMContentLoaded', function() {
    // Cargar reportes almacenados
    ReportesManager.loadReportes();

    // Vincular formulario al envío
    const form = document.getElementById('reporte-form');
    if (form) {
        form.addEventListener('submit', (e) => ReportesManager.submitForm(e));
    }

    // Cerrar modal al hacer clic fuera
    const modal = document.getElementById('reporte-modal');
    if (modal) {
        window.addEventListener('click', (e) => {
            if (e.target === modal) {
                ReportesManager.closeForm();
            }
        });
    }
});

console.log('✅ Sistema de reportes cargado exitosamente');
