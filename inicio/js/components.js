class LiceoNavbar extends HTMLElement {
    connectedCallback() {
        const componentScript = Array.from(document.scripts).find(script => script.src.includes('/components.js'));
        const siteRoot = componentScript
            ? new URL('../', componentScript.src).href
            : new URL('./', document.baseURI).href;

        this.innerHTML = `
        <style>
            liceo-navbar {
                display: block;
            }
            .liceo-navbar .container {
                max-width: none;
                padding-left: 1rem;
                padding-right: 1rem;
            }
            .liceo-logo {
                width: 70px;
                height: 70px;
                object-fit: contain;
                object-position: center;
                border-radius: 0.5rem;
                flex-shrink: 0;
            }
            .liceo-navbar .navbar-brand {
                margin-right: 1.5rem;
            }
            /* Estilos para submenús desplegables */
            .dropdown-submenu {
                position: relative;
            }
            .dropdown-submenu .dropdown-menu {
                top: 0;
                left: 100%;
                margin-top: -6px;
                display: none;
            }
            .dropdown-submenu:hover .dropdown-menu {
                display: block;
            }
            @media (max-width: 991px) {
                .dropdown-submenu .dropdown-menu {
                    position: static;
                    left: auto;
                    margin-left: 1rem;
                    display: none;
                }
                .dropdown-submenu.active .dropdown-menu,
                .dropdown-submenu:hover .dropdown-menu {
                    display: block;
                }
            }
            /* Estilos personalizados para el menú de Departamentos */
            .dropdown-menu-departamentos {
                min-width: 220px;
            }
            .dropdown-menu-departamentos .dropdown-item {
                font-weight: 700;
                text-align: center;
                padding: 0.55rem 1rem;
                color: #ffffff;
            }
            .dropdown-menu-departamentos .dropdown-item:hover {
                background-color: rgba(255, 255, 255, 0.12);
                color: #ffc107 !important;
            }
            .liceo-intranet-nota {
                display: block;
                margin-top: 0.15rem;
                font-size: 0.72rem;
                font-weight: 500;
                color: rgba(255, 255, 255, 0.55);
            }
        </style>
        <nav class="liceo-navbar navbar navbar-expand-lg navbar-dark sticky-top shadow-sm py-1" style="background-color: #0b192c;">
            <div class="container">
                <a class="navbar-brand d-flex align-items-center gap-2" href="${siteRoot}index.html">
                    <img src="${siteRoot}img/logo.png" class="liceo-logo shadow-sm" alt="Logo del Liceo Comercial de Talcahuano">
                    <div>
                        <span class="fw-bold text-white d-block lh-1">Liceo Comercial de Talcahuano</span>
                        <small class="liceo-subtitle text-white-50 d-block mt-1">Profesor Sergio Moraga Arcil</small>
                    </div>
                </a>
                <button class="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navMenu">
                    <span class="navbar-toggler-icon"></span>
                </button>
                <div class="collapse navbar-collapse" id="navMenu">
                    <ul class="navbar-nav mb-2 mb-lg-0 fw-semibold align-items-lg-center gap-lg-2">
                        <li class="nav-item"><a class="nav-link" href="${siteRoot}index.html">Inicio</a></li>
                         
                        <!-- Dropdown de Especialidades -->
                        <li class="nav-item dropdown">
                            <a class="nav-link dropdown-toggle" href="#" id="especialidadesDrop" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                Especialidades
                            </a>
                            <ul class="dropdown-menu dropdown-menu-dark border-0 shadow-lg rounded-3" aria-labelledby="especialidadesDrop">
                                <li><a class="dropdown-item py-2" href="${siteRoot}especialidades/esp_contabilidad.html"><i class="bi bi-calculator me-2 text-warning"></i>Contabilidad</a></li>
                                <li><a class="dropdown-item py-2" href="${siteRoot}especialidades/esp_adrrhh.html"><i class="bi bi-people me-2 text-warning"></i>Administración RR.HH.</a></li>
                                <li><a class="dropdown-item py-2" href="${siteRoot}especialidades/esp_adlogistica.html"><i class="bi bi-box-seam me-2 text-warning"></i>Administración Logística</a></li>
                                <li><a class="dropdown-item py-2" href="${siteRoot}especialidades/esp_programacion.html"><i class="bi bi-code-slash me-2 text-warning"></i>Programación</a></li>
                            </ul>
                        </li>

                        <!-- Dropdown de Departamentos -->
                        <li class="nav-item dropdown">
                            <a class="nav-link dropdown-toggle" href="#" id="departamentosDrop" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                Departamentos
                            </a>
                            <ul class="dropdown-menu dropdown-menu-dark dropdown-menu-departamentos border-0 shadow-lg rounded-3" aria-labelledby="departamentosDrop">
                                <li><a class="dropdown-item" href="${siteRoot}departamentos/Lenguaje.html">Lenguaje</a></li>
                                <li><a class="dropdown-item" href="${siteRoot}departamentos/Matematicas.html">Matemáticas</a></li>
                                <li><a class="dropdown-item" href="${siteRoot}departamentos/Historia.html">Historia y Geografía</a></li>
                                <li><a class="dropdown-item" href="${siteRoot}departamentos/Ciencias.html">Ciencias</a></li>
                                <li><a class="dropdown-item" href="${siteRoot}departamentos/TP.html">Área TP</a></li>
                                <li><a class="dropdown-item" href="${siteRoot}departamentos/Artes.html">Artes</a></li>
                                <li><a class="dropdown-item" href="${siteRoot}departamentos/Religio.html">Religión</a></li>
                                <li><a class="dropdown-item" href="${siteRoot}departamentos/Ed_fisica.html">Educación Física</a></li>
                                <li><a class="dropdown-item" href="${siteRoot}departamentos/PIE.html">P.I.E</a></li>
                            </ul>
                        </li>

                        <li class="nav-item"><a class="nav-link" href="${siteRoot}talleres_acle.html">Talleres ACLE</a></li>


                        <li class="nav-item"><a class="nav-link" href="${siteRoot}documentos.html">Documentos</a></li>

                        <li class="nav-item dropdown">
                            <a class="nav-link dropdown-toggle" href="#" id="intranetDrop" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                Intranet
                            </a>
                            <ul class="dropdown-menu dropdown-menu-dark border-0 shadow-lg rounded-3" aria-labelledby="intranetDrop">
                                <li><a class="dropdown-item py-2" href="/SIAFINAL5.0/index_sesion.php"><i class="bi bi-person-badge me-2 text-warning"></i>Gestión de pases</a></li>
                                <li><a class="dropdown-item py-2" href="http://192.168.8.162:8081/sistema_biblioteca/" target="_blank" rel="noopener"><i class="bi bi-book me-2 text-warning"></i>Gestión de biblioteca<br><small class="liceo-intranet-nota">Solo red interna del liceo</small></a></li>
                                <li><a class="dropdown-item py-2" href="http://192.168.8.162:8081/laboratorios/" target="_blank" rel="noopener"><i class="bi bi-pc-display me-2 text-warning"></i>Gestión de laboratorios<br><small class="liceo-intranet-nota">Solo red interna del liceo</small></a></li>
                                <li><a class="dropdown-item py-2" href="http://192.168.8.162:8081/inventario/" target="_blank" rel="noopener"><i class="bi bi-box-seam me-2 text-warning"></i>Inventario<br><small class="liceo-intranet-nota">Solo red interna del liceo</small></a></li>
                            </ul>
                        </li>

                        <li class="nav-item"><a class="nav-link" href="${siteRoot}contacto.html">Contacto</a>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
        `;

        // Marca el enlace activo en color amarillo según la URL
        const links = this.querySelectorAll('.nav-link, .dropdown-item');
        
        links.forEach(link => {
            if (link.href === window.location.href) {
                link.classList.add('active', 'text-white');
            }
        });
    }
}

customElements.define('liceo-navbar', LiceoNavbar);