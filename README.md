![Version](https://img.shields.io/badge/versión-0.2-blue)
![Estado](https://img.shields.io/badge/estado-en%20progreso-orange)

# Objetivo general del proyecto

## HeyKids!

**Plataforma de comunicación segura para niños con supervisión parental y prevención de riesgos digitales**

## Versión del documento

- **Versión:** 0.2
- **Estado:** Se incorpora análisis de interesados y perfiles de stakeholders.
- **Fecha:** 14/06/2026
- **Integrantes:** Auger Nicolás - Napoli Nazareno

---

## Análisis breve de interesados

En esta etapa identificamos a los principales interesados del proyecto, es decir, aquellas personas o grupos que se ven afectados por el desarrollo de la plataforma, que participan en su uso o que tienen capacidad de influir sobre sus decisiones funcionales, técnicas o de seguridad.

Dado que nuestro proyecto se centra en una plataforma de comunicación segura para niños con supervisión parental, consideramos que los stakeholders principales son los tutores, los niños usuarios, los adultos autorizados y el equipo responsable del desarrollo. Cada uno de ellos tiene necesidades, intereses y niveles de influencia diferentes sobre el producto.

El análisis de interesados nos permite comprender qué espera cada actor del sistema, qué nivel de participación tendrá durante el proyecto y qué aspectos debemos priorizar para que la solución sea útil, segura y aceptada por sus usuarios principales.

---

## Mapa resumido de stakeholders

| Stakeholder | Interés principal | Nivel de influencia | Nivel de interés | Prioridad |
|---|---|---|---|---|
| Tutor principal | Supervisar y controlar la actividad digital del niño | Alta | Alta | Alta |
| Hijo / niño usuario | Comunicarse de forma simple y segura | Media | Alta | Alta |
| Tutor secundario | Acompañar la supervisión y gestión del menor | Media | Alta | Media-Alta |
| Adulto autorizado | Comunicarse únicamente con el niño asociado | Media | Media | Media |
| Equipo de desarrollo | Construir, mantener y versionar el MVP | Alta | Alta | Alta |

---

## Perfil de stakeholders

### 1. Tutor principal

| Campo | Descripción |
|---|---|
| **Rol dentro del sistema** | Usuario adulto responsable de crear y administrar la cuenta del niño. |
| **Interés principal** | Garantizar que el menor pueda comunicarse en un entorno seguro, cerrado y supervisado. |
| **Necesidades** | Crear cuentas hijo, aprobar contactos, agregar tutores secundarios, revisar conversaciones, recibir alertas, gestionar dispositivos y controlar la actividad general. |
| **Expectativas** | Que la plataforma sea confiable, clara, segura y fácil de administrar. |
| **Nivel de influencia** | Alto, porque define permisos, contactos, vínculos y condiciones de uso del menor. |
| **Nivel de interés** | Alto, porque es responsable directo de la seguridad digital del niño. |
| **Riesgo asociado** | Si el tutor no comprende o no confía en el sistema, puede rechazar su uso o no utilizar correctamente las funciones de supervisión. |
| **Estrategia de gestión** | Diseñar una experiencia clara para adultos, con dashboard simple, alertas comprensibles y controles accesibles. |

### 2. Hijo / niño usuario

| Campo | Descripción |
|---|---|
| **Rol dentro del sistema** | Usuario principal de la comunicación. |
| **Interés principal** | Comunicarse con amigos, familiares o adultos autorizados de manera simple y entretenida. |
| **Necesidades** | Enviar mensajes, audios, participar en grupos aprobados, ver sus contactos y bloquear usuarios cuando lo considere necesario. |
| **Expectativas** | Que la aplicación sea fácil de usar, visualmente clara y no se sienta como una herramienta excesivamente restrictiva. |
| **Nivel de influencia** | Medio, porque no administra la estructura del sistema, pero su experiencia define la aceptación real del producto. |
| **Nivel de interés** | Alto, porque será quien use la plataforma de forma cotidiana. |
| **Riesgo asociado** | Si la experiencia de uso es incómoda o demasiado compleja, el niño puede no adoptar la plataforma. |
| **Estrategia de gestión** | Priorizar una interfaz simple, lenguaje adecuado para la edad, accesibilidad y flujos de comunicación intuitivos. |

### 3. Tutor secundario

| Campo | Descripción |
|---|---|
| **Rol dentro del sistema** | Adulto agregado por el tutor principal para colaborar en la supervisión y gestión del menor. |
| **Interés principal** | Acompañar el control parental y tener visibilidad sobre la actividad del niño. |
| **Necesidades** | Acceder a información relevante, revisar alertas, visualizar actividad y participar en la gestión según los permisos asignados. |
| **Expectativas** | Que el sistema permita una supervisión compartida sin generar conflictos de permisos con el tutor principal. |
| **Nivel de influencia** | Medio, porque participa en la supervisión, pero no necesariamente posee control total. |
| **Nivel de interés** | Alto, especialmente en contextos familiares donde más de un adulto cuida al menor. |
| **Riesgo asociado** | Una mala definición de permisos puede generar confusión o acciones contradictorias entre tutores. |
| **Estrategia de gestión** | Definir claramente los permisos de cada tutor y registrar las acciones realizadas dentro del sistema. |

### 4. Adulto autorizado

| Campo | Descripción |
|---|---|
| **Rol dentro del sistema** | Adulto aprobado por el tutor para comunicarse con un niño específico. |
| **Interés principal** | Mantener una comunicación segura y limitada con el menor autorizado. |
| **Necesidades** | Enviar y recibir mensajes únicamente con el niño asociado, sin acceder a otros niños ni a otros adultos dentro de la plataforma. |
| **Expectativas** | Que el sistema permita una comunicación directa, simple y controlada. |
| **Nivel de influencia** | Medio, porque participa en el uso del sistema, pero no define reglas generales ni administra cuentas. |
| **Nivel de interés** | Medio, ya que su uso depende del vínculo autorizado con el menor. |
| **Riesgo asociado** | Si los límites de comunicación no están bien definidos, puede afectarse la seguridad del modelo cerrado. |
| **Estrategia de gestión** | Restringir sus permisos, limitar sus interacciones y mantener trazabilidad de sus comunicaciones. |

### 5. Equipo de desarrollo

| Campo | Descripción |
|---|---|
| **Rol dentro del proyecto** | Equipo responsable de analizar, diseñar, desarrollar, probar, documentar y versionar el MVP. |
| **Interés principal** | Construir una solución funcional que cumpla con los objetivos del proyecto y los requisitos de la cursada. |
| **Necesidades** | Contar con requerimientos claros, metodología de trabajo, tablero de seguimiento, repositorio versionado y división de tareas. |
| **Expectativas** | Que el alcance del MVP sea viable dentro del tiempo disponible y que las funcionalidades estén correctamente priorizadas. |
| **Nivel de influencia** | Alto, porque toma decisiones técnicas y organiza la implementación. |
| **Nivel de interés** | Alto, porque es responsable de la entrega académica y técnica del proyecto. |
| **Riesgo asociado** | Una mala organización puede generar retrasos, funcionalidades incompletas o problemas de integración. |
| **Estrategia de gestión** | Utilizar metodología ágil, versionado en GitHub, tablero de seguimiento y documentación incremental. |

---

## Conclusión del análisis de interesados

A partir del análisis realizado, identificamos que los stakeholders más críticos para el éxito del proyecto son el tutor principal, el niño usuario y el equipo de desarrollo. El tutor principal valida la seguridad y utilidad del sistema; el niño usuario determina la aceptación real de la plataforma; y el equipo de desarrollo convierte los requerimientos en una solución funcional.

También consideramos relevantes al tutor secundario y al adulto autorizado, ya que representan casos de uso importantes dentro del modelo de relaciones controladas. Por este motivo, el diseño del sistema debe contemplar permisos diferenciados, comunicación restringida, trazabilidad de acciones y una experiencia de uso clara para cada tipo de usuario.

---

## Registro de versiones

| Versión | Descripción | Responsable | Fecha |
|---|---|---|---|
| 0.1 | Creación del documento inicial con objetivo general SMART y OKR del proyecto. | Auger - Napoli | 14/06/2026 |
| 0.2 | Incorporación del análisis de interesados y perfiles de stakeholders. | Auger - Napoli | 14/06/2026 |