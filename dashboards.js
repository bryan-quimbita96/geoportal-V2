// ============================================
// DASHBOARDS Y ANÁLISIS TERRITORIAL
// ============================================

/**
 * Sistema de Dashboards para análisis y planificación territorial
 */

const DashboardManager = {
    currentDashboard: null,

    /**
     * Abrir un dashboard específico
     */
    open: function(dashboardId) {
        const modal = document.getElementById('dashboard-modal');
        const content = document.getElementById('dashboard-content');
        
        // Limpiar contenido anterior
        content.innerHTML = '';
        
        // Cargar dashboard según ID
        switch(dashboardId) {
            case 'analisis-uso-suelo':
                this.renderDashboardUsoSuelo(content);
                break;
            case 'estado-ambiental':
                this.renderDashboardEstadoAmbiental(content);
                break;
            case 'planificacion-territorial':
                this.renderDashboardPlanificacion(content);
                break;
            case 'riesgo-ambiental':
                this.renderDashboardRiesgo(content);
                break;
            default:
                content.innerHTML = '<p>Dashboard no encontrado</p>';
        }
        
        modal.classList.add('show');
        this.currentDashboard = dashboardId;
    },

    /**
     * Dashboard: Análisis de Uso de Suelo
     */
    renderDashboardUsoSuelo: function(container) {
        container.innerHTML = `
            <div class="dashboard-header">
                <h2>🌱 Análisis de Uso de Suelo</h2>
            </div>
            <div class="dashboard-body">
                <!-- INDICADORES PRINCIPALES -->
                <div class="dashboard-grid">
                    <div class="dashboard-card">
                        <div class="card-icon">🌾</div>
                        <h3 class="card-title">Tierra Agropecuaria</h3>
                        <p class="card-value">32.5%</p>
                        <p class="card-subtitle">1,450 hectáreas</p>
                        <p class="card-change positive">↑ 2.3% vs año anterior</p>
                    </div>
                    <div class="dashboard-card">
                        <div class="card-icon">🌳</div>
                        <h3 class="card-title">Cobertura Forestal</h3>
                        <p class="card-value">45.8%</p>
                        <p class="card-subtitle">2,040 hectáreas</p>
                        <p class="card-change negative">↓ 1.8% vs año anterior</p>
                    </div>
                    <div class="dashboard-card">
                        <div class="card-icon">🏗️</div>
                        <h3 class="card-title">Área Urbana</h3>
                        <p class="card-value">12.2%</p>
                        <p class="card-subtitle">544 hectáreas</p>
                        <p class="card-change positive">↑ 0.9% vs año anterior</p>
                    </div>
                    <div class="dashboard-card">
                        <div class="card-icon">🏜️</div>
                        <h3 class="card-title">Otras Tierras</h3>
                        <p class="card-value">9.5%</p>
                        <p class="card-subtitle">423 hectáreas</p>
                        <p class="card-change positive">→ Sin cambios</p>
                    </div>
                </div>

                <!-- TABLA DETALLADA -->
                <div class="form-section">
                    <h3>Desglose Detallado por Categoría</h3>
                    <table class="dashboard-table">
                        <thead>
                            <tr>
                                <th>Categoría</th>
                                <th>Área (ha)</th>
                                <th>Porcentaje</th>
                                <th>Tendencia</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>🌾 Tierra Agropecuaria</td>
                                <td>1,450</td>
                                <td>32.5%</td>
                                <td style="color: #10b981;">↑ Creciendo</td>
                            </tr>
                            <tr>
                                <td>🌳 Bosque Nativo</td>
                                <td>1,520</td>
                                <td>34.1%</td>
                                <td style="color: #ef4444;">↓ Decreciendo</td>
                            </tr>
                            <tr>
                                <td>🌿 Vegetación Arbustiva</td>
                                <td>520</td>
                                <td>11.7%</td>
                                <td style="color: #f59e0b;">→ Estable</td>
                            </tr>
                            <tr>
                                <td>🏗️ Área Urbana</td>
                                <td>544</td>
                                <td>12.2%</td>
                                <td style="color: #10b981;">↑ Creciendo</td>
                            </tr>
                            <tr>
                                <td>🏜️ Otras Tierras</td>
                                <td>423</td>
                                <td>9.5%</td>
                                <td style="color: #f59e0b;">→ Estable</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <!-- GRÁFICO SIMPLE -->
                <div class="form-section">
                    <h3>Distribución Visual</h3>
                    <div class="simple-chart">
                        <div class="chart-bar" style="height: 75%; background: linear-gradient(180deg, #f39c12, #e67e22);">
                            <div class="chart-bar-value">32.5%</div>
                            <div class="chart-bar-label">Agropecuaria</div>
                        </div>
                        <div class="chart-bar" style="height: 85%; background: linear-gradient(180deg, #27ae60, #229954);">
                            <div class="chart-bar-value">34.1%</div>
                            <div class="chart-bar-label">Bosque</div>
                        </div>
                        <div class="chart-bar" style="height: 29%; background: linear-gradient(180deg, #52be80, #45b26b);">
                            <div class="chart-bar-value">11.7%</div>
                            <div class="chart-bar-label">Arbustiva</div>
                        </div>
                        <div class="chart-bar" style="height: 30%; background: linear-gradient(180deg, #3498db, #2980b9);">
                            <div class="chart-bar-value">12.2%</div>
                            <div class="chart-bar-label">Urbana</div>
                        </div>
                        <div class="chart-bar" style="height: 24%; background: linear-gradient(180deg, #95a5a6, #7f8c8d);">
                            <div class="chart-bar-value">9.5%</div>
                            <div class="chart-bar-label">Otras</div>
                        </div>
                    </div>
                </div>

                <!-- RECOMENDACIONES -->
                <div class="form-section" style="background: #fffaeb; border: 1px solid #fcd34d;">
                    <h3>💡 Recomendaciones</h3>
                    <ul style="margin: 0; padding-left: 20px;">
                        <li>Monitorear la deforestación en áreas críticas</li>
                        <li>Impulsar proyectos de reforestación sostenible</li>
                        <li>Regular el crecimiento urbano descontrolado</li>
                        <li>Proteger zonas de bosque intacto</li>
                    </ul>
                </div>
            </div>
        `;
    },

    /**
     * Dashboard: Estado Ambiental
     */
    renderDashboardEstadoAmbiental: function(container) {
        container.innerHTML = `
            <div class="dashboard-header">
                <h2>🌿 Estado Ambiental General</h2>
            </div>
            <div class="dashboard-body">
                <!-- INDICADORES DE SALUD -->
                <div class="dashboard-grid">
                    <div class="dashboard-card">
                        <div class="card-icon">🌱</div>
                        <h3 class="card-title">Índice de Vegetación</h3>
                        <p class="card-value" style="color: #10b981;">7.8/10</p>
                        <p class="card-subtitle">NDVI saludable</p>
                    </div>
                    <div class="dashboard-card">
                        <div class="card-icon">💧</div>
                        <h3 class="card-title">Disponibilidad Hídrica</h3>
                        <p class="card-value" style="color: #3b82f6;">8.2/10</p>
                        <p class="card-subtitle">Recursos adecuados</p>
                    </div>
                    <div class="dashboard-card">
                        <div class="card-icon">🏔️</div>
                        <h3 class="card-title">Estabilidad del Suelo</h3>
                        <p class="card-value" style="color: #f59e0b;">6.5/10</p>
                        <p class="card-subtitle">Erosión moderada</p>
                    </div>
                    <div class="dashboard-card">
                        <div class="card-icon">🌍</div>
                        <h3 class="card-title">Salud Ecosistémica</h3>
                        <p class="card-value" style="color: #10b981;">7.5/10</p>
                        <p class="card-subtitle">Buena condición</p>
                    </div>
                </div>

                <!-- ESTADO POR PARROQUIA -->
                <div class="form-section">
                    <h3>Estado Ambiental por Zona</h3>
                    <table class="dashboard-table">
                        <thead>
                            <tr>
                                <th>Parroquia</th>
                                <th>Salud</th>
                                <th>Riesgo</th>
                                <th>Acción Recomendada</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>Mejía Cabecera</td>
                                <td style="color: #10b981;">✓ Bueno</td>
                                <td style="color: #f59e0b;">Bajo</td>
                                <td>Mantenimiento</td>
                            </tr>
                            <tr>
                                <td>Aloagz</td>
                                <td style="color: #10b981;">✓ Bueno</td>
                                <td style="color: #f59e0b;">Bajo</td>
                                <td>Monitoreo</td>
                            </tr>
                            <tr>
                                <td>Cutuglahua</td>
                                <td style="color: #f59e0b;">⚠ Regular</td>
                                <td style="color: #ef4444;">Medio</td>
                                <td>Intervención</td>
                            </tr>
                            <tr>
                                <td>Latacunga</td>
                                <td style="color: #f59e0b;">⚠ Regular</td>
                                <td style="color: #ef4444;">Medio</td>
                                <td>Plan de Acción</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <!-- INDICADORES DE PRESIÓN -->
                <div class="form-section">
                    <h3>Presiones Ambientales Identificadas</h3>
                    <div class="color-legend">
                        <div class="legend-item">
                            <div class="legend-color" style="background: #ef4444;"></div>
                            <span>Contaminación hídrica detectada</span>
                        </div>
                        <div class="legend-item">
                            <div class="legend-color" style="background: #f59e0b;"></div>
                            <span>Erosión del suelo activa</span>
                        </div>
                        <div class="legend-item">
                            <div class="legend-color" style="background: #fbbf24;"></div>
                            <span>Deforestación en progreso</span>
                        </div>
                        <div class="legend-item">
                            <div class="legend-color" style="background: #10b981;"></div>
                            <span>Áreas protegidas estables</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    /**
     * Dashboard: Planificación Territorial
     */
    renderDashboardPlanificacion: function(container) {
        container.innerHTML = `
            <div class="dashboard-header">
                <h2>🗺️ Planificación Territorial y Ordenamiento</h2>
            </div>
            <div class="dashboard-body">
                <!-- ZONAS DE PLANIFICACIÓN -->
                <div class="dashboard-grid">
                    <div class="dashboard-card">
                        <div class="card-icon">🛡️</div>
                        <h3 class="card-title">Zonas Protegidas</h3>
                        <p class="card-value">8</p>
                        <p class="card-subtitle">1,245 hectáreas</p>
                    </div>
                    <div class="dashboard-card">
                        <div class="card-icon">🏘️</div>
                        <h3 class="card-title">Zonas Urbanas</h3>
                        <p class="card-value">12</p>
                        <p class="card-subtitle">544 hectáreas</p>
                    </div>
                    <div class="dashboard-card">
                        <div class="card-icon">🌾</div>
                        <h3 class="card-title">Zonas Agrícolas</h3>
                        <p class="card-value">5</p>
                        <p class="card-subtitle">1,450 hectáreas</p>
                    </div>
                    <div class="dashboard-card">
                        <div class="card-icon">📋</div>
                        <h3 class="card-title">Proyectos Activos</h3>
                        <p class="card-value">14</p>
                        <p class="card-subtitle">En ejecución</p>
                    </div>
                </div>

                <!-- ZONIFICACIÓN -->
                <div class="form-section">
                    <h3>Matriz de Zonificación</h3>
                    <table class="dashboard-table">
                        <thead>
                            <tr>
                                <th>Zona</th>
                                <th>Tipo</th>
                                <th>Área (ha)</th>
                                <th>Estado de Uso</th>
                                <th>Capacidad de Uso</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>Z-001</td>
                                <td>Protección Estricta</td>
                                <td>450</td>
                                <td style="color: #10b981;">Óptimo</td>
                                <td>Limitado</td>
                            </tr>
                            <tr>
                                <td>Z-002</td>
                                <td>Uso Sostenible</td>
                                <td>795</td>
                                <td style="color: #10b981;">Bueno</td>
                                <td>Moderado</td>
                            </tr>
                            <tr>
                                <td>Z-003</td>
                                <td>Producción</td>
                                <td>1,450</td>
                                <td style="color: #f59e0b;">Aceptable</td>
                                <td>Alto</td>
                            </tr>
                            <tr>
                                <td>Z-004</td>
                                <td>Expansión Urbana</td>
                                <td>544</td>
                                <td style="color: #f59e0b;">Moderado</td>
                                <td>Regulado</td>
                            </tr>
                            <tr>
                                <td>Z-005</td>
                                <td>Restauración</td>
                                <td>320</td>
                                <td style="color: #ef4444;">Crítico</td>
                                <td>Intervención</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <!-- PROGRAMAS DE ORDENAMIENTO -->
                <div class="form-section">
                    <h3>Programas de Ordenamiento Territorial</h3>
                    <div class="color-legend">
                        <div class="legend-item">
                            <div class="legend-color" style="background: #10b981;"></div>
                            <span>Reforestación - 250 ha planificadas</span>
                        </div>
                        <div class="legend-item">
                            <div class="legend-color" style="background: #3b82f6;"></div>
                            <span>Restauración hídrica - 180 ha</span>
                        </div>
                        <div class="legend-item">
                            <div class="legend-color" style="background: #f59e0b;"></div>
                            <span>Manejo sostenible - 420 ha</span>
                        </div>
                        <div class="legend-item">
                            <div class="legend-color" style="background: #8b5cf6;"></div>
                            <span>Protección intangible - 245 ha</span>
                        </div>
                    </div>
                </div>

                <!-- OBJETIVOS ESTRATÉGICOS -->
                <div class="form-section" style="background: #ecfdf5; border: 1px solid #86efac;">
                    <h3>Objetivos Estratégicos 2024-2030</h3>
                    <ul style="margin: 0; padding-left: 20px;">
                        <li>Aumentar cobertura forestal a 50%</li>
                        <li>Consolidar sistema de áreas protegidas</li>
                        <li>Mejorar calidad de agua en cuencas críticas</li>
                        <li>Equilibrar desarrollo urbano con conservación</li>
                        <li>Implementar agricultura sostenible</li>
                    </ul>
                </div>
            </div>
        `;
    },

    /**
     * Dashboard: Análisis de Riesgo Ambiental
     */
    renderDashboardRiesgo: function(container) {
        container.innerHTML = `
            <div class="dashboard-header">
                <h2>⚠️ Análisis de Riesgo Ambiental</h2>
            </div>
            <div class="dashboard-body">
                <!-- INDICADORES DE RIESGO -->
                <div class="dashboard-grid">
                    <div class="dashboard-card">
                        <div class="card-icon">🌊</div>
                        <h3 class="card-title">Riesgo de Inundación</h3>
                        <p class="card-value" style="color: #f59e0b;">6/10</p>
                        <p class="card-subtitle">Zonas críticas: 3</p>
                    </div>
                    <div class="dashboard-card">
                        <div class="card-icon">🏔️</div>
                        <h3 class="card-title">Riesgo de Deslizamiento</h3>
                        <p class="card-value" style="color: #ef4444;">7/10</p>
                        <p class="card-subtitle">Zonas críticas: 5</p>
                    </div>
                    <div class="dashboard-card">
                        <div class="card-icon">🔥</div>
                        <h3 class="card-title">Riesgo de Incendio</h3>
                        <p class="card-value" style="color: #f59e0b;">5/10</p>
                        <p class="card-subtitle">Temporada alta</p>
                    </div>
                    <div class="dashboard-card">
                        <div class="card-icon">☠️</div>
                        <h3 class="card-title">Riesgo Químico</h3>
                        <p class="card-value" style="color: #ef4444;">6/10</p>
                        <p class="card-subtitle">Pasivos ambientales: 2</p>
                    </div>
                </div>

                <!-- MATRIZ DE RIESGOS -->
                <div class="form-section">
                    <h3>Matriz de Riesgo por Zona</h3>
                    <table class="dashboard-table">
                        <thead>
                            <tr>
                                <th>Zona</th>
                                <th>Riesgo Principal</th>
                                <th>Nivel</th>
                                <th>Población Expuesta</th>
                                <th>Acción Requerida</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>Cuenca Baja</td>
                                <td>Inundación</td>
                                <td style="color: #ef4444;">Alto</td>
                                <td>2,450</td>
                                <td>Plan de contención urgente</td>
                            </tr>
                            <tr>
                                <td>Laderas Norte</td>
                                <td>Deslizamiento</td>
                                <td style="color: #ef4444;">Alto</td>
                                <td>1,200</td>
                                <td>Estabilización de taludes</td>
                            </tr>
                            <tr>
                                <td>Zona Forestal</td>
                                <td>Incendio</td>
                                <td style="color: #f59e0b;">Medio</td>
                                <td>800</td>
                                <td>Sistema de vigilancia</td>
                            </tr>
                            <tr>
                                <td>Área Industrial</td>
                                <td>Contaminación</td>
                                <td style="color: #ef4444;">Alto</td>
                                <td>1,500</td>
                                <td>Monitoreo permanente</td>
                            </tr>
                            <tr>
                                <td>Centro Urbano</td>
                                <td>Sísmico</td>
                                <td style="color: #f59e0b;">Medio</td>
                                <td>5,200</td>
                                <td>Reforzamiento estructural</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <!-- ESCALA DE RIESGO -->
                <div class="form-section">
                    <h3>Escala de Riesgo</h3>
                    <div class="color-legend">
                        <div class="legend-item">
                            <div class="legend-color" style="background: #10b981;"></div>
                            <span>Bajo (0-3) - Monitoreo</span>
                        </div>
                        <div class="legend-item">
                            <div class="legend-color" style="background: #f59e0b;"></div>
                            <span>Medio (4-6) - Intervención Preventiva</span>
                        </div>
                        <div class="legend-item">
                            <div class="legend-color" style="background: #ef4444;"></div>
                            <span>Alto (7-10) - Acción Urgente</span>
                        </div>
                    </div>
                </div>

                <!-- MEDIDAS DE MITIGACIÓN -->
                <div class="form-section" style="background: #fef3c7; border: 1px solid #fcd34d;">
                    <h3>Medidas de Mitigación Recomendadas</h3>
                    <ul style="margin: 0; padding-left: 20px;">
                        <li>Implementar sistemas de drenaje en zonas inundables</li>
                        <li>Realizar reforestación en laderas críticas</li>
                        <li>Establecer monitoreo sísmica continuo</li>
                        <li>Crear planes de evacuación actualizados</li>
                        <li>Fortalecer protección con sistemas de alerta temprana</li>
                    </ul>
                </div>
            </div>
        `;
    }
};

/**
 * Funciones globales para abrir/cerrar dashboards
 */
window.openDashboard = function(dashboardId) {
    DashboardManager.open(dashboardId);
};

window.closeDashboard = function() {
    const modal = document.getElementById('dashboard-modal');
    modal.classList.remove('show');
};

/**
 * Sistema de Tabs para el Sidebar
 */
document.addEventListener('DOMContentLoaded', function() {
    const tabs = document.querySelectorAll('.sidebar-tab');
    const contents = document.querySelectorAll('.sidebar-content');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const tabName = tab.getAttribute('data-tab');
            
            // Remover clase active de todos
            tabs.forEach(t => t.classList.remove('active'));
            contents.forEach(c => c.classList.remove('active'));
            
            // Agregar clase active al tab clickeado
            tab.classList.add('active');
            document.getElementById(`${tabName}-tab`).classList.add('active');
        });
    });
});

console.log('✅ Dashboards system loaded successfully');
