window.LINKIA_FLASHCARDS = {
  "aso": [
    {
      "id": "ut1",
      "title": "UT1 · Fundamentos del Sistema Operativo",
      "cards": [
        { "q": "¿Función principal de un sistema operativo?", "a": "Gestionar los recursos y dar un entorno estable a las aplicaciones" },
        { "q": "¿Mecanismo con el que un dispositivo avisa al procesador de que necesita atención?", "a": "Interrupción" },
        { "q": "¿Componente que traduce direcciones virtuales a físicas?", "a": "MMU (Memory Management Unit)" },
        { "q": "¿Técnica que permite usar más memoria de la que hay físicamente?", "a": "Memoria virtual" },
        { "q": "¿Componente del SO que decide qué proceso usa la CPU y cuándo?", "a": "Planificador (scheduler)" },
        { "q": "Política de planificación de Linux que reparte la CPU de forma «justa»:", "a": "CFS (Completely Fair Scheduler)" },
        { "q": "Ejemplo de SO con kernel monolítico:", "a": "Linux" },
        { "q": "Tipo de kernel que mezcla monolítico y microkernel:", "a": "Híbrido" },
        { "q": "Ventaja principal de un microkernel:", "a": "Aislamiento y robustez ante fallos (drivers y servicios como procesos separados)" },
        { "q": "Modo de operación con acceso total al hardware:", "a": "Modo kernel" },
        { "q": "¿Qué hace el OOM killer en Linux?", "a": "Cierra procesos cuando falta memoria física" },
        { "q": "Comando de Linux para ver el uso de memoria y caché:", "a": "free -h" },
        { "q": "Licencia que obliga a publicar las modificaciones si redistribuyes binarios:", "a": "GPL" },
        { "q": "Ejemplo de licencia permisiva:", "a": "MIT" },
        { "q": "Herramienta de Windows para gestionar servicios:", "a": "services.msc" }
      ]
    },
    {
      "id": "ut2",
      "title": "UT2 · Gestión Práctica de Procesos",
      "cards": [
        { "q": "¿Qué es un proceso?", "a": "Un programa en ejecución con su memoria y recursos asociados" },
        { "q": "Diferencia entre proceso e hilo:", "a": "El proceso tiene su propio espacio de memoria; los hilos de un proceso lo comparten" },
        { "q": "Estado de un proceso que espera un evento externo o E/S:", "a": "Bloqueado" },
        { "q": "¿Qué es un proceso zombie?", "a": "Uno que ha terminado pero su padre no ha recogido su estado" },
        { "q": "Proceso con PID 1 en Linux modernos:", "a": "systemd" },
        { "q": "Comando para ver los estados R, S, D, T y Z de los procesos:", "a": "ps" },
        { "q": "Señal que pide una terminación ordenada:", "a": "SIGTERM" },
        { "q": "¿Qué hace la señal SIGSTOP?", "a": "Suspende (pausa) el proceso" },
        { "q": "Comando para enviar señales a procesos por su nombre:", "a": "pkill" },
        { "q": "Herramienta que traza las llamadas al sistema de un proceso:", "a": "strace" },
        { "q": "Comando para ver las conexiones abiertas por los procesos:", "a": "lsof -i" },
        { "q": "Comando para reiniciar un servicio con systemd:", "a": "systemctl restart <servicio>" },
        { "q": "Comando que muestra cuánto tarda en arrancar cada unidad de systemd:", "a": "systemd-analyze blame" },
        { "q": "Herramienta de Windows para listar procesos desde la consola:", "a": "tasklist" }
      ]
    },
    {
      "id": "ut3",
      "title": "UT3 · Automatización y Planificación de Tareas",
      "cards": [
        { "q": "¿Qué es la idempotencia en un script?", "a": "Que ejecutarlo varias veces deja el mismo resultado, sin efectos indeseados" },
        { "q": "Herramienta de Linux para programar tareas periódicas:", "a": "cron" },
        { "q": "Comando de Linux para programar una tarea puntual (una sola vez):", "a": "at" },
        { "q": "Herramienta gráfica de Windows para programar tareas:", "a": "Programador de tareas (Task Scheduler)" },
        { "q": "Ventaja de los systemd timers frente a cron:", "a": "Registro integrado en el journal (trazabilidad)" },
        { "q": "Archivo que define en systemd cómo se ejecuta un servicio:", "a": "Unit file .service" },
        { "q": "Opción de Bash para detectar errores pronto en un script:", "a": "set -euo pipefail" },
        { "q": "¿Para qué sirve flock en tareas programadas?", "a": "Evitar que la misma tarea se ejecute dos veces a la vez" },
        { "q": "Ventaja principal de PowerShell frente a Bash:", "a": "Trabaja con objetos, no solo con texto" },
        { "q": "Qué hay que evitar con las contraseñas en los scripts:", "a": "Escribirlas en texto plano dentro del script (hardcodear)" },
        { "q": "Protocolo para sincronizar la hora entre sistemas:", "a": "NTP" },
        { "q": "Política de systemd que evita reinicios infinitos de un servicio:", "a": "Restart=on-failure con límites de reintentos" },
        { "q": "¿Qué es un dry-run?", "a": "Una prueba que simula el cambio sin aplicarlo, para validarlo antes" }
      ]
    },
    {
      "id": "ut4",
      "title": "UT4 · Administración Remota",
      "cards": [
        { "q": "¿Qué define el principio de idempotencia?", "a": "Ejecutar lo mismo varias veces produce el mismo estado" },
        { "q": "Ventaja de Ansible por ser agentless:", "a": "No hay que instalar agentes en los equipos gestionados" },
        { "q": "Ventaja de Puppet frente a Ansible:", "a": "Modelo pull automático y reporting continuo" },
        { "q": "Herramienta de Puppet para el reporting de cumplimiento:", "a": "PuppetDB" },
        { "q": "¿Qué es un bastion host?", "a": "Un equipo intermedio y controlado por el que se accede a los servidores" },
        { "q": "Mala práctica en un bastion host:", "a": "Permitir el acceso directo como root" },
        { "q": "Elemento obligatorio en un bastion host:", "a": "Grabación de sesiones (session recording)" },
        { "q": "Herramienta que registra en detalle la E/S de las sesiones:", "a": "tlog" },
        { "q": "¿Para qué sirve un HSM o KMS?", "a": "Almacenar y gestionar claves criptográficas de forma segura" },
        { "q": "¿Para qué sirve OCSP?", "a": "Consultar si un certificado está revocado" },
        { "q": "Riesgo de WireGuard con AllowedIPs mal configurado:", "a": "Un peer puede reclamar rutas que no le corresponden" },
        { "q": "¿Cómo se evita guardar secretos en los repositorios?", "a": "Usando un gestor como Vault que los inyecta al ejecutar" },
        { "q": "¿Qué debe incluir un runbook?", "a": "Pasos reproducibles y criterios para verificar que ha ido bien" },
        { "q": "Clave en un despliegue canary:", "a": "Vigilar las métricas antes de seguir desplegando" }
      ]
    },
    {
      "id": "ut5",
      "title": "UT5 · Servicios de Directorio",
      "cards": [
        { "q": "Función principal de un servicio de directorio:", "a": "Ser el repositorio centralizado de identidades y políticas" },
        { "q": "¿Qué identifica de forma única una entrada LDAP?", "a": "El DN (Distinguished Name)" },
        { "q": "¿Qué define qué atributos y objectClasses existen en el directorio?", "a": "El esquema" },
        { "q": "Protocolo para el Single Sign-On integrado con el directorio:", "a": "Kerberos" },
        { "q": "Comando para hacer búsquedas en OpenLDAP:", "a": "ldapsearch" },
        { "q": "Comando para comprobar con qué identidad has hecho el bind:", "a": "ldapwhoami" },
        { "q": "Comando para generar contraseñas cifradas para LDAP:", "a": "slappasswd" },
        { "q": "Comando para exportar toda la base LDAP a LDIF:", "a": "slapcat" },
        { "q": "Comando para restaurar datos desde un LDIF:", "a": "slapadd" },
        { "q": "Tipo de grupo LDAP que usa el atributo memberUid:", "a": "posixGroup" },
        { "q": "Buena práctica con la cuenta de servicio (Bind DN):", "a": "Darle solo los permisos mínimos necesarios" },
        { "q": "Comando PowerShell para unir un Windows a un dominio AD:", "a": "Add-Computer" },
        { "q": "Opción de SSSD que obliga a usar certificados TLS:", "a": "ldap_tls_reqcert" },
        { "q": "Mecanismo de OpenLDAP para registrar los cambios:", "a": "Overlay auditlog" }
      ]
    },
    {
      "id": "ut6",
      "title": "UT6 · Servidores de Impresión",
      "cards": [
        { "q": "Función de un servidor de impresión:", "a": "Centralizar la gestión de impresoras y trabajos de impresión" },
        { "q": "Arquitectura de los sistemas de impresión en red:", "a": "Cliente-servidor" },
        { "q": "Sistema de impresión de Linux y macOS:", "a": "CUPS" },
        { "q": "Archivo donde se configuran los permisos de CUPS:", "a": "/etc/cups/cupsd.conf" },
        { "q": "Comando para listar las impresoras de CUPS:", "a": "lpstat -p" },
        { "q": "Comando para cancelar un trabajo de impresión en Linux:", "a": "cancel <id-del-trabajo>" },
        { "q": "Protocolo de impresión moderno sobre HTTP/HTTPS con TLS:", "a": "IPP" },
        { "q": "Puerto de JetDirect (RAW):", "a": "9100" },
        { "q": "Puerto tradicional de LPD:", "a": "515" },
        { "q": "Protocolo que usa Windows para compartir impresoras:", "a": "SMB/CIFS" },
        { "q": "Servicio de Windows a reiniciar si fallan las colas de impresión:", "a": "Spooler (Cola de impresión)" },
        { "q": "Comando PowerShell para instalar el rol de servidor de impresión:", "a": "Install-WindowsFeature Print-Services -IncludeManagementTools" },
        { "q": "Protocolo de Apple para imprimir desde móviles sin drivers:", "a": "AirPrint" },
        { "q": "¿Qué es una impresora lógica?", "a": "Una cola que agrupa una o varias impresoras físicas" },
        { "q": "Comando para unir un Linux a un dominio Active Directory:", "a": "realm join (del paquete realmd)" }
      ]
    },
    {
      "id": "ut7",
      "title": "UT7 · Scripting y Automatización Avanzada",
      "cards": [
        { "q": "Objetivo del scripting en administración de sistemas:", "a": "Automatizar tareas repetitivas y reducir errores humanos" },
        { "q": "¿Qué mejora un script modular?", "a": "La mantenibilidad y la reutilización del código" },
        { "q": "¿Cómo se depura un script Bash mostrando cada comando?", "a": "bash -x script.sh" },
        { "q": "Herramienta que analiza scripts Bash y detecta errores:", "a": "ShellCheck" },
        { "q": "Elemento para encapsular tareas reutilizables en un script:", "a": "Funciones" },
        { "q": "Bucle de Bash que repite mientras se cumpla una condición:", "a": "while" },
        { "q": "Estructura condicional de Bash para varios casos:", "a": "case" },
        { "q": "Comando de Bash para buscar texto en archivos:", "a": "grep" },
        { "q": "Estructura de PowerShell para manejar errores:", "a": "try / catch / finally" },
        { "q": "Cmdlet para listar los servicios en PowerShell:", "a": "Get-Service" },
        { "q": "Plataforma en la que se basa PowerShell:", "a": ".NET" },
        { "q": "Lenguaje que destaca para automatización avanzada y APIs:", "a": "Python" },
        { "q": "Lenguaje de los pipelines de Jenkins:", "a": "Groovy" }
      ]
    }
  ],
  "iaw": [
    {
      "id": "ut1",
      "title": "UT1 · Entorno de Desarrollo Web",
      "cards": [
        { "q": "Lenguaje que se ejecuta en el lado cliente:", "a": "JavaScript" },
        { "q": "Lenguaje que se ejecuta en el lado servidor:", "a": "PHP" },
        { "q": "Protocolo de las peticiones web entre cliente y servidor:", "a": "HTTP" },
        { "q": "¿Qué protege HTTPS?", "a": "Cifra la comunicación con certificados SSL/TLS" },
        { "q": "¿Qué significa el código HTTP 404?", "a": "Recurso no encontrado" },
        { "q": "¿Qué es localhost?", "a": "Tu propio equipo, donde corre el servidor local" },
        { "q": "Comando para instalar Apache en Ubuntu:", "a": "sudo apt install apache2" },
        { "q": "Paquete que permite a Apache procesar PHP:", "a": "libapache2-mod-php" },
        { "q": "Archivo de configuración de PHP:", "a": "php.ini" },
        { "q": "¿Para qué sirve phpinfo.php?", "a": "Muestra la información y configuración de PHP" },
        { "q": "Archivo de Apache para reglas de acceso por carpeta:", "a": ".htaccess" },
        { "q": "Herramienta de XAMPP para gestionar bases de datos:", "a": "phpMyAdmin" },
        { "q": "Comando para entrar en la consola de MySQL en Linux:", "a": "sudo mysql" },
        { "q": "Diferencia principal entre Apache y Nginx:", "a": "Nginx usa un modelo asíncrono basado en eventos" }
      ]
    },
    {
      "id": "ut2",
      "title": "UT2 · CMS: Instalación y Gestión",
      "cards": [
        { "q": "¿Qué es un CMS?", "a": "Una aplicación web para crear y gestionar contenidos sin programar" },
        { "q": "¿Qué es LAMP?", "a": "Linux, Apache, MySQL y PHP" },
        { "q": "Archivo de WordPress con los datos de conexión a la base de datos:", "a": "wp-config.php" },
        { "q": "Carpeta de WordPress donde están los temas:", "a": "/wp-content/themes/" },
        { "q": "Carpeta de Joomla con la parte de administración:", "a": "/administrator/" },
        { "q": "Rol de WordPress con control total:", "a": "Administrador" },
        { "q": "Comando para exportar una base de datos MySQL desde la terminal:", "a": "mysqldump" },
        { "q": "¿Qué hay que hacer antes de actualizar un CMS?", "a": "Una copia de seguridad completa" },
        { "q": "¿Qué es un backup incremental?", "a": "Una copia solo de lo que ha cambiado desde la última copia" },
        { "q": "¿Para qué sirve un WAF?", "a": "Proteger la web de ataques como inyección SQL o XSS" },
        { "q": "¿Qué es 2FA?", "a": "Autenticación en dos pasos: una verificación extra además de la contraseña" },
        { "q": "Qué mejora el rendimiento de un CMS en producción:", "a": "Caché y compresión GZIP" },
        { "q": "Licencia que garantiza las cuatro libertades del software libre:", "a": "GPL" }
      ]
    },
    {
      "id": "ut3",
      "title": "UT3 · Administración de WordPress",
      "cards": [
        { "q": "Estrategia de copias 3-2-1:", "a": "3 copias, en 2 tipos de soporte, 1 fuera del sitio" },
        { "q": "¿Cómo se comprueba la integridad de un backup?", "a": "Verificando su hash o firma digital" },
        { "q": "Plugin de WordPress para copias automáticas:", "a": "UpdraftPlus" },
        { "q": "¿Qué es un tema hijo (child theme)?", "a": "Un tema que hereda el diseño y funciones de un tema principal" },
        { "q": "Archivo de los temas de bloques con estilos y tipografías:", "a": "theme.json" },
        { "q": "¿Qué tienen de especial los mu-plugins?", "a": "No se pueden desactivar desde el panel" },
        { "q": "¿Qué es un Custom Post Type (CPT)?", "a": "Un tipo de contenido personalizado con su propia estructura" },
        { "q": "¿Para qué sirve robots.txt?", "a": "Indica a los buscadores qué partes de la web pueden rastrear" },
        { "q": "Formato nativo de exportación de WordPress:", "a": "WXR (WordPress eXtended RSS)" },
        { "q": "Formato ideal para importar usuarios o productos:", "a": "CSV" },
        { "q": "Modelo de permisos de WordPress:", "a": "RBAC (control de acceso basado en roles)" },
        { "q": "Herramienta de WordPress que revisa el estado técnico del sitio:", "a": "Salud del sitio (Site Health)" },
        { "q": "¿Qué es el principio de privilegio mínimo?", "a": "Dar a cada usuario solo los permisos que necesita" }
      ]
    },
    {
      "id": "ut4",
      "title": "UT4 · Aplicaciones Web de Ofimática (SaaS)",
      "cards": [
        { "q": "¿Qué es el modelo SaaS?", "a": "Software gestionado por el proveedor y usado a través de Internet" },
        { "q": "Ventaja principal de la ofimática web:", "a": "Acceso desde cualquier sitio y colaboración en tiempo real" },
        { "q": "Inconveniente principal de la ofimática web:", "a": "Depende de la conexión a Internet" },
        { "q": "¿Qué es el hardening?", "a": "Reducir vulnerabilidades quitando servicios y funciones innecesarios" },
        { "q": "¿Para qué sirve un sistema DLP?", "a": "Evitar la fuga o pérdida de información sensible" },
        { "q": "Cifrado en tránsito:", "a": "Protege los datos mientras viajan entre cliente y servidor" },
        { "q": "Cifrado en reposo:", "a": "Protege los datos mientras están guardados en el servidor" },
        { "q": "Protocolo habitual de autenticación centralizada en la web:", "a": "SAML" },
        { "q": "Factor clave en una autenticación segura:", "a": "MFA (autenticación multifactor)" },
        { "q": "¿Qué define una política de retención?", "a": "Cuánto tiempo se guardan los archivos y sus versiones" },
        { "q": "¿Para qué sirve eDiscovery?", "a": "Localizar y conservar evidencias digitales para auditorías" },
        { "q": "Fases de un plan de respuesta ante incidentes:", "a": "Detección, contención, erradicación, recuperación y lecciones aprendidas" },
        { "q": "Cómo exige el RGPD que se traten los datos personales:", "a": "De forma lícita, leal y transparente" }
      ]
    },
    {
      "id": "ut5",
      "title": "UT5 · PHP, MySQL y Seguridad Web",
      "cards": [
        { "q": "Etiqueta para meter código PHP dentro de HTML:", "a": "<?php ... ?>" },
        { "q": "Operador de PHP para concatenar cadenas:", "a": ". (punto)" },
        { "q": "¿Cómo se define una constante en PHP?", "a": "define(\"NOMBRE\", \"valor\");" },
        { "q": "Método para enviar datos confidenciales desde un formulario:", "a": "POST" },
        { "q": "Variable superglobal que recibe los datos enviados por POST:", "a": "$_POST" },
        { "q": "Función que inicia una sesión en PHP:", "a": "session_start()" },
        { "q": "Función que destruye una sesión:", "a": "session_destroy()" },
        { "q": "Parámetro de php.ini con la vida máxima de una sesión:", "a": "session.gc_maxlifetime" },
        { "q": "¿Cómo se evita la fijación de sesión?", "a": "Regenerando el ID de sesión después del login" },
        { "q": "Vulnerabilidad que inyecta código malicioso en una página a través de un formulario:", "a": "XSS (Cross-Site Scripting)" },
        { "q": "Función de PHP que convierte caracteres especiales en entidades HTML:", "a": "htmlspecialchars()" },
        { "q": "Función de PHP para crear un hash seguro de contraseña:", "a": "password_hash()" },
        { "q": "Protocolo para enviar credenciales de forma segura:", "a": "HTTPS" }
      ]
    },
    {
      "id": "ut6",
      "title": "UT6 · Aplicaciones Web con Bases de Datos",
      "cards": [
        { "q": "Elemento que identifica de forma única cada registro:", "a": "Clave primaria" },
        { "q": "¿Para qué sirve una clave foránea?", "a": "Para relacionar registros de tablas distintas" },
        { "q": "Sentencia SQL para crear una base de datos:", "a": "CREATE DATABASE" },
        { "q": "Sentencia SQL para consultar datos:", "a": "SELECT" },
        { "q": "Sentencia SQL para modificar un registro:", "a": "UPDATE" },
        { "q": "Sentencia SQL para borrar un registro:", "a": "DELETE" },
        { "q": "Comando de MySQL para hacer una copia de seguridad:", "a": "mysqldump" },
        { "q": "Extensión de PHP recomendada para conectar a MySQL de forma segura:", "a": "PDO (PHP Data Objects)" },
        { "q": "¿Qué evita la inyección SQL separando datos y consulta?", "a": "Las consultas preparadas" },
        { "q": "Estructura de PHP para capturar errores:", "a": "try / catch" },
        { "q": "Configuración de producción para no mostrar errores al usuario:", "a": "display_errors = Off" },
        { "q": "Comando SQL para ver cómo se ejecuta una consulta y su rendimiento:", "a": "EXPLAIN" },
        { "q": "Herramienta para simular muchos usuarios y medir el rendimiento web:", "a": "Apache JMeter" }
      ]
    }
  ],
  "lenguaje-marcas": [
    {
      "id": "ut1",
      "title": "UT1 · XML y Lenguajes de Marcas",
      "cards": [
        { "q": "¿Qué es un lenguaje de marcas?", "a": "Uno que define la estructura y el significado del contenido con etiquetas" },
        { "q": "Antecesor histórico de XML y HTML:", "a": "SGML" },
        { "q": "¿Cuándo está «bien formado» un XML?", "a": "Cuando sus etiquetas están bien anidadas y cerradas" },
        { "q": "¿Cuándo es «válido» un XML?", "a": "Cuando además cumple las reglas de su esquema (DTD o XSD)" },
        { "q": "¿Cuántos elementos raíz tiene un XML?", "a": "Uno solo, que contiene a todos los demás" },
        { "q": "¿Qué es un atributo en XML?", "a": "Información extra del elemento en forma nombre=\"valor\"" },
        { "q": "¿Para qué sirven los espacios de nombres (namespaces)?", "a": "Para evitar choques entre etiquetas de vocabularios distintos" },
        { "q": "Extensión de los esquemas XML:", "a": ".xsd" },
        { "q": "Lenguaje para seleccionar nodos de un XML:", "a": "XPath" },
        { "q": "Lenguaje para transformar XML en otros formatos:", "a": "XSLT" },
        { "q": "Diferencia principal entre HTML y XML:", "a": "HTML tolera errores; XML exige que todo sea correcto" },
        { "q": "JSON frente a XML:", "a": "JSON es más ligero y muy usado en APIs" },
        { "q": "Editor profesional de XML:", "a": "Oxygen XML Editor" }
      ]
    },
    {
      "id": "ut2",
      "title": "UT2 · HTML5, CSS y Sindicación",
      "cards": [
        { "q": "¿Qué indica <!DOCTYPE html>?", "a": "Que el documento es HTML5" },
        { "q": "Metaetiqueta para la codificación UTF-8:", "a": "<meta charset=\"UTF-8\">" },
        { "q": "Atributo que define el idioma de la página:", "a": "lang" },
        { "q": "Etiqueta de un enlace en HTML:", "a": "<a>" },
        { "q": "Etiqueta para insertar una imagen:", "a": "<img>" },
        { "q": "Atributo de <img> que describe la imagen (accesibilidad):", "a": "alt" },
        { "q": "Elemento HTML que agrupa contenido de un mismo tema:", "a": "<section>" },
        { "q": "Diferencia entre HTML y XHTML:", "a": "XHTML es más estricto y sigue las reglas de XML" },
        { "q": "Propiedad CSS del espacio entre el contenido y el borde:", "a": "padding" },
        { "q": "Sintaxis de un comentario en CSS:", "a": "/* comentario */" },
        { "q": "Modelo CSS para colocar elementos en una sola dirección:", "a": "Flexbox" },
        { "q": "Modelo CSS para filas y columnas (dos dimensiones):", "a": "Grid" },
        { "q": "Framework CSS con rejilla de 12 columnas:", "a": "Bootstrap" },
        { "q": "Formato de sindicación con <channel> e <item>:", "a": "RSS" },
        { "q": "Etiqueta que identifica de forma única una entrada RSS:", "a": "<guid>" },
        { "q": "Formato de sindicación más flexible que RSS:", "a": "Atom" }
      ]
    },
    {
      "id": "ut3",
      "title": "UT3 · Validación y Transformación (DTD, XSD, XSLT)",
      "cards": [
        { "q": "¿Para qué sirve una DTD?", "a": "Define la estructura y los elementos permitidos en un XML" },
        { "q": "¿Qué significa XSD?", "a": "XML Schema Definition" },
        { "q": "Ventaja de XSD frente a DTD:", "a": "Permite tipos de datos y restricciones" },
        { "q": "Etiqueta XSD para definir un elemento:", "a": "<xs:element>" },
        { "q": "Atributo XSD para el número mínimo de apariciones:", "a": "minOccurs" },
        { "q": "Lenguaje que valida reglas lógicas (de negocio) con XPath:", "a": "Schematron" },
        { "q": "Combinación para validar estructura y reglas lógicas:", "a": "XSD + Schematron" },
        { "q": "¿Qué significa XSLT?", "a": "Extensible Stylesheet Language Transformations" },
        { "q": "Elemento XSLT que define una plantilla:", "a": "<xsl:template>" },
        { "q": "Elemento XSLT que aplica las plantillas:", "a": "<xsl:apply-templates>" },
        { "q": "Elemento XSLT para recorrer nodos repetidos:", "a": "<xsl:for-each>" },
        { "q": "Elemento XSLT para poner una condición:", "a": "<xsl:if>" },
        { "q": "Elemento XSLT que define el formato de salida:", "a": "<xsl:output>" },
        { "q": "Qué puede generar una transformación XSLT:", "a": "HTML, XML o texto plano" }
      ]
    },
    {
      "id": "ut4",
      "title": "UT4 · Almacenamiento y Consulta de XML (XPath, XQuery)",
      "cards": [
        { "q": "¿Qué es XPath?", "a": "Un lenguaje para navegar por un XML y seleccionar nodos" },
        { "q": "Operador XPath que selecciona todos los descendientes:", "a": "//" },
        { "q": "¿Qué significa XQuery?", "a": "XML Query Language" },
        { "q": "¿Qué significa FLWOR?", "a": "For, Let, Where, Order by, Return" },
        { "q": "Cláusula de XQuery que filtra resultados:", "a": "where" },
        { "q": "Cláusula de XQuery que ordena resultados:", "a": "order by" },
        { "q": "Cláusula de XQuery que devuelve el resultado:", "a": "return" },
        { "q": "¿Qué es una base de datos nativa XML (NXD)?", "a": "Una base de datos pensada para guardar y consultar documentos XML" },
        { "q": "Ventaja de una NXD frente a una relacional:", "a": "Guarda y consulta XML directamente, sin convertirlo a tablas" },
        { "q": "¿Qué es la conversión XML-relacional?", "a": "Pasar la estructura de un XML a tablas de una base de datos relacional" },
        { "q": "Extensión de SQL para combinar datos XML y relacionales:", "a": "SQL/XML" },
        { "q": "¿Para qué sirve la indexación en una base de datos XML?", "a": "Para acelerar las búsquedas" },
        { "q": "¿Qué es la serialización XML?", "a": "Convertir el XML en una secuencia de bytes para guardarlo o enviarlo" }
      ]
    },
    {
      "id": "ut5",
      "title": "UT5 · Integración de Sistemas (SOAP, REST, EAI)",
      "cards": [
        { "q": "Protocolo con mensajes XML de encabezado y cuerpo:", "a": "SOAP" },
        { "q": "Estándar de seguridad (cifrado y firma) para SOAP:", "a": "WS-Security" },
        { "q": "Estilo que usa los métodos HTTP y envía XML o JSON:", "a": "REST" },
        { "q": "Ventaja de JSON frente a XML en integraciones web:", "a": "Es más ligero y rápido de procesar" },
        { "q": "Formato binario con esquemas en archivos .proto:", "a": "Protocol Buffers" },
        { "q": "Lenguaje para orquestar servicios web:", "a": "BPEL" },
        { "q": "¿Qué hacen las plataformas EAI?", "a": "Comunican sistemas distintos transformando y orquestando los datos" },
        { "q": "Componente que centraliza las peticiones a los microservicios:", "a": "API Gateway" },
        { "q": "¿Qué es un pipeline de integración?", "a": "Un flujo automático de validación, transformación y despliegue" },
        { "q": "¿Qué es CI/CD?", "a": "Integración y despliegue continuos" },
        { "q": "Herramienta para probar servicios web y validar esquemas:", "a": "SoapUI" },
        { "q": "Herramienta para pasar XML a JSON con plantillas:", "a": "XSLT 3.0" },
        { "q": "Lenguajes para consultar bases de datos XML:", "a": "XPath y XQuery" },
        { "q": "Técnica para acelerar las consultas en bases de datos XML:", "a": "Indexación" }
      ]
    }
  ],
  "sgbd": [
    {
      "id": "ut1",
      "title": "UT1 · Instalación de SGBD",
      "cards": [
        { "q": "Tipo de base de datos que es MongoDB:", "a": "Documental (NoSQL)" },
        { "q": "Caso típico de base de datos relacional:", "a": "Un sistema de gestión académica" },
        { "q": "Puerto por defecto de PostgreSQL:", "a": "5432" },
        { "q": "Puerto por defecto de MySQL:", "a": "3306" },
        { "q": "Comando para iniciar MySQL en Linux:", "a": "sudo systemctl start mysql" },
        { "q": "¿Qué significa que un servicio esté «habilitado» en Linux?", "a": "Que arranca automáticamente con el sistema" },
        { "q": "Herramienta para instalar MySQL en Windows:", "a": "MySQL Installer" },
        { "q": "Ruta típica del log de errores de MySQL en Linux:", "a": "/var/log/mysql/error.log" },
        { "q": "¿Qué hay que hacer después de cambiar la configuración del SGBD?", "a": "Reiniciar el servicio" },
        { "q": "¿Qué hace el motor de almacenamiento?", "a": "Gestionar cómo se guardan físicamente los datos" },
        { "q": "Objetivo del módulo de recuperación de un SGBD:", "a": "Recuperar los datos tras un fallo" },
        { "q": "Propiedades ACID de las transacciones:", "a": "Atomicidad, Consistencia, Aislamiento (Isolation) y Durabilidad" },
        { "q": "Qué destaca de PostgreSQL:", "a": "Funciones definidas por el usuario y extensiones" }
      ]
    },
    {
      "id": "ut2",
      "title": "UT2 · Configuración de SGBD",
      "cards": [
        { "q": "Archivo de configuración de MySQL en Linux:", "a": "my.cnf" },
        { "q": "Parámetro de MySQL con la carpeta de los datos:", "a": "datadir" },
        { "q": "Parámetro que indica desde qué IP acepta conexiones el servidor:", "a": "bind-address" },
        { "q": "Parámetro de MySQL con el tiempo máximo de inactividad de una conexión:", "a": "wait_timeout" },
        { "q": "Parámetro de PostgreSQL con el máximo de conexiones simultáneas:", "a": "max_connections" },
        { "q": "Archivo de PostgreSQL que define quién se puede conectar:", "a": "pg_hba.conf" },
        { "q": "Log de MySQL con todas las transacciones (permite replicación):", "a": "Binary log (binlog)" },
        { "q": "Log de MySQL que registra las consultas lentas:", "a": "Slow query log" },
        { "q": "Comando para parar MySQL desde la consola:", "a": "mysqladmin shutdown" },
        { "q": "Comando para iniciar PostgreSQL en Linux:", "a": "systemctl start postgresql" },
        { "q": "Cómo se arranca o para SQL Server en Windows:", "a": "net start / net stop MSSQLSERVER" },
        { "q": "Puerto por defecto de Oracle Database:", "a": "1521" },
        { "q": "Qué cifra la conexión entre cliente y servidor:", "a": "SSL/TLS" },
        { "q": "Qué hacer antes de tocar un archivo de configuración:", "a": "Una copia de seguridad del archivo" },
        { "q": "Herramienta gráfica habitual para MySQL:", "a": "MySQL Workbench" }
      ]
    },
    {
      "id": "ut3",
      "title": "UT3 · Control de Accesos y Privilegios",
      "cards": [
        { "q": "Sentencia para crear un usuario en MySQL:", "a": "CREATE USER" },
        { "q": "Sentencia para borrar un usuario:", "a": "DROP USER" },
        { "q": "Sentencia para dar permisos:", "a": "GRANT" },
        { "q": "Sentencia para quitar permisos:", "a": "REVOKE" },
        { "q": "Comando para ver los permisos de un usuario en MySQL:", "a": "SHOW GRANTS" },
        { "q": "¿Para qué sirve FLUSH PRIVILEGES?", "a": "Recarga los privilegios desde las tablas del sistema" },
        { "q": "Sentencia para crear un rol en MySQL:", "a": "CREATE ROLE" },
        { "q": "¿Cómo se asigna un rol a un usuario?", "a": "GRANT rol TO usuario" },
        { "q": "¿Qué es un rol?", "a": "Un grupo de privilegios que se asigna de una vez" },
        { "q": "Modelo de acceso basado en roles:", "a": "RBAC" },
        { "q": "En el modelo DAC, ¿quién decide los accesos?", "a": "El propietario del objeto" },
        { "q": "¿Para qué sirve una vista en seguridad?", "a": "Para dar acceso solo a ciertas filas o columnas" },
        { "q": "¿Qué es un sinónimo?", "a": "Un nombre alternativo para una tabla o vista" },
        { "q": "Ley española de protección de datos:", "a": "Ley Orgánica 3/2018 (LOPDGDD)" }
      ]
    },
    {
      "id": "ut4",
      "title": "UT4 · PL/SQL: Procedimientos, Funciones y Triggers",
      "cards": [
        { "q": "Diferencia entre función y procedimiento:", "a": "La función siempre devuelve un valor; el procedimiento no tiene por qué" },
        { "q": "Bloque PL/SQL que no se guarda en la base de datos:", "a": "Bloque anónimo" },
        { "q": "Sentencia que confirma una transacción:", "a": "COMMIT" },
        { "q": "Sentencia que deshace una transacción:", "a": "ROLLBACK" },
        { "q": "Propiedad ACID de «todo o nada»:", "a": "Atomicidad" },
        { "q": "Sección de PL/SQL que captura los errores:", "a": "EXCEPTION" },
        { "q": "Instrucción para lanzar un error personalizado:", "a": "RAISE" },
        { "q": "Ejemplo de excepción predefinida:", "a": "ZERO_DIVIDE" },
        { "q": "Eventos que disparan un trigger DML:", "a": "INSERT, UPDATE o DELETE" },
        { "q": "Cláusula que indica cuándo se ejecuta un trigger:", "a": "BEFORE o AFTER" },
        { "q": "Trigger que se ejecuta una sola vez por sentencia:", "a": "De nivel de sentencia (statement-level)" },
        { "q": "Cómo se accede al valor anterior y al nuevo en un trigger de fila:", "a": ":OLD y :NEW" },
        { "q": "Estructura para elegir entre varias alternativas:", "a": "CASE" },
        { "q": "Bucle que repite mientras se cumpla una condición:", "a": "WHILE LOOP" }
      ]
    },
    {
      "id": "ut5",
      "title": "UT5 · Monitorización y Optimización",
      "cards": [
        { "q": "Objetivo de la monitorización de un SGBD:", "a": "Detectar fallos y optimizar antes de que afecten al servicio" },
        { "q": "Inconveniente de crear demasiados índices:", "a": "Ocupan disco y ralentizan las escrituras" },
        { "q": "Sentencia para crear un índice en MySQL:", "a": "CREATE INDEX idx_email ON usuarios(email);" },
        { "q": "Tipo de índice ideal para búsquedas por igualdad:", "a": "Hash" },
        { "q": "Cláusula que obliga a MySQL a usar un índice:", "a": "FORCE INDEX" },
        { "q": "Motor de MySQL para operaciones transaccionales:", "a": "InnoDB" },
        { "q": "Comando de PostgreSQL que mide el coste real de una consulta:", "a": "EXPLAIN ANALYZE" },
        { "q": "Herramienta de Oracle para ver el plan de ejecución:", "a": "EXPLAIN PLAN" },
        { "q": "Vista de PostgreSQL con las consultas activas:", "a": "pg_stat_activity" },
        { "q": "Vistas de Oracle con el rendimiento en tiempo real:", "a": "Vistas V$" },
        { "q": "Comando de MySQL con las métricas del servidor:", "a": "SHOW STATUS" },
        { "q": "Parámetro de PostgreSQL con la memoria por consulta:", "a": "work_mem" },
        { "q": "Técnica para dividir los datos por rangos de fechas:", "a": "Particionado" },
        { "q": "Herramientas de monitorización con alertas:", "a": "Nagios y Zabbix" }
      ]
    },
    {
      "id": "ut6",
      "title": "UT6 · Bases de Datos Distribuidas y Replicación",
      "cards": [
        { "q": "¿Qué es una base de datos distribuida?", "a": "Datos repartidos en varios nodos coordinados" },
        { "q": "Ventaja principal de una base de datos distribuida:", "a": "Más disponibilidad y rendimiento" },
        { "q": "Base de datos distribuida homogénea:", "a": "Todos los nodos usan el mismo SGBD" },
        { "q": "Fragmentación horizontal:", "a": "Reparte las filas de una tabla" },
        { "q": "Fragmentación vertical:", "a": "Reparte las columnas de una tabla" },
        { "q": "Objetivo principal de la replicación:", "a": "Más redundancia y disponibilidad" },
        { "q": "Función del nodo maestro:", "a": "Recibir las escrituras y replicar los cambios" },
        { "q": "Función del nodo esclavo:", "a": "Recibir y aplicar los cambios del maestro" },
        { "q": "Replicación síncrona:", "a": "Confirma la transacción cuando los esclavos responden" },
        { "q": "Replicación asíncrona:", "a": "Confirma la transacción sin esperar a los esclavos" },
        { "q": "¿Para qué sirve el Two-Phase Commit (2PC)?", "a": "Garantizar la coherencia de las transacciones distribuidas" },
        { "q": "¿Qué añade el Three-Phase Commit (3PC)?", "a": "Una fase extra para evitar bloqueos" },
        { "q": "¿Qué es el failover?", "a": "Pasar automáticamente al nodo secundario si cae el maestro" },
        { "q": "¿Para qué sirve el heartbeat?", "a": "Detectar nodos caídos con señales periódicas" },
        { "q": "¿Qué es un backup en caliente?", "a": "Una copia hecha con la base de datos en marcha" }
      ]
    }
  ],
  "sri": [
    {
      "id": "ut1",
      "title": "UT1 · DNS",
      "cards": [
        { "q": "¿Finalidad principal del sistema DNS en una red?", "a": "Traducir nombres de dominio a direcciones IP y viceversa" },
        { "q": "¿Registro DNS para resolver IPv4 a nombre (resolución inversa)?", "a": "PTR" },
        { "q": "En zona primaria/secundaria, ¿qué mejora la disponibilidad?", "a": "DNS preferido (primaria) y DNS alternativo (secundaria)" },
        { "q": "¿Qué utilidad básica tiene la herramienta nslookup?", "a": "Consultar traducciones de nombres a IP" },
        { "q": "¿Registro DNS para definir un alias?", "a": "CNAME" },
        { "q": "¿Registro DNS para servidores de correo de un dominio?", "a": "MX" },
        { "q": "¿Característica de la zona secundaria?", "a": "Solo lectura (copia de la primaria)" },
        { "q": "¿Puerto DNS para consultas rápidas?", "a": "53/UDP" },
        { "q": "Elemento local con resoluciones manuales que se consulta antes que el DNS:", "a": "Archivo hosts" },
        { "q": "Técnica de balanceo de carga básico en DNS Windows Server:", "a": "Round Robin" },
        { "q": "¿Qué representa el registro SOA (Start of Authority)?", "a": "Control de zona y servidor principal" },
        { "q": "Para alta disponibilidad DNS en clientes, ¿qué hay que configurar?", "a": "DNS preferido y DNS alternativo" },
        { "q": "¿Qué define un registro NS?", "a": "Servidores con autoridad sobre la zona" }
      ]
    },
    {
      "id": "ut2",
      "title": "UT2 · DHCP",
      "cards": [
        { "q": "¿Qué significa Lease Time en DHCP?", "a": "Tiempo de concesión de una IP al cliente" },
        { "q": "Orden correcto del proceso DHCP:", "a": "DISCOVER → OFFER → REQUEST → ACK" },
        { "q": "¿Puerto que usa el cliente DHCP para solicitar?", "a": "68" },
        { "q": "¿Puerto que usa el servidor DHCP para responder?", "a": "67" },
        { "q": "Método de asignación que usa el par (IP, MAC):", "a": "Asignación manual o estática con reserva" },
        { "q": "Si hay dos servidores DHCP respondiendo, ¿qué ocurre?", "a": "El cliente elige el que responde primero" },
        { "q": "Parámetros básicos que entrega DHCP: IP, máscara, y...", "a": "Puerta de enlace y DNS" },
        { "q": "¿Qué es una exclusión en DHCP?", "a": "Rango de IP que el servidor no puede conceder" },
        { "q": "¿Qué es una concesión (lease) en DHCP?", "a": "Asignación temporal de una IP" },
        { "q": "Mensaje DHCP para liberar una concesión:", "a": "DHCPRELEASE" },
        { "q": "Mensaje DHCP para solicitar renovación:", "a": "DHCPREQUEST" },
        { "q": "IP de autoconfiguración si falla DHCP:", "a": "169.254.0.0/16 (APIPA)" },
        { "q": "Protocolo base histórico del que deriva DHCP:", "a": "BOOTP" }
      ]
    },
    {
      "id": "ut3",
      "title": "UT3 · HTTP y Apache",
      "cards": [
        { "q": "¿Puerto HTTPS por defecto?", "a": "443/TCP" },
        { "q": "Modelo de comunicación de un servidor web:", "a": "Cliente-servidor" },
        { "q": "Mecanismo para mantener sesiones en HTTP:", "a": "Cookies o sesiones" },
        { "q": "Ubicación de Virtual Hosts en Apache (Ubuntu):", "a": "/etc/apache2/sites-available" },
        { "q": "Directiva que indica el directorio base de contenido en Apache:", "a": "DocumentRoot" },
        { "q": "Comando para aplicar cambios en Apache sin corte de servicio:", "a": "reload" },
        { "q": "Código HTTP \"Not Found\":", "a": "404" },
        { "q": "Directiva Apache para redirigir tráfico de un sitio a otro:", "a": "Redirect" },
        { "q": "Módulo para habilitar SSL en Apache:", "a": "ssl" },
        { "q": "Virtual Host que usa una sola IP para varios nombres de dominio:", "a": "Basado en nombre" },
        { "q": "Directorio por defecto de Apache en Ubuntu:", "a": "/var/www/html" },
        { "q": "Herramienta para crear usuarios de autenticación en Apache:", "a": "htpasswd" },
        { "q": "Requisito para habilitar HTTPS en IIS:", "a": "Certificado y binding en el puerto 443" }
      ]
    },
    {
      "id": "ut4",
      "title": "UT4 · FTP",
      "cards": [
        { "q": "Inconveniente principal del FTP tradicional:", "a": "Texto plano (sin cifrado)" },
        { "q": "Modo FTP problemático con NAT/Firewall:", "a": "Activo" },
        { "q": "Servidor FTP habitual en Ubuntu:", "a": "vsftpd" },
        { "q": "Directiva vsftpd para deshabilitar acceso anónimo:", "a": "anonymous_enable=NO" },
        { "q": "Directiva vsftpd para enjaular a todos los usuarios por defecto:", "a": "chroot_local_user=YES" },
        { "q": "Comando FTP para subir archivos:", "a": "put" },
        { "q": "Ventaja de FTP sobre otros protocolos de transferencia:", "a": "Reanudar transferencias interrumpidas" },
        { "q": "Archivo de lista de usuarios enjaulados en vsftpd:", "a": "/etc/vsftpd.chroot_list" },
        { "q": "Significado de local_umask=022 en vsftpd:", "a": "Permisos 755 para los archivos subidos" },
        { "q": "Directiva vsftpd para limitar el número de conexiones:", "a": "max_clients" },
        { "q": "Cliente gráfico FTP más recomendado:", "a": "FileZilla" },
        { "q": "Alternativas seguras a FTP:", "a": "SFTP o FTPS" }
      ]
    },
    {
      "id": "ut5",
      "title": "UT5 · Correo electrónico",
      "cards": [
        { "q": "Protocolo usado entre servidores de correo:", "a": "SMTP" },
        { "q": "Puerto SMTP estándar:", "a": "25" },
        { "q": "Puerto POP3 sin SSL:", "a": "110" },
        { "q": "Puertos IMAP:", "a": "143 (sin SSL) / 993 (con SSL)" },
        { "q": "Agente que transfiere mensajes entre servidores (encaminador):", "a": "MTA" },
        { "q": "Agente que entrega el mensaje al buzón local:", "a": "MDA" },
        { "q": "Agente que usa el usuario para leer el correo (programa cliente):", "a": "MUA" },
        { "q": "Diferencia principal entre POP3 e IMAP:", "a": "POP3 descarga y borra; IMAP sincroniza en servidor" },
        { "q": "Registro DNS que indica los servidores de correo de un dominio:", "a": "MX" },
        { "q": "Para qué sirven SPF y DKIM:", "a": "Reducir spam y suplantación de identidad" },
        { "q": "Ventaja principal de POP3:", "a": "Lectura offline tras la descarga" },
        { "q": "¿Cómo se llama el cliente de correo vía navegador?", "a": "Webmail" }
      ]
    },
    {
      "id": "ut6",
      "title": "UT6 · Mensajería y Chat",
      "cards": [
        { "q": "Protocolo de salas de chat clásicas:", "a": "IRC" },
        { "q": "Características de IRC:", "a": "Canales y nicknames" },
        { "q": "XMPP es un estándar:", "a": "Abierto, distribuido y extensible" },
        { "q": "Inconveniente principal de XMPP:", "a": "Tráfico alto por los mensajes de presencia" },
        { "q": "Servidor XMPP habitual en Windows:", "a": "OpenFire" },
        { "q": "Puerto de administración web de OpenFire:", "a": "9090" },
        { "q": "Cliente XMPP para OpenFire:", "a": "Spark" },
        { "q": "Servidor XMPP habitual en Linux:", "a": "ejabberd" },
        { "q": "Ruta del archivo de configuración de ejabberd:", "a": "/etc/ejabberd/ejabberd.yml" },
        { "q": "Error SSL en Pidgin, ¿cómo se resuelve?", "a": "Gestionar en la sección \"Certificados\"" },
        { "q": "Identificador único de usuario en XMPP:", "a": "JID" },
        { "q": "Función del servidor de listas Mailman:", "a": "Gestionar suscripciones y envíos de listas de correo" }
      ]
    },
    {
      "id": "ut7",
      "title": "UT7 · Streaming y VoIP",
      "cards": [
        { "q": "Aspecto crítico en streaming en directo (live):", "a": "Latencia mínima" },
        { "q": "¿Cómo se llama la técnica que permite reproducir mientras se descarga?", "a": "Descarga progresiva" },
        { "q": "¿Qué es el streaming propiamente dicho?", "a": "Descarga de fragmentos en tiempo real sin guardar el archivo" },
        { "q": "Servidor de audio en Ubuntu para streaming:", "a": "Icecast" },
        { "q": "Puerto típico de Icecast:", "a": "8000" },
        { "q": "Directiva para habilitar el servicio Icecast:", "a": "ENABLE=YES" },
        { "q": "¿Qué mide la frecuencia de muestreo?", "a": "Muestras de audio capturadas por segundo" },
        { "q": "Frecuencia de muestreo típica de un CD:", "a": "44.100 Hz" },
        { "q": "¿Qué es el Bitrate?", "a": "Bits transmitidos por segundo (calidad del audio/vídeo)" },
        { "q": "Diferencia entre CBR y VBR:", "a": "CBR = tasa fija; VBR = tasa variable/adaptativa" },
        { "q": "Tecnología para streaming con baja latencia en navegadores:", "a": "WebRTC" },
        { "q": "Protocolo de señalización en VoIP:", "a": "SIP" },
        { "q": "Problema VoIP relacionado con la variación del retardo:", "a": "Jitter" }
      ]
    },
    {
      "id": "ut8",
      "title": "UT8 · Aplicaciones web",
      "cards": [
        { "q": "Diferencia entre servidor web y servidor de aplicaciones:", "a": "Web: contenido estático; Aplicaciones: lógica y sesiones" },
        { "q": "Directorio público habitual en proyectos PHP:", "a": "/public" },
        { "q": "Comando para habilitar un sitio en Apache:", "a": "a2ensite" },
        { "q": "Comando para recargar Apache sin corte:", "a": "systemctl reload apache2" },
        { "q": "Formato de despliegue en Tomcat (Java):", "a": "Archivo WAR" },
        { "q": "Ejemplo de servidor de aplicaciones Java:", "a": "Tomcat" },
        { "q": "Método de autenticación básica HTTP:", "a": "Base64 (requiere HTTPS para ser seguro)" },
        { "q": "Sistema de autenticación corporativa:", "a": "LDAP" },
        { "q": "Permisos recomendados para archivos PHP:", "a": "644" },
        { "q": "Directiva Apache para evitar el listado de directorios:", "a": "Options -Indexes" },
        { "q": "Comando para verificar módulos PHP instalados:", "a": "php -m" },
        { "q": "¿Cómo se llama el inicio de sesión único?", "a": "SSO (Single Sign-On)" }
      ]
    }
  ],
  "ingles": [
    {
      "id": "ut1",
      "title": "UT1 · Inglés básico en el trabajo",
      "cards": [
        { "q": "Preposición con los días de la semana:", "a": "on (on Monday)" },
        { "q": "Preposición con las horas:", "a": "at (at 9 o'clock)" },
        { "q": "Modal de obligación:", "a": "must (You must wear safety shoes)" },
        { "q": "Modal para dar un consejo:", "a": "should (You should check the document)" },
        { "q": "Despedida formal de un email:", "a": "Best regards, / Kind regards," },
        { "q": "Saludo formal si sabes el nombre:", "a": "Dear Mr. Johnson," },
        { "q": "¿Qué significa «attached» en un email?", "a": "Que va un documento adjunto" },
        { "q": "Petición educada:", "a": "Could you send me the report, please?" },
        { "q": "Ofrecer ayuda de forma formal:", "a": "Shall I help you with…?" },
        { "q": "¿Qué es «hands-on experience»?", "a": "Experiencia práctica" },
        { "q": "«I look forward to your reply» significa…", "a": "Espero tu respuesta pronto" },
        { "q": "Demostrativo para cosas cercanas en plural:", "a": "these (These files are ready)" },
        { "q": "Cuantificador con contables en plural:", "a": "many (many reports)" }
      ]
    },
    {
      "id": "ut2",
      "title": "UT2 · Informes, emails y Past Simple",
      "cards": [
        { "q": "Pedir que repitan algo de forma educada:", "a": "Could you please repeat that?" },
        { "q": "«Dear Sir or Madam» indica…", "a": "Un saludo formal (no sabes el nombre)" },
        { "q": "Tiempo verbal de «They repaired the machine»:", "a": "Past Simple" },
        { "q": "Pasado de «send»:", "a": "sent" },
        { "q": "¿Qué es «scanning» al leer?", "a": "Buscar información concreta" },
        { "q": "¿Qué es un «shift»?", "a": "El turno de trabajo" },
        { "q": "¿Qué es una «delivery»?", "a": "La entrega o llegada de mercancía" },
        { "q": "Documento para registrar un incidente:", "a": "Report (informe)" },
        { "q": "Tipo de palabra «Finally» en una instrucción:", "a": "Conector de secuencia" },
        { "q": "Estructura de un email corto de trabajo:", "a": "Greeting → Message → Closing" },
        { "q": "Qué incluye cada entrada de un glosario:", "a": "Palabra, significado y ejemplo" },
        { "q": "Marcador de tiempo del Past Simple:", "a": "ago / yesterday / last Monday" }
      ]
    },
    {
      "id": "ut3",
      "title": "UT3 · Entrevistas, pasiva y registro formal",
      "cards": [
        { "q": "Pasiva en Present Perfect:", "a": "has/have been + participio (The product has been delivered)" },
        { "q": "Pasiva en presente:", "a": "is/are + participio (The report is submitted every Friday)" },
        { "q": "Present Perfect para experiencia:", "a": "I've worked here for two years" },
        { "q": "Present Continuous (acción en curso):", "a": "I'm updating the inventory now" },
        { "q": "Petición con «Would you mind…?»:", "a": "Would you mind + -ing (explaining it again?)" },
        { "q": "Ofrecer algo con educación:", "a": "Would you like a cup of coffee?" },
        { "q": "Mostrar desacuerdo con educación:", "a": "I get your point, but I have a different opinion." },
        { "q": "Mostrar disposición a ayudar:", "a": "I'd be happy to assist you." },
        { "q": "Pedir permiso con educación:", "a": "Could I leave a bit earlier today?" },
        { "q": "Conector de contraste:", "a": "However" },
        { "q": "Conectores para ordenar pasos:", "a": "First…, Then…, Finally…" },
        { "q": "Abrir una reunión formal:", "a": "Good morning, thank you all for coming." },
        { "q": "Cerrar una llamada profesional:", "a": "Thank you for your time. Have a nice day." }
      ]
    },
    {
      "id": "ut4",
      "title": "UT4 · Escritura formal y documentos",
      "cards": [
        { "q": "Sinónimo formal de «a lot of»:", "a": "Numerous" },
        { "q": "Sinónimo formal de «help»:", "a": "Assist" },
        { "q": "Petición formal por email:", "a": "I would appreciate it if you could…" },
        { "q": "Frase formal para empezar un mensaje:", "a": "I hope this message finds you well." },
        { "q": "Conector de consecuencia:", "a": "Therefore" },
        { "q": "Estructura de un email profesional:", "a": "Greeting → Purpose → Details → Closing → Signature" },
        { "q": "Orden de un albarán (delivery note):", "a": "Date → Client → Products → Comments → Signature" },
        { "q": "Disculpa formal por escrito:", "a": "I apologise for the delay." },
        { "q": "Present Perfect en un informe:", "a": "We have completed the safety inspection." },
        { "q": "Pronombre posesivo (no adjetivo):", "a": "theirs / mine / yours (These folders are theirs)" },
        { "q": "Demostrativo singular cercano:", "a": "this (This report is urgent)" },
        { "q": "Ortografía correcta: recieved o received?", "a": "received" }
      ]
    },
    {
      "id": "ut5",
      "title": "UT5 · Aprendizaje autónomo y futuro",
      "cards": [
        { "q": "Primer condicional:", "a": "If + presente, will + verbo (If you practise, you will improve)" },
        { "q": "Primer condicional negativo:", "a": "If we don't focus, we won't finish" },
        { "q": "Verbo + -ing tras «suggest / avoid / recommend»:", "a": "suggested watching, avoided reading, recommend using" },
        { "q": "Verbo + to tras «decide»:", "a": "decided to join" },
        { "q": "«going to» para planes:", "a": "I'm going to start a course next week" },
        { "q": "«going to» para predicciones con pruebas:", "a": "Look at those clouds! It's going to rain" },
        { "q": "Modal de posibilidad o capacidad:", "a": "can (You can use this planner)" },
        { "q": "Adverbio de frecuencia antes del verbo:", "a": "I usually review my notes" },
        { "q": "Sufijo para formar sustantivos (manage → …):", "a": "-ment (management)" },
        { "q": "Tercera persona del presente simple:", "a": "organises, practises (+ -s/-es)" },
        { "q": "Adjetivo para una herramienta fiable:", "a": "reliable" },
        { "q": "Instrucciones fáciles de seguir son…", "a": "clear" }
      ]
    },
    {
      "id": "ut6",
      "title": "UT6 · Cartas formales y voz pasiva",
      "cards": [
        { "q": "Pasiva en pasado:", "a": "was/were + participio (The package was delivered)" },
        { "q": "¿Por qué se usa la pasiva en informes y reclamaciones?", "a": "Pone el foco en la acción, no en quién la hizo" },
        { "q": "Despedida tras «Dear Sir or Madam»:", "a": "Yours faithfully," },
        { "q": "Despedida si sabes el nombre (Dear Mr. Smith):", "a": "Yours sincerely," },
        { "q": "¿Por qué evitar contracciones (I'm, don't) en una carta formal?", "a": "Porque son informales" },
        { "q": "Inicio de una carta de solicitud:", "a": "I am writing to apply for the position of…" },
        { "q": "Pedir una entrevista con educación:", "a": "I would be grateful if you could consider me for an interview." },
        { "q": "Present Perfect con «since»:", "a": "I have lived here since I was a child" },
        { "q": "«will» para decisiones del momento y promesas:", "a": "I'll carry it for you / I promise I will help you" },
        { "q": "«going to» para planes ya decididos:", "a": "We are going to visit my grandparents" },
        { "q": "Presente simple para rutinas:", "a": "She goes to the hospital every Monday" },
        { "q": "Petición formal en una reclamación:", "a": "A refund or replacement is expected as soon as possible." }
      ]
    }
  ],
  "sad": [
    {
      "id": "ut1",
      "title": "UT1 · Fundamentos de la seguridad",
      "cards": [
        { "q": "¿Qué es la tríada CID?", "a": "Confidencialidad, Integridad y Disponibilidad" },
        { "q": "Principio que da solo los permisos necesarios:", "a": "Mínimo privilegio" },
        { "q": "Ley española que adapta el RGPD:", "a": "LOPDGDD (Ley Orgánica 3/2018)" },
        { "q": "¿Qué es el RTO?", "a": "Tiempo máximo aceptable para recuperar el servicio tras un incidente" },
        { "q": "Primera fase del análisis forense:", "a": "Preparación" },
        { "q": "¿Qué es la cadena de custodia?", "a": "Registro que garantiza la trazabilidad e integridad de las evidencias" },
        { "q": "Regla de copias de seguridad recomendada:", "a": "3-2-1: 3 copias, 2 soportes, 1 fuera de la sede" },
        { "q": "Ejemplo de vulnerabilidad física:", "a": "No tener SAI en el CPD" },
        { "q": "Criptografía con una sola clave compartida:", "a": "Simétrica (AES)" },
        { "q": "Criptografía con par de claves pública/privada:", "a": "Asimétrica (RSA, ECC)" },
        { "q": "Algoritmo recomendado para guardar contraseñas:", "a": "Argon2id" },
        { "q": "Política de contraseñas actual recomendada:", "a": "Mínimo 12 caracteres y prohibir contraseñas filtradas" },
        { "q": "¿Qué es la MFA?", "a": "Autenticación con varios factores distintos (sabes, tienes, eres)" },
        { "q": "Principio que hace válida una evidencia en un juicio:", "a": "La cadena de custodia" },
        { "q": "Hash obsoleto por colisiones y hash recomendado:", "a": "MD5 está obsoleto; se usa SHA-256" },
        { "q": "Orden de volatilidad (RFC 3227):", "a": "Registros CPU → RAM → disco → backups (lo más volátil primero)" },
        { "q": "Artefacto de Windows con evidencias de ejecución de programas:", "a": "Prefetch" },
        { "q": "Herramienta gráfica de análisis forense de discos:", "a": "Autopsy" },
        { "q": "Técnica para ordenar y correlacionar eventos en forense:", "a": "El análisis de línea de tiempo (timeline)" },
        { "q": "Regla de oro al analizar una imagen forense:", "a": "Trabajar sobre copias verificadas por hash, nunca sobre el original" },
        { "q": "Objetivo del análisis forense digital:", "a": "Reconstruir los hechos con rigor técnico y validez como prueba" },
        { "q": "Backups resistentes al ransomware:", "a": "Inmutables y aislados (offline)" }
      ]
    },
    {
      "id": "ut2",
      "title": "UT2 · Amenazas y malware",
      "cards": [
        { "q": "Malware que se replica solo por la red:", "a": "Gusano (worm)" },
        { "q": "Malware que se hace pasar por legítimo y abre puertas traseras:", "a": "Troyano" },
        { "q": "Malware que cifra datos y pide rescate:", "a": "Ransomware" },
        { "q": "Ataque que se ejecuta en memoria sin dejar archivos:", "a": "Fileless" },
        { "q": "Fases de un ataque (kill chain simplificada):", "a": "Reconocimiento, entrega, explotación, persistencia, C2 y acciones finales" },
        { "q": "Entorno aislado para ejecutar y analizar malware:", "a": "Sandbox" },
        { "q": "Herramienta para ver la persistencia en Windows:", "a": "Sysinternals Autoruns" },
        { "q": "Listar procesos en Linux:", "a": "ps aux" },
        { "q": "Ver conexiones TCP en PowerShell:", "a": "Get-NetTCPConnection" },
        { "q": "Detener un servicio con systemd:", "a": "systemctl stop <servicio>" },
        { "q": "Mejora de WPA3 frente a WPA2:", "a": "Autenticación SAE, resistente a ataques de diccionario" },
        { "q": "¿Qué es un rogue AP?", "a": "Punto de acceso wifi malicioso no autorizado" },
        { "q": "Diferencia entre HIDS y NIDS:", "a": "HIDS vigila un equipo; NIDS vigila el tráfico de red" },
        { "q": "¿Para qué sirve la correlación en un SIEM?", "a": "Relacionar eventos, reducir falsos positivos y detectar mejor" },
        { "q": "Herramienta de Linux para imágenes forenses bit a bit:", "a": "dd / dcfldd" },
        { "q": "Comando de Linux para el hash SHA-256:", "a": "sha256sum" },
        { "q": "Herramienta para analizar volcados de memoria RAM:", "a": "Volatility" },
        { "q": "¿Qué es un PCAP?", "a": "Un archivo con tráfico de red capturado (Wireshark, tcpdump)" },
        { "q": "Ejemplo de acción de contención:", "a": "Aislar de la red el equipo infectado" },
        { "q": "¿Qué es un IoC?", "a": "Una evidencia técnica de posible intrusión (hash, IP, dominio…)" },
        { "q": "Fases de respuesta a incidentes (NIST):", "a": "Preparación → detección y análisis → contención, erradicación y recuperación → lecciones aprendidas" }
      ]
    },
    {
      "id": "ut3",
      "title": "UT3 · Seguridad en redes y acceso remoto",
      "cards": [
        { "q": "Zona para los servicios expuestos a Internet:", "a": "DMZ" },
        { "q": "Protocolo seguro de acceso remoto:", "a": "SSH (puerto 22)" },
        { "q": "Transferencia de archivos segura basada en SSH:", "a": "SFTP" },
        { "q": "VPN moderna, simple y rápida:", "a": "WireGuard" },
        { "q": "Cifrado que usa WireGuard:", "a": "ChaCha20-Poly1305" },
        { "q": "VPN más usada para unir sedes (site-to-site):", "a": "IPsec" },
        { "q": "Protocolo AAA usado con VPN:", "a": "RADIUS" },
        { "q": "Mecanismo que obliga al navegador a usar HTTPS:", "a": "HSTS" },
        { "q": "Ataque que falsifica las respuestas ARP:", "a": "ARP spoofing" },
        { "q": "Control que impide movimientos laterales:", "a": "ACLs entre segmentos" },
        { "q": "Comprobar el certificado de un servidor remoto:", "a": "openssl s_client -connect host:443" },
        { "q": "¿Qué es un bastion host?", "a": "Punto único y endurecido para el acceso administrativo" },
        { "q": "Buena práctica en SSH:", "a": "Desactivar el login por contraseña (usar claves) y el login de root" },
        { "q": "Sistema que da credenciales temporales para accesos críticos:", "a": "PAM (Privileged Access Management)" },
        { "q": "Split tunneling frente a full tunneling:", "a": "Split: solo el tráfico corporativo va por la VPN; full: todo" }
      ]
    },
    {
      "id": "ut4",
      "title": "UT4 · Cortafuegos",
      "cards": [
        { "q": "Función de un cortafuegos:", "a": "Controlar el tráfico entre zonas con distinto nivel de confianza" },
        { "q": "Principio básico de una política de firewall:", "a": "Deny-by-default (denegar todo salvo lo permitido)" },
        { "q": "¿Qué significa NGFW?", "a": "Next Generation Firewall" },
        { "q": "¿Qué añade un NGFW?", "a": "Control de aplicaciones e identidad (y normalmente IPS)" },
        { "q": "Firewall que protege un solo equipo:", "a": "Firewall de host" },
        { "q": "¿Qué es un WAF?", "a": "Firewall de aplicaciones web: frena SQLi, XSS…" },
        { "q": "¿Qué analiza el filtrado de paquetes?", "a": "Cabeceras: IPs, puertos y protocolo" },
        { "q": "Ventaja del filtrado stateful:", "a": "Mantiene el estado de las conexiones" },
        { "q": "Inspección que reconoce aplicaciones en cualquier puerto:", "a": "DPI (capa de aplicación)" },
        { "q": "¿Para qué controlar el tráfico saliente?", "a": "Evitar la exfiltración de datos y la comunicación con servidores C2" },
        { "q": "¿Qué es el shadowing de reglas?", "a": "Una regla anterior tapa a otra, que nunca se aplica" },
        { "q": "Interfaz sencilla de firewall en Linux:", "a": "UFW" },
        { "q": "Firewall de código abierto con interfaz web (DMZ, VPN):", "a": "pfSense" },
        { "q": "Mantenimiento de un firewall:", "a": "Revisar reglas, aplicar parches y probar backups" }
      ]
    },
    {
      "id": "ut5",
      "title": "UT5 · Servidores proxy",
      "cards": [
        { "q": "Función de un proxy:", "a": "Hacer de intermediario entre clientes y servidores" },
        { "q": "Ventaja de la caché:", "a": "Menos ancho de banda y menos latencia" },
        { "q": "Cabecera con la IP original del cliente:", "a": "X-Forwarded-For" },
        { "q": "Proxy que hay que configurar en el cliente:", "a": "Directo o explícito (forward)" },
        { "q": "Proxy que no necesita configurar el cliente:", "a": "Transparente (redirigido con NAT)" },
        { "q": "Limitación del proxy transparente:", "a": "Dificultades con HTTPS cifrado" },
        { "q": "Proxy delante de los servidores que los publica y protege:", "a": "Proxy inverso" },
        { "q": "Software clásico de proxy-caché:", "a": "Squid" },
        { "q": "Software destacado como proxy inverso:", "a": "Nginx" },
        { "q": "Parámetro de Squid para el puerto (3128):", "a": "http_port" },
        { "q": "Log que se revisa primero en Squid:", "a": "access.log" },
        { "q": "Probar una URL a través del proxy:", "a": "curl -x http://proxy:3128 URL" },
        { "q": "Porcentaje de peticiones servidas desde la caché:", "a": "Hit ratio" },
        { "q": "¿Qué es SSO?", "a": "Single Sign-On: un solo inicio de sesión" },
        { "q": "Proxy directo frente a proxy inverso:", "a": "Directo: clientes que salen a Internet; inverso: publica servidores internos" }
      ]
    },
    {
      "id": "ut6",
      "title": "UT6 · Alta disponibilidad",
      "cards": [
        { "q": "Cómo se mide la disponibilidad:", "a": "% de tiempo operativo sobre el total (uptime)" },
        { "q": "¿Qué es la tolerancia a fallos?", "a": "Seguir funcionando aunque falle una parte" },
        { "q": "¿Qué es un SLA?", "a": "Acuerdo de nivel de servicio entre proveedor y cliente" },
        { "q": "Disponibilidad para multirregión con failover:", "a": "99,999 % (cinco nueves)" },
        { "q": "RAID de espejo:", "a": "RAID 1" },
        { "q": "Varios enlaces juntos para no perder conexión:", "a": "LACP / agregación de enlaces" },
        { "q": "Mover una VM encendida a otro host:", "a": "Live Migration (migración en caliente)" },
        { "q": "Clúster activo/pasivo:", "a": "Un nodo trabaja y otro espera para tomar el relevo" },
        { "q": "Señal que detecta la caída de un nodo:", "a": "Heartbeat" },
        { "q": "¿Para qué sirve el fencing o STONITH?", "a": "Aislar el nodo defectuoso para evitar corrupción (split-brain)" },
        { "q": "Balanceo por turnos:", "a": "Round Robin" },
        { "q": "Balanceador L4/L7 con health checks:", "a": "HAProxy" },
        { "q": "Almacenamiento para bases de datos críticas:", "a": "SAN" },
        { "q": "Escalar añadiendo más instancias:", "a": "Escalado horizontal" },
        { "q": "Objetivo de la alta disponibilidad:", "a": "Minimizar las interrupciones y mantener el servicio" },
        { "q": "¿Qué es un SPOF?", "a": "Single Point of Failure: un punto cuyo fallo tumba todo el servicio" },
        { "q": "Failover y failback:", "a": "Failover pasa al respaldo; failback vuelve al nodo principal" },
        { "q": "Caída máxima al año con 99,9 % / 99,99 % / 99,999 %:", "a": "≈ 8,8 h / ≈ 53 min / ≈ 5 min" },
        { "q": "Tecnología que reparte peticiones entre servidores:", "a": "El balanceador de carga" },
        { "q": "RAID 5:", "a": "Paridad distribuida; aguanta el fallo de un disco (mínimo 3 discos)" },
        { "q": "¿Qué es el split-brain?", "a": "Dos nodos de un clúster creen ser el principal a la vez" },
        { "q": "¿Qué es STONITH (fencing)?", "a": "Aislar o apagar el nodo defectuoso para que no corrompa datos" },
        { "q": "Protocolo para compartir una IP virtual entre equipos:", "a": "VRRP (en Linux, con Keepalived)" },
        { "q": "Activo-activo frente a activo-pasivo:", "a": "En activo-activo todos los nodos atienden carga; en activo-pasivo uno espera" },
        { "q": "Software de clúster HA en Linux:", "a": "Pacemaker + Corosync" },
        { "q": "Migrar una VM encendida a otro host:", "a": "Live Migration (vMotion en VMware)" },
        { "q": "Almacenamiento compartido de un clúster:", "a": "SAN o NAS" },
        { "q": "¿Qué es un health check?", "a": "Una comprobación periódica de que la aplicación responde bien" },
        { "q": "Estrategia ante un desastre que afecta a todo un sitio:", "a": "Disaster Recovery multi-sitio (otra región)" },
        { "q": "Cómo se valida un sistema de alta disponibilidad:", "a": "Con simulacros periódicos de fallo" }
      ]
    },
    {
      "id": "ut7",
      "title": "UT7 · Normativa y protección de datos",
      "cards": [
        { "q": "Norma europea de protección de datos:", "a": "RGPD" },
        { "q": "Principio de responsabilidad proactiva:", "a": "Accountability: demostrar que se cumple" },
        { "q": "Plazo para notificar una brecha a la autoridad:", "a": "72 horas" },
        { "q": "Formato para la portabilidad de datos:", "a": "Estructurado y legible por máquina (JSON, CSV)" },
        { "q": "Control de acceso por roles:", "a": "RBAC" },
        { "q": "Control de acceso por atributos de contexto:", "a": "ABAC" },
        { "q": "Quién decide los fines y medios del tratamiento:", "a": "Responsable del tratamiento" },
        { "q": "Función del DPD (DPO):", "a": "Asesorar y supervisar el cumplimiento normativo" },
        { "q": "Documento entre responsable y encargado:", "a": "Contrato de encargo del tratamiento" },
        { "q": "Ley de servicios de Internet en España:", "a": "LSSI" },
        { "q": "Requisito para instalar cookies no necesarias:", "a": "Consentimiento informado" },
        { "q": "¿Qué es un SGSI?", "a": "Sistema de Gestión de Seguridad de la Información (ISO 27001)" },
        { "q": "Ciclo de mejora continua de ISO 27001:", "a": "PDCA: Plan, Do, Check, Act" },
        { "q": "Fase PDCA de verificar la eficacia:", "a": "Check" }
      ]
    }
  ],
  "ipe2": [
    {
      "id": "ut1",
      "title": "UT1 · Búsqueda de empleo y CV",
      "cards": [
        { "q": "CV que ordena la trayectoria por fechas:", "a": "Cronológico" },
        { "q": "CV que agrupa competencias por bloques:", "a": "Funcional" },
        { "q": "¿Para qué sirve el método STAR?", "a": "Responder preguntas situacionales: Situación, Tarea, Acción, Resultado" },
        { "q": "Entrevista que pregunta cómo actuaste en el pasado:", "a": "Entrevista por competencias" },
        { "q": "Objetivo de una dinámica de grupo:", "a": "Evaluar habilidades sociales y trabajo en equipo" },
        { "q": "Red profesional para hacer contactos:", "a": "LinkedIn" },
        { "q": "¿Qué es un yacimiento de empleo?", "a": "Un área con gran demanda potencial de empleo" },
        { "q": "Fuente de empleo del sector público:", "a": "SEPE" },
        { "q": "Estructura de una carta de presentación:", "a": "Introducción, cuerpo y cierre" },
        { "q": "Clave de la carta de presentación:", "a": "Adaptarla al puesto y a la empresa" },
        { "q": "Objetivo del videocurrículum:", "a": "Mostrar tus habilidades comunicativas y tu actitud" },
        { "q": "¿Qué es la reputación digital?", "a": "La imagen profesional que proyectas online" },
        { "q": "Documento que demuestra tus trabajos y habilidades:", "a": "Portfolio digital" }
      ]
    },
    {
      "id": "ut2",
      "title": "UT2 · Competencias personales y trabajo en equipo",
      "cards": [
        { "q": "¿Qué son las competencias personales?", "a": "Capacidades de autoconocimiento y autorregulación" },
        { "q": "¿Qué es la empatía en el trabajo?", "a": "Comprender y respetar las emociones de los demás" },
        { "q": "¿Qué es el liderazgo distribuido?", "a": "El liderazgo se comparte entre los miembros del grupo" },
        { "q": "Fases del modelo de Tuckman:", "a": "Formación, conflicto, normalización y desempeño" },
        { "q": "Ejemplo de comunicación no verbal:", "a": "Gestos y posturas corporales" },
        { "q": "Herramienta de planificación visual:", "a": "Mapa mental" },
        { "q": "¿Qué es autorregularse en un equipo?", "a": "Revisar y adaptar tu propio comportamiento" },
        { "q": "Decisión compartida por todos:", "a": "Consenso" },
        { "q": "¿Qué permite la coevaluación?", "a": "Valorar de forma constructiva el desempeño del grupo" },
        { "q": "Competencia social clave:", "a": "Asertividad" },
        { "q": "Canal de comunicación profesional digital:", "a": "Correo electrónico claro y estructurado" },
        { "q": "¿Cómo se identifica un rol espontáneo?", "a": "Observando las conductas reales" },
        { "q": "¿Qué permite programar bien el trabajo?", "a": "Prever dificultades y asignar recursos" }
      ]
    },
    {
      "id": "ut3",
      "title": "UT3 · Inteligencia emocional y gestión del tiempo",
      "cards": [
        { "q": "¿Qué es la inteligencia emocional?", "a": "Reconocer, comprender y regular las emociones propias y ajenas" },
        { "q": "¿Qué es el autoconocimiento emocional?", "a": "Identificar tus emociones y cómo influyen en tus decisiones" },
        { "q": "Técnica de autorregulación:", "a": "Respirar o hacer una pausa antes de reaccionar" },
        { "q": "¿Qué es validar una emoción?", "a": "Aceptarla sin juzgarla ni negarla" },
        { "q": "Matriz que clasifica por urgencia e importancia:", "a": "Matriz de Eisenhower" },
        { "q": "¿Qué es el método Ivy Lee?", "a": "Lista de 6 tareas diarias ordenadas por prioridad" },
        { "q": "Primer paso de la planificación:", "a": "Definir objetivos concretos y alcanzables" },
        { "q": "¿Qué es el estrés profesional?", "a": "Respuesta natural ante exigencias que se perciben como amenaza" },
        { "q": "Técnica contra el estrés:", "a": "Planificar de forma realista y hacer pausas activas" },
        { "q": "¿Qué es la resiliencia?", "a": "Superar las dificultades y aprender de ellas" },
        { "q": "¿Qué es el clima laboral?", "a": "La percepción compartida del entorno de trabajo" },
        { "q": "¿Qué es la cohesión grupal?", "a": "Sentimiento de pertenencia y apoyo mutuo" },
        { "q": "Ambiente de trabajo saludable:", "a": "Funciones claras, equidad y reconocimiento del esfuerzo" }
      ]
    },
    {
      "id": "ut4",
      "title": "UT4 · Emprendimiento e innovación",
      "cards": [
        { "q": "¿Qué es emprender con propósito?", "a": "Buscar un impacto social o ambiental positivo" },
        { "q": "¿Qué es el emprendimiento social?", "a": "Resolver un problema social emprendiendo" },
        { "q": "¿Qué es el intraemprendimiento?", "a": "Proponer mejoras desde dentro de una organización" },
        { "q": "¿Qué es la innovación de producto?", "a": "Mejorar las características de un bien o servicio" },
        { "q": "Innovación en la gestión interna:", "a": "Innovación organizativa" },
        { "q": "Innovación simple y barata:", "a": "Innovación frugal" },
        { "q": "¿Qué es la cultura emprendedora?", "a": "Actitudes y valores que impulsan la iniciativa personal" },
        { "q": "Valor clave del emprendimiento ético:", "a": "Responsabilidad" },
        { "q": "Actitud que fomenta la innovación:", "a": "Proactividad" },
        { "q": "¿Qué es el empoderamiento personal?", "a": "Decidir con autonomía y confianza" },
        { "q": "¿Qué son los ODS?", "a": "Objetivos de Desarrollo Sostenible (ONU, Agenda 2030)" },
        { "q": "¿Qué es el Business Model Canvas?", "a": "Herramienta visual para organizar una idea de negocio" },
        { "q": "Recurso público que ayuda a emprender:", "a": "Vivero de empresas" }
      ]
    },
    {
      "id": "ut5",
      "title": "UT5 · Oportunidades y modelo de negocio",
      "cards": [
        { "q": "Primer paso para detectar oportunidades:", "a": "Analizar el entorno y los problemas reales" },
        { "q": "Metodología que parte del problema:", "a": "Design Thinking" },
        { "q": "Fases del Design Thinking:", "a": "Empatizar, definir, idear, prototipar y testear" },
        { "q": "Técnica que sigue la experiencia del usuario paso a paso:", "a": "User Journey Map" },
        { "q": "Qué hacer antes de ofrecer soluciones:", "a": "Entrevistas de problema" },
        { "q": "Observación participando en la experiencia:", "a": "Observación participante" },
        { "q": "Generar muchas ideas en poco tiempo:", "a": "Fluidez" },
        { "q": "Técnica de modificar, combinar o eliminar elementos:", "a": "SCAMPER" },
        { "q": "Regla del brainstorming:", "a": "Muchas ideas sin juzgar" },
        { "q": "Seleccionar ideas por impacto y facilidad:", "a": "Matriz impacto-esfuerzo" },
        { "q": "¿Qué describe el modelo de negocio?", "a": "Cómo se crea, entrega y captura valor" },
        { "q": "Bloque del Canvas con el problema que se resuelve:", "a": "Propuesta de valor" },
        { "q": "Ciclo construir–medir–aprender:", "a": "Lean Startup" },
        { "q": "¿Qué es el MVP?", "a": "Producto mínimo viable: prototipo para validar la idea" }
      ]
    },
    {
      "id": "ut6",
      "title": "UT6 · Proyecto ecosocial y plan de acción",
      "cards": [
        { "q": "Analizar antes los efectos de un proyecto:", "a": "Evaluación de impacto ex ante" },
        { "q": "Lo que NO es un principio de la innovación responsable:", "a": "Rentabilidad máxima" },
        { "q": "¿Qué es un proyecto ecosocial?", "a": "Resuelve problemas sociales o ambientales de forma sostenible" },
        { "q": "¿Qué incluye un plan de acción?", "a": "Actividades, responsables e indicadores" },
        { "q": "¿Qué es la misión?", "a": "El propósito esencial del proyecto" },
        { "q": "¿Qué es la visión?", "a": "La transformación futura deseada" },
        { "q": "¿Qué significa SMART?", "a": "Específico, Medible, Alcanzable, Relevante y con Tiempo definido" },
        { "q": "Ejemplo de objetivo SMART:", "a": "Formar a 60 jóvenes en un año" },
        { "q": "¿Qué es el punto de equilibrio (break-even)?", "a": "El momento en que los ingresos igualan a los costes" },
        { "q": "Plataforma de financiación colectiva:", "a": "Verkami (crowdfunding)" },
        { "q": "Indicador de impacto ambiental:", "a": "Kilos de residuos evitados" },
        { "q": "¿Para qué sirve el estudio de la competencia?", "a": "Detectar ventajas competitivas y oportunidades" },
        { "q": "Objetivo de un pitch:", "a": "Captar la atención de personas clave" }
      ]
    }
  ],
  "fdh": [
    {
      "id": "ut1",
      "title": "UT1 · Arquitectura básica del PC y periféricos",
      "cards": [
        { "q": "Arquitectura con un único bus para instrucciones y datos:", "a": "Von Neumann" },
        { "q": "Arquitectura con buses separados para instrucciones y datos:", "a": "Harvard" },
        { "q": "¿Qué hace la ALU?", "a": "Las operaciones matemáticas y lógicas de la CPU" },
        { "q": "¿Qué hace la Unidad de Control?", "a": "Interpreta las instrucciones y dirige al resto de componentes" },
        { "q": "Diferencia entre RAM y ROM:", "a": "La RAM es volátil (se borra al apagar); la ROM conserva el firmware" },
        { "q": "¿Qué es un SSHD?", "a": "Un disco híbrido: HDD con memoria flash" },
        { "q": "Ventaja de UEFI frente a BIOS:", "a": "Admite Secure Boot y arranque desde discos de más de 2 TB" },
        { "q": "¿Qué es el POST?", "a": "La prueba inicial del hardware al encender" },
        { "q": "¿Qué guarda la CMOS?", "a": "La configuración de la BIOS" },
        { "q": "Los tres buses del sistema:", "a": "Datos, direcciones y control" },
        { "q": "Conector de los discos duros tradicionales:", "a": "SATA" },
        { "q": "Conector compacto de los SSD NVMe:", "a": "M.2" },
        { "q": "Ejemplo de periférico mixto (entrada y salida):", "a": "Pantalla táctil" },
        { "q": "¿HDMI o DisplayPort?", "a": "HDMI en teles y consolas; DisplayPort en entornos profesionales y multimonitor" },
        { "q": "Tecnología de los pagos contactless:", "a": "NFC" }
      ]
    },
    {
      "id": "ut2",
      "title": "UT2 · Montaje, herramientas y diagnóstico",
      "cards": [
        { "q": "¿Qué es la ESD?", "a": "La descarga electrostática, que puede dañar los componentes" },
        { "q": "Elemento que se conecta a tierra común para reducir la ESD:", "a": "Tapete ESD" },
        { "q": "¿Con qué se comprueba la pulsera ESD?", "a": "Con un tester de continuidad" },
        { "q": "¿Con qué se limpia la CPU antes de poner pasta térmica?", "a": "Alcohol isopropílico 99%" },
        { "q": "Herramienta que mide los voltajes de la fuente sin cargar el sistema:", "a": "PSU tester" },
        { "q": "¿Para qué sirve BIOS Flashback?", "a": "Para actualizar la BIOS aunque la placa no reconozca la CPU" },
        { "q": "¿Cómo se coloca una CPU en un socket LGA?", "a": "Alineando la marca triangular y sin forzar" },
        { "q": "Ranuras habituales para dual-channel:", "a": "A2 y B2" },
        { "q": "¿Qué es un bench test?", "a": "Probar la placa con lo mínimo antes de montarla en el chasis" },
        { "q": "Certificación mínima aconsejable de la fuente en estaciones de trabajo:", "a": "80 Plus Gold" },
        { "q": "Comando de Linux que lista discos y particiones:", "a": "lsblk" },
        { "q": "Comando de Linux que muestra la CPU y sus flags:", "a": "lscpu" },
        { "q": "¿Qué mide fio y qué mide iperf3?", "a": "fio, el disco (I/O); iperf3, la red entre dos equipos" },
        { "q": "¿Qué es un runbook?", "a": "Un documento con los pasos para resolver incidencias" },
        { "q": "Humedad relativa recomendada para reducir la ESD:", "a": "Entre el 30 % y el 60 %" },
        { "q": "Patrón de apriete al fijar un disipador:", "a": "Cruzado (en diagonal y poco a poco)" },
        { "q": "Protocolo que aprovecha al máximo un SSD NVMe:", "a": "El propio NVMe (sobre PCIe), no AHCI" },
        { "q": "Opción de la BIOS necesaria para usar BitLocker:", "a": "TPM 2.0 activado" },
        { "q": "Herramienta de Linux para actualizar el firmware de forma segura:", "a": "fwupd (comando fwupdmgr)" }
      ]
    },
    {
      "id": "ut3",
      "title": "UT3 · Software",
      "cards": [
        { "q": "¿Qué es el software ofimático?", "a": "Procesadores de texto, hojas de cálculo y presentaciones" },
        { "q": "¿Qué permite el software libre?", "a": "Acceder al código, usarlo, modificarlo y distribuirlo" },
        { "q": "Función de un sistema operativo:", "a": "Gestionar el hardware, el software y los recursos del sistema" },
        { "q": "¿Qué es una aplicación portable?", "a": "La que funciona sin instalarse" },
        { "q": "Riesgo de borrar un programa sin desinstalarlo bien:", "a": "Quedan archivos residuales que pueden afectar al sistema" },
        { "q": "Licencia de pago y sin acceso al código fuente:", "a": "Propietaria" },
        { "q": "¿Para qué sirven las copias de seguridad?", "a": "Para recuperar los datos tras un fallo o pérdida" },
        { "q": "Gestor de paquetes de Debian y Ubuntu:", "a": "APT" },
        { "q": "¿Qué incluye un inventario de software?", "a": "Los programas instalados y sus licencias" },
        { "q": "¿Qué hace una utilidad de recuperación de datos?", "a": "Restaura archivos eliminados o dañados" },
        { "q": "Software de aplicación frente a software de sistema:", "a": "El de aplicación sirve al usuario; el de sistema gestiona el hardware" },
        { "q": "Riesgos de usar software sin licencia:", "a": "Problemas legales y de seguridad" },
        { "q": "¿Para qué sirven las herramientas de optimización?", "a": "Para mejorar el rendimiento y la estabilidad del equipo" },
        { "q": "Herramienta de seguridad básica en cualquier equipo:", "a": "El antivirus" },
        { "q": "Riesgo de una actualización mal gestionada:", "a": "Incompatibilidades y fallos en el sistema" },
        { "q": "Qué se revisa antes de instalar software en una empresa:", "a": "La compatibilidad y las licencias" },
        { "q": "¿Qué es el firmware?", "a": "El software grabado en el hardware que lo controla a bajo nivel (ej. BIOS/UEFI)" },
        { "q": "¿Para qué sirve la documentación técnica de un software?", "a": "Para facilitar la instalación, el uso y la resolución de problemas" }
      ]
    },
    {
      "id": "ut4",
      "title": "UT4 · Instalación, clonación y arranque de SO",
      "cards": [
        { "q": "¿Qué es una golden image?", "a": "Una imagen maestra para desplegar en muchos equipos" },
        { "q": "Ventaja principal de clonar:", "a": "Rapidez y equipos homogéneos" },
        { "q": "Herramienta que generaliza Windows antes de crear la imagen:", "a": "Sysprep" },
        { "q": "Particionado nativo de UEFI:", "a": "GPT" },
        { "q": "¿Qué hace Secure Boot?", "a": "Verifica las firmas digitales del arranque" },
        { "q": "Comando de Linux para grabar una ISO híbrida en un USB:", "a": "dd" },
        { "q": "Gestor de arranque habitual en Linux:", "a": "GRUB2" },
        { "q": "¿Qué es PXE?", "a": "El arranque de un equipo por red" },
        { "q": "¿Qué hace bcdboot?", "a": "Restaura los archivos de arranque de Windows" },
        { "q": "Utilidad de RAID por software en Linux:", "a": "mdadm" },
        { "q": "¿Cómo se comprueba que una imagen no está corrupta?", "a": "Comparando su hash (SHA256)" },
        { "q": "Instantáneas en Linux para clonar de forma consistente:", "a": "Snapshots de LVM o btrfs" },
        { "q": "¿Qué se limpia antes de capturar una imagen?", "a": "Los temporales y las credenciales" },
        { "q": "¿Cómo se valida una imagen antes del despliegue masivo?", "a": "Probándola en una máquina virtual o en hardware representativo" },
        { "q": "Comando de Windows que captura una imagen WIM:", "a": "DISM /Capture-Image" },
        { "q": "Herramienta de Linux que clona solo los bloques usados:", "a": "Partclone (dd copia todo el disco)" },
        { "q": "Herramienta de Linux para volúmenes lógicos:", "a": "LVM" },
        { "q": "Formato de imagen de Microsoft con varias imágenes y compresión:", "a": "WIM (Windows Imaging Format)" },
        { "q": "Comando de Windows para copias de seguridad del sistema:", "a": "wbadmin" }
      ]
    },
    {
      "id": "ut5",
      "title": "UT5 · Hardware empresarial y CPD",
      "cards": [
        { "q": "¿Qué hace la memoria ECC?", "a": "Detecta y corrige errores de memoria" },
        { "q": "¿Qué es hot-swap?", "a": "Cambiar componentes en caliente, sin apagar" },
        { "q": "¿Qué es un SLA?", "a": "Un acuerdo de nivel de servicio" },
        { "q": "Diferencia entre N+1 y 2N:", "a": "N+1 añade un elemento de reserva; 2N duplica toda la cadena" },
        { "q": "¿Qué es el PUE?", "a": "Power Usage Effectiveness: mide la eficiencia energética del CPD" },
        { "q": "¿Cómo se calcula el PUE?", "a": "Energía total del CPD ÷ energía de los equipos TI (ideal: cerca de 1)" },
        { "q": "UPS recomendada en CPD críticos:", "a": "Online, de doble conversión" },
        { "q": "¿Qué hace una PDU inteligente?", "a": "Reparte la corriente en el rack y mide el consumo por toma" },
        { "q": "Inventario open source con agentes:", "a": "GLPI + FusionInventory" },
        { "q": "¿Qué es hot aisle / cold aisle?", "a": "Organizar los racks en pasillos calientes y fríos" },
        { "q": "¿Qué es una CMDB?", "a": "La base de datos de activos, configuraciones y sus relaciones" },
        { "q": "Herramientas de Microsoft para inventario y despliegue:", "a": "SCCM / Intune" },
        { "q": "¿Qué se hace antes de poner en servicio un CPD?", "a": "Un inventario físico y lógico completo" },
        { "q": "Gestión remota de servidores Dell / HPE:", "a": "iDRAC (Dell) / iLO (HPE)" },
        { "q": "Organismo de las recomendaciones de temperatura y humedad del CPD:", "a": "ASHRAE (clases A1-A4)" },
        { "q": "¿Qué es un asset tag?", "a": "Una etiqueta física con un identificador único para inventariar el equipo" },
        { "q": "Protocolo para hablar con el BMC (ipmitool):", "a": "IPMI" },
        { "q": "Norma de seguridad de la información aplicable a un CPD:", "a": "ISO/IEC 27001" }
      ]
    },
    {
      "id": "ut6",
      "title": "UT6 · Prevención de riesgos, EPI y RAEE",
      "cards": [
        { "q": "¿Qué significa LOTO?", "a": "Lock-Out Tag-Out: bloquear y etiquetar la energía" },
        { "q": "¿Para qué sirve LOTO?", "a": "Para garantizar que no hay tensión antes de intervenir" },
        { "q": "Norma de los guantes dieléctricos:", "a": "EN 60903" },
        { "q": "Norma de las mascarillas FFP2/FFP3:", "a": "EN 149" },
        { "q": "Norma de los guantes contra productos químicos:", "a": "EN 374" },
        { "q": "Norma de gestión de seguridad y salud laboral:", "a": "ISO 45001" },
        { "q": "¿Qué incluye el registro de entrega de EPI?", "a": "Fecha, lote y firma del receptor" },
        { "q": "Mascarilla para limpiar un CPD con aspiradora HEPA:", "a": "FFP2 o FFP3" },
        { "q": "¿Qué tipo de residuo es un EPI contaminado?", "a": "Residuo especial" },
        { "q": "¿Qué significa RAEE?", "a": "Residuos de Aparatos Eléctricos y Electrónicos" },
        { "q": "Clear, Purge y Destroy:", "a": "Borrado lógico, borrado profundo y destrucción física" },
        { "q": "Método de borrado preferido en SSD/NVMe:", "a": "Purge" },
        { "q": "Primera S de las 5S (Clasificar):", "a": "Separar lo necesario de lo innecesario" },
        { "q": "¿Qué debe aportar un gestor RAEE?", "a": "Un certificado de destrucción o reciclado" },
        { "q": "Riesgo de manipular placas (PCB) sin protección:", "a": "Las descargas electrostáticas (ESD)" },
        { "q": "EPI para manipular baterías Li-ion dañadas:", "a": "Guantes químicos y pantalla facial" },
        { "q": "Documento que cruza probabilidad y severidad de los riesgos:", "a": "La matriz de riesgos" },
        { "q": "Norma de protección contra la ESD:", "a": "IEC 61340" },
        { "q": "Técnica de mejora continua de orden y limpieza:", "a": "Las 5S (clasificar, ordenar, limpiar, estandarizar y mantener)" }
      ]
    }
  ],
  "ssrs": [
    {
      "id": "ut1",
      "title": "UT1 · Fundamentos de ciberseguridad y riesgos",
      "cards": [
        { "q": "¿Qué significa «asumir brecha» en Zero Trust?", "a": "Trabajar como si el atacante ya estuviera dentro" },
        { "q": "Control que asegura la integridad de los datos:", "a": "Hash criptográfico" },
        { "q": "Ejemplo de ataque pasivo:", "a": "Sniffing (escuchar el tráfico)" },
        { "q": "¿Qué explota el phishing?", "a": "La urgencia o la autoridad para engañar a la víctima" },
        { "q": "Malware que cifra archivos y pide rescate:", "a": "Ransomware" },
        { "q": "Ataque que aprovechó SMBv1 sin parchear:", "a": "WannaCry (2017)" },
        { "q": "Fase del análisis de riesgos que busca activos y amenazas:", "a": "Identificación" },
        { "q": "Norma europea con privacidad desde el diseño:", "a": "RGPD" },
        { "q": "Norma de seguridad del sector público en España:", "a": "ENS (Esquema Nacional de Seguridad)" },
        { "q": "Ejemplo de control correctivo:", "a": "Backups verificados" },
        { "q": "¿Qué mitiga el password spraying?", "a": "MFA" },
        { "q": "Ejemplo de activo lógico:", "a": "Una base de datos" },
        { "q": "¿Qué hace un EDR?", "a": "Detecta comportamientos anómalos en los equipos" },
        { "q": "¿Con qué se detecta la MFA fatigue?", "a": "Con reglas en el SIEM" },
        { "q": "¿Qué significan las siglas CID?", "a": "Confidencialidad, Integridad y Disponibilidad" },
        { "q": "Control típico para proteger la disponibilidad:", "a": "Redundancia (por ejemplo N+1)" },
        { "q": "¿Qué es el spear-phishing?", "a": "Phishing con correos dirigidos y personalizados a una víctima concreta" },
        { "q": "Modelo que integra la seguridad desde el inicio del desarrollo (shift-left):", "a": "DevSecOps" },
        { "q": "Controles que limitan privilegios en cloud:", "a": "IAM (identidades y permisos) y PAM (cuentas privilegiadas)" },
        { "q": "CERT nacional para ciudadanos y empresas en España:", "a": "INCIBE-CERT (el sector público es CCN-CERT)" },
        { "q": "Marco de tácticas y técnicas de atacantes:", "a": "MITRE ATT&CK" },
        { "q": "SIEM frente a SOAR:", "a": "SIEM detecta y alerta; SOAR automatiza la respuesta" },
        { "q": "¿Qué es un playbook?", "a": "Un procedimiento paso a paso para responder a un tipo de incidente" },
        { "q": "MTTD y MTTR:", "a": "MTTD: tiempo medio de detección; MTTR: tiempo medio de respuesta" },
        { "q": "¿Qué es el threat hunting?", "a": "Buscar amenazas ocultas de forma proactiva, sin esperar alertas" },
        { "q": "¿Qué es un ejercicio tabletop?", "a": "Una simulación teórica de una crisis para entrenar decisiones" }
      ]
    },
    {
      "id": "ut2",
      "title": "UT2 · Seguridad física y lógica",
      "cards": [
        { "q": "¿Qué protege la seguridad física?", "a": "El hardware y las instalaciones" },
        { "q": "Ejemplo de seguridad física:", "a": "Control de accesos biométrico" },
        { "q": "Parámetros ambientales críticos de un CPD:", "a": "Temperatura y humedad" },
        { "q": "Extinción de incendios adecuada para equipos TIC:", "a": "Gases (FM-200, Novec 1230)" },
        { "q": "¿Qué es el hardening?", "a": "Configurar de forma segura para reducir vulnerabilidades" },
        { "q": "¿Quién publica los benchmarks de seguridad?", "a": "CIS (Center for Internet Security)" },
        { "q": "¿Qué es el principio de mínimos privilegios?", "a": "Dar solo los permisos necesarios" },
        { "q": "Marco de autenticación de Linux:", "a": "PAM" },
        { "q": "Cifrado de disco en Windows y en Linux:", "a": "BitLocker en Windows; LUKS en Linux" },
        { "q": "Algoritmo que usa LUKS habitualmente:", "a": "AES" },
        { "q": "Chip que guarda claves y ayuda al arranque íntegro:", "a": "TPM" },
        { "q": "Herramienta para desplegar parches de forma automática:", "a": "Ansible" },
        { "q": "Herramienta que recolecta y analiza logs:", "a": "Wazuh" },
        { "q": "Sistema de videovigilancia de las instalaciones:", "a": "CCTV (circuito cerrado de televisión)" },
        { "q": "¿Qué hace un SAI (UPS)?", "a": "Mantiene la energía con baterías durante un corte eléctrico" },
        { "q": "Riesgo de una mala refrigeración en un CPD:", "a": "Sobrecalentamiento de los equipos" },
        { "q": "¿Qué es la seguridad perimetral física?", "a": "Proteger los accesos exteriores al edificio (vallas, tornos, puertas)" },
        { "q": "Norma de seguridad de la información que incluye controles físicos:", "a": "ISO 27001" },
        { "q": "Cómo se protege físicamente un rack:", "a": "Con cerradura de llave o control electrónico" },
        { "q": "Principio de mínimo privilegio:", "a": "Dar a cada usuario solo los permisos que necesita" },
        { "q": "Técnica que protege los datos en reposo:", "a": "El cifrado (ej. BitLocker, LUKS)" },
        { "q": "Log de Linux para auditar accesos:", "a": "/var/log/auth.log" },
        { "q": "Práctica para reducir la superficie de ataque:", "a": "Deshabilitar los servicios innecesarios" },
        { "q": "Comando de Linux para ver los permisos de un archivo:", "a": "ls -l" },
        { "q": "Copia incremental frente a diferencial:", "a": "Incremental: cambios desde la última copia; diferencial: desde la última completa" },
        { "q": "¿Qué es la defensa en profundidad?", "a": "Combinar varias capas de seguridad física y lógica" }
      ]
    },
    {
      "id": "ut3",
      "title": "UT3 · Protección de servicios en red",
      "cards": [
        { "q": "¿Qué hace DNSSEC?", "a": "Firma las respuestas DNS para validarlas" },
        { "q": "¿Qué es Split-DNS?", "a": "Separar las consultas DNS internas y externas" },
        { "q": "¿Qué es la amplificación DNS?", "a": "Usar respuestas DNS grandes para saturar a una víctima" },
        { "q": "¿Qué hace HSTS?", "a": "Obliga al navegador a usar siempre HTTPS" },
        { "q": "Diferencia entre DKIM y SPF:", "a": "DKIM firma el correo; SPF indica qué servidores pueden enviarlo" },
        { "q": "Alternativa cifrada a FTP sobre SSH:", "a": "SFTP" },
        { "q": "En VoIP, ¿qué cifra TLS y qué cifra SRTP?", "a": "TLS, la señalización SIP; SRTP, la voz" },
        { "q": "¿Qué es el toll fraud?", "a": "Fraude con llamadas internacionales usando la VoIP de otro" },
        { "q": "Protocolo que automatiza los certificados TLS gratuitos:", "a": "ACME (Let’s Encrypt)" },
        { "q": "¿Qué es OCSP stapling?", "a": "El servidor incluye el estado del certificado en el handshake TLS" },
        { "q": "Diferencia entre SLI y SLA:", "a": "El SLI es la medida; el SLA es el acuerdo" },
        { "q": "¿Qué aportan SIEM y SOAR?", "a": "El SIEM correlaciona eventos; el SOAR orquesta la respuesta" },
        { "q": "¿Qué gestiona IAM?", "a": "Las identidades y los permisos de acceso" }
      ]
    },
    {
      "id": "ut4",
      "title": "UT4 · Seguridad web",
      "cards": [
        { "q": "¿Qué es una inyección?", "a": "Meter código a través de las entradas de usuario" },
        { "q": "¿Qué es XSS?", "a": "Ejecutar scripts en el navegador de otro usuario" },
        { "q": "¿Qué es XXE?", "a": "Abusar de documentos XML para leer archivos internos" },
        { "q": "¿Qué es CSRF?", "a": "Hacer que un usuario autenticado realice acciones sin querer" },
        { "q": "¿Qué es SSRF?", "a": "Hacer que el servidor acceda a recursos internos o externos" },
        { "q": "Herramienta de análisis estático de código:", "a": "SonarQube" },
        { "q": "Herramienta que analiza dependencias vulnerables:", "a": "OWASP Dependency-Check" },
        { "q": "¿Qué define la cabecera CSP?", "a": "Las fuentes de contenido permitidas" },
        { "q": "Cabecera contra el clickjacking:", "a": "X-Frame-Options" },
        { "q": "¿Qué hace HttpOnly en una cookie?", "a": "Impide leerla con JavaScript" },
        { "q": "¿Qué hace Secure en una cookie?", "a": "Hace que solo se envíe por HTTPS" },
        { "q": "¿Qué es un SBOM?", "a": "La lista de todas las dependencias de una aplicación" },
        { "q": "¿Para qué sirve ELK Stack?", "a": "Para centralizar y visualizar logs" },
        { "q": "Informe técnico frente a informe ejecutivo:", "a": "El técnico detalla hallazgos y soluciones; el ejecutivo resume para dirección" },
        { "q": "Función de un servidor web:", "a": "Recibir peticiones HTTP/HTTPS y devolver recursos" },
        { "q": "Protocolo web cifrado:", "a": "HTTPS (HTTP sobre TLS)" },
        { "q": "Ventaja de HTTP/2 y HTTP/3:", "a": "Multiplexación: varios recursos por una conexión y menos latencia" },
        { "q": "¿Qué es la inyección SQL?", "a": "Meter código SQL en entradas web para manipular la base de datos" },
        { "q": "Medida principal contra la inyección SQL:", "a": "Consultas parametrizadas (prepared statements)" },
        { "q": "Ranking de vulnerabilidades web más críticas:", "a": "OWASP Top 10" },
        { "q": "Atributos de cookie Secure / HttpOnly / SameSite:", "a": "Solo HTTPS / no accesible por JavaScript / ayuda contra CSRF" },
        { "q": "Cómo ocultar la versión del servidor web:", "a": "ServerTokens Prod (Apache) / server_tokens off (Nginx)" },
        { "q": "¿Qué hace un WAF?", "a": "Filtra peticiones HTTP maliciosas (SQLi, XSS) antes de que lleguen a la web" },
        { "q": "Log con las peticiones HTTP de Apache/Nginx:", "a": "access.log (los fallos van a error.log)" },
        { "q": "Herramienta de terminal para ver cabeceras HTTP:", "a": "curl (curl -I)" },
        { "q": "¿Qué es IDOR?", "a": "Acceder a recursos ajenos cambiando un identificador en la URL" },
        { "q": "Cómo limitar el daño si comprometen un servidor web:", "a": "Usuario sin privilegios y servidor en la DMZ" }
      ]
    },
    {
      "id": "ut5",
      "title": "UT5 · Redes cableadas, inalámbricas y comunicaciones",
      "cards": [
        { "q": "¿Para qué sirve una VLAN?", "a": "Para dividir una red física en redes lógicas" },
        { "q": "Seguridad Wi-Fi que usa SAE:", "a": "WPA3" },
        { "q": "¿Qué es Snort?", "a": "Un sistema que detecta y previene intrusiones (IDS/IPS)" },
        { "q": "¿Para qué sirve NetFlow?", "a": "Para exportar flujos de red y detectar anomalías" },
        { "q": "Propósito de una VPN:", "a": "Crear un túnel cifrado para comunicarse de forma segura" },
        { "q": "Versión de TLS recomendada:", "a": "TLS 1.3" },
        { "q": "¿Qué es el rate limiting?", "a": "Limitar las solicitudes por unidad de tiempo" },
        { "q": "¿Qué aporta una CDN?", "a": "Distribuye contenido, mitiga ataques y mejora la disponibilidad" },
        { "q": "¿Para qué sirve BGP Flowspec?", "a": "Para distribuir reglas de filtrado contra DDoS" },
        { "q": "¿Qué es un IMSI Catcher?", "a": "Una antena falsa que ataca redes móviles" },
        { "q": "Ataque típico contra NFC:", "a": "Relay attack" },
        { "q": "¿Qué separa SDN?", "a": "El plano de control y el plano de datos" },
        { "q": "¿Qué hace Dynamic ARP Inspection?", "a": "Valida la relación IP-MAC para evitar ARP falsos" },
        { "q": "¿Qué es NAC?", "a": "Control de acceso a la red según identidad y cumplimiento" }
      ]
    },
    {
      "id": "ut6",
      "title": "UT6 · Dispositivos móviles e IoT",
      "cards": [
        { "q": "Almacén de credenciales en iOS:", "a": "Keychain" },
        { "q": "Almacén de claves en Android:", "a": "Keystore" },
        { "q": "Estándar IoT basado en IEEE 802.15.4:", "a": "Zigbee" },
        { "q": "¿Qué hace el broker en MQTT?", "a": "Reparte los mensajes entre publicadores y suscriptores" },
        { "q": "Amenaza muy común en IoT:", "a": "Las credenciales por defecto" },
        { "q": "Secure Boot frente a Measured Boot:", "a": "Secure Boot solo ejecuta firmware firmado; Measured Boot registra mediciones del arranque" },
        { "q": "¿Qué es el TEE?", "a": "Un entorno aislado del procesador para operaciones seguras" },
        { "q": "¿Qué se hace si se pierde un móvil de empresa?", "a": "Borrado remoto de los datos corporativos" },
        { "q": "Diferencia entre MDM y MAM:", "a": "MDM gestiona el dispositivo; MAM, las apps y datos de empresa" },
        { "q": "¿Cómo se protegen las comunicaciones IoT?", "a": "Con cifrado TLS" },
        { "q": "¿Qué es una actualización OTA?", "a": "Actualizar el firmware a distancia" },
        { "q": "Primera acción ante un dispositivo comprometido:", "a": "Aislarlo" },
        { "q": "Puente entre los dispositivos IoT e Internet:", "a": "Gateway" }
      ]
    },
    {
      "id": "ut7",
      "title": "UT7 · Informes, documentación y mejora",
      "cards": [
        { "q": "¿Qué define una política de seguridad?", "a": "Los principios y directrices generales" },
        { "q": "¿Qué detalla un procedimiento?", "a": "Los pasos para ejecutar una tarea" },
        { "q": "¿Qué ofrece una guía?", "a": "Recomendaciones y buenas prácticas" },
        { "q": "¿Qué contiene una CMDB?", "a": "Los activos tecnológicos y sus relaciones" },
        { "q": "¿Qué es el SoA?", "a": "La lista de controles aplicables y su estado de implementación" },
        { "q": "¿Qué es un gap analysis?", "a": "Comparar la situación actual con los requisitos" },
        { "q": "Fases del ciclo PDCA:", "a": "Plan, Do, Check, Act" },
        { "q": "Diferencia entre KPI y KRI:", "a": "El KPI mide el rendimiento; el KRI, el riesgo" },
        { "q": "Acción preventiva frente a correctiva:", "a": "La preventiva evita que ocurra; la correctiva elimina la causa de lo ocurrido" },
        { "q": "¿Qué es un quick win?", "a": "Una mejora rápida con beneficio inmediato" },
        { "q": "Herramienta que genera informes de seguridad automáticos:", "a": "SIEM" },
        { "q": "¿Qué integra una plataforma ITSM?", "a": "Documentación, flujos de trabajo y auditoría" },
        { "q": "Documentación colaborativa con control de versiones:", "a": "Wiki corporativa" },
        { "q": "¿Qué es un roadmap de seguridad?", "a": "El plan de acciones a corto, medio y largo plazo" },
        { "q": "Objetivo de la gestión de incidentes:", "a": "Contener, erradicar y recuperar minimizando el impacto" },
        { "q": "¿Qué se hace en lecciones aprendidas?", "a": "Analizar causas y fallos para mejorar controles y procesos" }
      ]
    }
  ]
};
