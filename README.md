![Version](https://img.shields.io/badge/versión-0.4-blue)
![Estado](https://img.shields.io/badge/estado-en%20progreso-orange)

# Objetivo general del proyecto

## HeyKids!

**Plataforma de comunicación segura para niños con supervisión parental y prevención de riesgos digitales**

## Versión del documento

- **Versión:** 0.6
- **Estado:** Se incorporan milestones, historias de usuario por milestone, estimaciones, responsables y ajuste metodológico.
- **Fecha:** 15/06/2026
- **Integrantes:** Auger Nicolás - Napoli Nazareno

---

## Objetivo general del proyecto
 
Nuestro objetivo general es **diseñar y desarrollar un MVP de una plataforma multiplataforma de comunicación segura para niños menores de 10 años**, que permita la interacción únicamente entre contactos autorizados, incorporando supervisión parental, control de vínculos, monitoreo de actividad, sistema de alertas, moderación de contenido y mecanismos de prevención frente a riesgos digitales como grooming, bullying, contacto con desconocidos y exposición a contenido inapropiado.
 
El proyecto busca ofrecer un entorno cerrado y controlado, donde los niños puedan comunicarse de manera simple y segura, mientras los tutores mantienen visibilidad y capacidad de gestión sobre la actividad, los contactos, los grupos, los dispositivos asociados y las alertas generadas por el sistema.
 
---
 
## Formulación SMART del objetivo
 
| Criterio SMART | Aplicación al proyecto |
|---|---|
| **Específico** | Desarrollaremos una plataforma de comunicación digital segura para niños menores de 10 años, con supervisión parental y control de contactos. |
| **Medible** | Consideraremos cumplido el objetivo inicial cuando el MVP permita crear cuentas de tutores e hijos, gestionar contactos autorizados, enviar mensajes de texto y audios, crear grupos básicos, visualizar actividad desde un dashboard parental, generar alertas y bloquear imágenes inapropiadas. |
| **Alcanzable** | Limitaremos el alcance del MVP a funcionalidades esenciales, dejando fuera llamadas, videollamadas, canales de voz e inteligencia artificial avanzada. |
| **Relevante** | El proyecto responde a una problemática concreta: las plataformas de mensajería actuales no están diseñadas específicamente para niños ni garantizan un control parental suficiente. |
| **Temporal** | Plantearemos el desarrollo inicial del MVP dentro del período de trabajo del parcial, organizando el avance mediante versiones incrementales y entregables documentados. |
 
## Objetivo redactado en formato SMART
 
Desarrollaremos, durante el período de trabajo del parcial, un MVP funcional de una plataforma multiplataforma de comunicación segura para niños menores de 10 años, que incluya cuentas jerárquicas de tutor e hijo, gestión de contactos autorizados, chat de texto, envío de audios, grupos básicos, dashboard de supervisión parental, sistema de alertas y bloqueo de imágenes inapropiadas, con el fin de validar una solución orientada a reducir riesgos digitales como grooming, bullying, contacto con desconocidos y exposición a contenido no apto.
 
---
 
## Formulación OKR
 
### Objetivo
 
Construir una primera versión funcional de una plataforma de comunicación infantil segura, centrada en la supervisión parental y la prevención de riesgos digitales.
 
### Resultados clave
 
- Implementar el modelo básico de usuarios y roles: tutor principal, tutor secundario, adulto autorizado e hijo.
- Permitir que los tutores gestionen contactos autorizados y aprueben relaciones de comunicación entre niños.
- Desarrollar un sistema inicial de chat con mensajes de texto y audios.
- Incorporar un dashboard parental para visualizar actividad, contactos, grupos y alertas.
- Implementar un sistema básico de alertas por palabras, contexto o conductas de riesgo.
- Incorporar bloqueo automático de imágenes inapropiadas antes de su envío.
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

## Metodología elegida

Para la gestión del proyecto utilizaremos una metodología ágil combinada, basada principalmente en **Scrum** y complementada con prácticas de **Kanban**.

Elegimos Scrum como marco principal porque nuestro proyecto requiere desarrollar un MVP de forma incremental, validando funcionalidades por etapas y permitiendo ajustes durante el proceso. Al tratarse de una plataforma con componentes sensibles, como supervisión parental, alertas, moderación de contenido, control de contactos y seguridad de la información, consideramos necesario trabajar en ciclos cortos que nos permitan revisar avances, detectar problemas y corregir decisiones funcionales o técnicas a tiempo.

Complementaremos Scrum con Kanban para visualizar el estado de cada tarea dentro de un tablero de seguimiento. Esto nos permitirá organizar el trabajo pendiente, identificar tareas en curso, revisar bloqueos, controlar el avance y mantener una visión clara del flujo de desarrollo.

---

## Justificación de la metodología

| Característica del proyecto | Justificación metodológica |
|---|---|
| El producto se desarrollará como MVP | Scrum permite dividir el desarrollo en incrementos funcionales. |
| Existen funcionalidades críticas de seguridad | Las revisiones frecuentes ayudan a validar decisiones y reducir riesgos. |
| El alcance puede necesitar ajustes | La metodología ágil permite adaptación durante el proceso. |
| El equipo necesita organizar tareas y responsables | Scrum define roles, eventos y artefactos de trabajo. |
| Se requiere seguimiento visual del avance | Kanban permite visualizar tareas, estados y bloqueos. |
| El proyecto incluye varias áreas funcionales | La división por historias de usuario facilita priorizar y organizar entregables. |

Consideramos que una metodología tradicional en cascada no sería la más adecuada, porque el proyecto puede requerir cambios durante el desarrollo, especialmente en reglas de seguridad, flujos de autorización, experiencia de usuario infantil, alertas y control parental. En cambio, un enfoque ágil nos permite avanzar de manera progresiva y ajustar el producto según las necesidades detectadas.

---

## Características de Scrum aplicadas al proyecto

Scrum será utilizado como marco principal de organización del trabajo. Sus características principales dentro de nuestro proyecto serán:

### Trabajo por iteraciones

Organizaremos el desarrollo en ciclos de trabajo llamados **sprints**. Cada sprint tendrá un conjunto de funcionalidades priorizadas y deberá finalizar con un avance verificable del producto o de la documentación.

### Entrega incremental

En lugar de desarrollar toda la plataforma de una sola vez, construiremos el MVP por partes. Cada incremento agregará valor al producto y permitirá validar funcionalidades específicas.

### Priorización del backlog

Mantendremos un **Product Backlog** con las funcionalidades necesarias del sistema. Este backlog incluirá historias de usuario, tareas técnicas, ajustes de documentación y mejoras detectadas durante el desarrollo.

### Revisión y adaptación

Al finalizar cada sprint, revisaremos qué se completó, qué quedó pendiente y qué ajustes son necesarios. Esto nos permitirá adaptar el trabajo sin perder de vista el objetivo general del proyecto.

### Mejora continua

Utilizaremos instancias de revisión interna para detectar errores de organización, problemas de estimación o dificultades técnicas, con el objetivo de mejorar la forma de trabajo durante el avance del proyecto.

---

## Roles propuestos

| Rol Scrum | Aplicación en nuestro proyecto |
|---|---|
| **Product Owner** | Representará la visión del producto y priorizará las funcionalidades del MVP según su valor para el proyecto. |
| **Scrum Master** | Facilitará la organización del equipo, ayudará a remover bloqueos y verificará que se respete la metodología de trabajo. |
| **Equipo de desarrollo** | Será responsable de analizar, diseñar, desarrollar, probar, documentar y versionar los avances del proyecto. |

En caso de que el equipo sea reducido, una misma persona podrá cumplir más de una función organizativa, dejando documentadas las responsabilidades asumidas.

---

## Eventos de trabajo

| Evento | Descripción |
|---|---|
| **Sprint Planning** | Definiremos qué historias de usuario o tareas se trabajarán durante el sprint. |
| **Daily o seguimiento breve** | Revisaremos avances, bloqueos y próximos pasos. Puede realizarse de forma breve y asincrónica. |
| **Sprint Review** | Evaluaremos el avance logrado al finalizar cada sprint. |
| **Retrospective** | Analizaremos qué funcionó bien, qué problemas aparecieron y qué debemos mejorar en la siguiente iteración. |

---

## Artefactos de Scrum

| Artefacto | Aplicación en el proyecto |
|---|---|
| **Product Backlog** | Lista general de funcionalidades, historias de usuario, tareas técnicas y mejoras pendientes. |
| **Sprint Backlog** | Conjunto de tareas seleccionadas para trabajar durante un sprint específico. |
| **Incremento** | Resultado terminado o avance verificable al finalizar cada sprint. Puede ser código, documentación, configuración del tablero o una funcionalidad simulada. |

---

## Uso de Kanban en el tablero

Kanban será utilizado para visualizar el flujo de trabajo dentro del tablero del proyecto. Cada historia de usuario o tarea se representará como una tarjeta o issue, y avanzará por distintas columnas según su estado.

### Columnas propuestas para el tablero

| Columna | Descripción |
|---|---|
| **Backlog** | Funcionalidades, historias o tareas identificadas, pero todavía no seleccionadas para trabajar. |
| **To Do** | Tareas listas para comenzar. |
| **In Progress** | Tareas que se encuentran en desarrollo o documentación. |
| **Review** | Tareas terminadas que deben ser revisadas por el equipo. |
| **Testing / Validación** | Tareas que requieren prueba, corrección o validación final. |
| **Done** | Tareas finalizadas y aprobadas. |

---

## Reglas de trabajo

- Toda funcionalidad deberá estar representada como historia de usuario, tarea o issue.
- Cada item deberá tener un responsable asignado.
- Cada item deberá pertenecer a un milestone o etapa del proyecto.
- Las tareas deberán avanzar por el tablero según su estado real.
- No se considerará terminada una tarea hasta que esté revisada y documentada.
- Los cambios importantes deberán registrarse mediante commits en el repositorio.
- Toda modificación relevante del documento deberá incrementar la versión.

---

## Milestones iniciales propuestos

| Milestone | Objetivo |
|---|---|
| **Milestone 1 — Base del sistema y usuarios** | Definir e implementar la estructura inicial de roles, cuentas y autenticación. |
| **Milestone 2 — Comunicación segura y contactos** | Desarrollar contactos autorizados, chat, audios y grupos básicos. |
| **Milestone 3 — Supervisión, alertas y moderación** | Incorporar dashboard parental, alertas, auditoría y bloqueo de imágenes inapropiadas. |

---

## Conclusión

La combinación de Scrum y Kanban nos permite organizar el proyecto de forma flexible, incremental y visual. Scrum nos aporta estructura para planificar, priorizar, revisar y mejorar el trabajo en ciclos; mientras que Kanban nos permite controlar el flujo de tareas y mantener visibilidad constante sobre el avance.

Esta metodología resulta adecuada para nuestro proyecto porque permite construir un MVP progresivo, reducir riesgos, adaptar requerimientos y mantener una trazabilidad clara de las decisiones tomadas durante el desarrollo.

---

## Requerimientos funcionales

| ID | Requerimiento funcional | Descripción | Prioridad |
|---|---|---|---|
| RF-01 | Gestión de usuarios y roles | El sistema debe permitir crear y administrar usuarios con roles diferenciados: tutor principal, tutor secundario, adulto autorizado e hijo. | Alta |
| RF-02 | Registro de cuenta hijo | El tutor principal debe poder crear una cuenta asociada a un niño menor de 10 años. | Alta |
| RF-03 | Gestión de tutores secundarios | El tutor principal debe poder agregar otros tutores para colaborar en la supervisión del menor. | Media |
| RF-04 | Gestión de adultos autorizados | El tutor debe poder crear o aprobar adultos autorizados para comunicarse únicamente con un niño específico. | Alta |
| RF-05 | Solicitud y aprobación de contactos | El sistema debe permitir solicitudes de contacto entre niños, requiriendo aprobación de ambos tutores. | Alta |
| RF-06 | Chat de texto | Los niños deben poder enviar y recibir mensajes de texto únicamente con contactos previamente autorizados. | Alta |
| RF-07 | Envío de audios | El sistema debe permitir el envío y recepción de audios entre contactos autorizados. | Media |
| RF-08 | Grupos básicos | Los niños deben poder crear grupos con contactos previos, siempre sujetos a aprobación del tutor. | Media |
| RF-09 | Dashboard parental | El tutor debe poder visualizar actividad, contactos, grupos, alertas y métricas de uso desde un panel de supervisión. | Alta |
| RF-10 | Sistema de alertas | El sistema debe detectar posibles conductas de riesgo mediante palabras clave, contexto, frecuencia, reincidencia y score acumulado. | Alta |
| RF-11 | Moderación de imágenes | El sistema debe analizar imágenes antes del envío y bloquear automáticamente aquellas que contengan contenido inapropiado. | Alta |
| RF-12 | Sistema de bloqueo | El niño debe poder bloquear contactos y el tutor debe poder visualizar el motivo, gestionar o revertir el bloqueo. | Media |
| RF-13 | Gestión de dispositivos | El tutor debe poder visualizar dispositivos asociados a la cuenta del niño y revocar accesos. | Media |
| RF-14 | Persistencia y auditoría | El sistema debe almacenar mensajes, audios, eventos, alertas, intentos bloqueados y acciones del tutor para garantizar trazabilidad. | Alta |

---

## Requerimientos no funcionales

| ID | Requerimiento no funcional | Descripción | Prioridad |
|---|---|---|---|
| RNF-01 | Seguridad | La plataforma debe proteger la información mediante cifrado en tránsito, cifrado en almacenamiento y controles de acceso por rol. | Alta |
| RNF-02 | Privacidad | El sistema debe evitar la exposición innecesaria de datos personales y limitar el acceso a la información según el rol del usuario. | Alta |
| RNF-03 | Trazabilidad | Toda acción relevante debe quedar registrada para permitir auditoría, revisión y exportación de evidencia. | Alta |
| RNF-04 | Usabilidad infantil | La interfaz del niño debe ser simple, clara y adecuada para usuarios menores de 10 años. | Alta |
| RNF-05 | Usabilidad para tutores | El dashboard parental debe presentar información de manera comprensible, ordenada y accionable. | Alta |
| RNF-06 | Disponibilidad | La plataforma debe permitir acceso estable a las funcionalidades principales durante el uso cotidiano. | Media |
| RNF-07 | Escalabilidad | La arquitectura debe permitir ampliar funcionalidades futuras, como llamadas, videollamadas o IA avanzada, aunque no formen parte del MVP. | Media |
| RNF-08 | Mantenibilidad | El código y la documentación deben organizarse de forma clara para facilitar cambios, correcciones y evolución del proyecto. | Alta |
| RNF-09 | Rendimiento | El sistema debe procesar mensajes, alertas y validaciones de contenido en tiempos aceptables para no afectar la experiencia de uso. | Media |
| RNF-10 | Compatibilidad multiplataforma | El sistema debe contemplar una arquitectura que permita su uso desde frontend web y aplicación mobile. | Media |

---

## Historias de usuario iniciales

### HU-01 — Crear cuenta hijo
**Como** tutor principal, **queremos** crear una cuenta para nuestro hijo, **para** que pueda utilizar la plataforma dentro de un entorno seguro y supervisado.
**Criterios de aceptación:**
* El tutor principal debe poder cargar los datos básicos del niño.
* La cuenta hijo debe quedar asociada al tutor que la creó.
* El niño no debe poder modificar la estructura de permisos del sistema.
* La cuenta debe quedar disponible para ser utilizada con autenticación simplificada.

### HU-02 — Agregar tutor secundario
**Como** tutor principal, **queremos** agregar un tutor secundario, **para** compartir la supervisión y gestión de la cuenta del menor.
**Criterios de aceptación:**
* El tutor principal debe poder invitar o registrar un tutor secundario.
* El tutor secundario debe quedar asociado al niño correspondiente.
* El sistema debe diferenciar permisos entre tutor principal y tutor secundario.
* La acción debe quedar registrada en la auditoría del sistema.

### HU-03 — Aprobar contacto entre niños
**Como** tutores responsables, **queremos** aprobar las solicitudes de contacto entre niños, **para** asegurar que la comunicación se habilite únicamente entre usuarios autorizados.
**Criterios de aceptación:**
* Un niño debe poder solicitar contacto con otro niño.
* Ambos tutores deben recibir la solicitud.
* La comunicación solo debe habilitarse si ambos tutores aprueban.
* Si alguno de los tutores rechaza la solicitud, el contacto no debe habilitarse.

### HU-04 — Enviar mensajes de texto
**Como** niño usuario, **queremos** enviar mensajes de texto a nuestros contactos autorizados, **para** comunicarnos dentro de un entorno seguro.
**Criterios de aceptación:**
* El niño solo debe poder enviar mensajes a contactos aprobados.
* El mensaje debe quedar registrado en el historial.
* El tutor debe poder visualizar la conversación desde el dashboard.
* El sistema debe analizar el contenido del mensaje para detectar posibles riesgos.

### HU-05 — Enviar audios
**Como** niño usuario, **queremos** enviar audios a nuestros contactos autorizados, **para** comunicarnos de una manera más simple y natural.
**Criterios de aceptación:**
* El niño debe poder grabar y enviar un audio.
* El audio debe quedar disponible para el contacto autorizado.
* El tutor debe poder acceder al audio desde la supervisión parental.
* El sistema debe permitir utilizar la transcripción del audio para análisis de alertas.

### HU-06 — Crear grupo básico
**Como** niño usuario, **queremos** crear un grupo con contactos previamente aprobados, **para** comunicarnos con más de un amigo dentro de la plataforma.
**Criterios de aceptación:**
* El grupo solo puede incluir niños que ya sean contactos autorizados.
* La creación del grupo debe requerir aprobación del tutor.
* Los tutores deben poder visualizar la actividad del grupo.
* Los tutores no deben participar dentro de la conversación del grupo.

### HU-07 — Visualizar dashboard parental
**Como** tutor, **queremos** visualizar un dashboard con la actividad del niño, **para** supervisar conversaciones, contactos, grupos, alertas y métricas de uso.
**Criterios de aceptación:**
* El dashboard debe mostrar conversaciones y actividad relevante.
* El tutor debe poder visualizar contactos frecuentes.
* El tutor debe poder consultar alertas generadas.
* El tutor debe poder acceder a métricas básicas de uso.

### HU-08 — Recibir alertas de riesgo
**Como** tutor, **queremos** recibir alertas cuando el sistema detecte posibles conductas de riesgo, **para** intervenir rápidamente ante situaciones de grooming, acoso, amenazas o contenido inapropiado.
**Criterios de aceptación:**
* El sistema debe clasificar interacciones como verde, amarillo o rojo.
* Las alertas amarillas deben quedar visibles en el dashboard.
* Las alertas rojas deben generar una notificación al tutor.
* La conversación marcada debe conservar evidencia asociada.

### HU-09 — Bloquear imágenes inapropiadas
**Como** sistema de moderación, **queremos** analizar las imágenes antes de su envío, **para** bloquear contenido inapropiado y evitar que llegue al destinatario.
**Criterios de aceptación:**
* La imagen debe analizarse antes de ser enviada.
* Si se detecta contenido inapropiado, el envío debe bloquearse.
* El sistema debe registrar el evento de bloqueo.
* El tutor debe recibir una notificación con el motivo del bloqueo.
* La imagen bloqueada no debe almacenarse para preservar la privacidad.

### HU-10 — Bloquear contacto
**Como** niño usuario, **queremos** bloquear a un contacto, **para** impedir que nos envíe mensajes o visualice nuestro estado.
**Criterios de aceptación:**
* El niño debe poder bloquear un contacto autorizado.
* El contacto bloqueado no debe poder enviar mensajes.
* El tutor debe poder visualizar el bloqueo y su motivo.
* El tutor debe poder desbloquear el contacto si lo considera necesario.

### HU-11 — Gestionar dispositivos
**Como** tutor, **queremos** visualizar y administrar los dispositivos asociados a la cuenta del niño, **para** controlar desde dónde se accede a la plataforma.
**Criterios de aceptación:**
* El tutor debe poder ver los dispositivos vinculados.
* El tutor debe poder revocar el acceso de un dispositivo.
* Las acciones sobre dispositivos deben quedar registradas.
* El niño debe autenticarse mediante un mecanismo simplificado, como PIN y dispositivo asociado.

### HU-12 — Exportar evidencia
**Como** tutor, **queremos** exportar evidencia de conversaciones, alertas o eventos relevantes, **para** contar con respaldo ante situaciones de riesgo.
**Criterios de aceptación:**
* El tutor debe poder seleccionar una conversación, alerta o evento.
* El sistema debe generar una exportación con información relevante.
* La evidencia debe respetar la trazabilidad del sistema.
* La acción de exportación debe quedar registrada.

---

## Clasificación inicial de requerimientos por prioridad

| Prioridad | Requerimientos incluidos |
|---|---|
| Alta | Gestión de usuarios, cuenta hijo, contactos autorizados, chat de texto, dashboard parental, sistema de alertas, moderación de imágenes, auditoría y seguridad. |
| Media | Tutores secundarios, audios, grupos básicos, bloqueo de contactos, gestión de dispositivos y compatibilidad multiplataforma. |
| Baja / futura | Llamadas, videollamadas, canales de voz e inteligencia artificial avanzada. Estas funcionalidades quedan fuera del MVP. |

---

## Alcance funcional del MVP
Para esta primera versión del producto, consideramos que el MVP debe concentrarse en las funcionalidades necesarias para validar el concepto central del proyecto: una plataforma de comunicación infantil con control parental real y prevención de riesgos digitales.
Por lo tanto, el MVP incluirá:
* Gestión de tutores e hijos.
* Contactos autorizados.
* Chat de texto.
* Envío de audios.
* Grupos básicos.
* Dashboard parental.

Quedan excluidas de esta etapa las llamadas, videollamadas, canales de voz e inteligencia artificial avanzada, ya que podrían ampliar demasiado el alcance inicial y afectar la viabilidad del desarrollo dentro del tiempo disponible.
---

## Conclusión del análisis de requerimientos
A partir del análisis realizado, identificamos que los requerimientos más importantes del proyecto se relacionan con la seguridad, la supervisión parental, la restricción de contactos y la trazabilidad de la actividad. Estas funcionalidades son centrales porque permiten diferenciar la plataforma de una aplicación de mensajería tradicional. Las historias de usuario definidas nos permiten transformar las necesidades del proyecto en elementos concretos de trabajo, que luego podrán cargarse en el tablero de seguimiento como issues o tarjetas. De esta manera, cada requerimiento podrá ser priorizado, asignado a un responsable, estimado y vinculado a una versión o milestone del proyecto.

---

# Milestones, historias de usuario, estimaciones, responsables y ajuste metodológico

---

## Introducción

En esta sección organizamos los requerimientos del proyecto en tres milestones principales. Cada milestone representa una etapa relevante del MVP y agrupa historias de usuario asociadas a funcionalidades concretas.

Además, incorporamos una estimación inicial de esfuerzo, asignamos responsables a cada item y documentamos una situación posible donde deberíamos ajustar la metodología de trabajo.

Para las estimaciones utilizaremos **Story Points**, ya que nos permiten medir el esfuerzo relativo de cada historia considerando complejidad, incertidumbre, volumen de trabajo y riesgo técnico. Usaremos la escala: **1, 2, 3, 5, 8 y 13 puntos**.

---

## Milestone 1 — Base del sistema y gestión de usuarios

### Objetivo del milestone

Construir la base inicial del sistema, contemplando el modelo de usuarios, roles, autenticación, cuentas jerárquicas y gestión inicial de permisos. Este milestone es fundamental porque el resto de las funcionalidades dependen de una estructura segura y bien definida de usuarios.

### Historias de usuario

| ID | Historia de usuario | Prioridad | Estimación | Responsable | Estado |
|---|---|---|---|---|---|
| HU-01 | Como tutor principal, queremos crear una cuenta para nuestro hijo, para que pueda utilizar la plataforma dentro de un entorno seguro y supervisado. | Alta | 5 SP | Nico | To Do |
| HU-02 | Como tutor principal, queremos agregar un tutor secundario, para compartir la supervisión y gestión de la cuenta del menor. | Media | 3 SP | Naza | To Do |
| HU-03 | Como tutor, queremos registrar o aprobar adultos autorizados, para permitir comunicaciones limitadas con el niño asociado. | Alta | 5 SP | Naza | To Do |
| HU-04 | Como niño usuario, queremos iniciar sesión mediante un mecanismo simplificado, para acceder a la plataforma de forma segura y adecuada a nuestra edad. | Alta | 5 SP | Nico | To Do |

### Criterios generales de aceptación

- El sistema debe diferenciar correctamente los roles: tutor principal, tutor secundario, adulto autorizado e hijo.
- El tutor principal debe tener control sobre las cuentas asociadas.
- El hijo no debe poder modificar permisos ni estructura de relaciones.
- Las acciones relevantes deben quedar registradas para auditoría.
- La autenticación del niño debe ser simple y segura.

---

## Milestone 2 — Comunicación segura y contactos autorizados

### Objetivo del milestone

Implementar las funcionalidades principales de comunicación del MVP, asegurando que toda interacción ocurra únicamente entre contactos previamente autorizados. Este milestone incluye solicitudes de contacto, chat de texto, audios, grupos básicos y bloqueo de contactos.

### Historias de usuario

| ID | Historia de usuario | Prioridad | Estimación | Responsable | Estado |
|---|---|---|---|---|---|
| HU-05 | Como niño usuario, queremos solicitar contacto con otro niño, para poder comunicarnos solo si ambos tutores lo aprueban. | Alta | 8 SP | Nico | To Do |
| HU-06 | Como niño usuario, queremos enviar mensajes de texto a contactos autorizados, para comunicarnos dentro de un entorno seguro. | Alta | 8 SP | Naza | To Do |
| HU-07 | Como niño usuario, queremos enviar audios a nuestros contactos autorizados, para comunicarnos de una manera más simple y natural. | Media | 5 SP | Nico | To Do |
| HU-08 | Como niño usuario, queremos crear grupos con contactos previamente aprobados, para conversar con más de un contacto dentro de la plataforma. | Media | 8 SP | Naza | To Do |
| HU-09 | Como niño usuario, queremos bloquear a un contacto, para impedir que nos envíe mensajes o visualice nuestro estado. | Media | 3 SP | Nico | To Do |

### Criterios generales de aceptación

- Ningún niño debe poder comunicarse con usuarios no autorizados.
- La solicitud de contacto entre niños debe requerir aprobación de ambos tutores.
- Los mensajes y audios deben quedar registrados.
- Los grupos solo podrán incluir niños que ya sean contactos previos.
- El bloqueo debe impedir el envío de mensajes y debe ser visible para el tutor.

---

## Milestone 3 — Supervisión parental, alertas y moderación

### Objetivo del milestone

Incorporar las funcionalidades de supervisión parental, prevención de riesgos digitales, alertas, moderación automática de imágenes, auditoría y exportación de evidencia. Este milestone representa el diferencial principal del proyecto, ya que convierte la seguridad en una propiedad estructural del sistema.

### Historias de usuario

| ID | Historia de usuario | Prioridad | Estimación | Responsable | Estado |
|---|---|---|---|---|---|
| HU-10 | Como tutor, queremos visualizar un dashboard con la actividad del niño, para supervisar conversaciones, contactos, grupos y métricas de uso. | Alta | 8 SP | Naza | To Do |
| HU-11 | Como tutor, queremos recibir alertas cuando el sistema detecte posibles conductas de riesgo, para intervenir rápidamente ante situaciones sensibles. | Alta | 8 SP | Nico | To Do |
| HU-12 | Como sistema de moderación, queremos analizar imágenes antes de su envío, para bloquear contenido inapropiado y evitar que llegue al destinatario. | Alta | 8 SP | Nico | To Do |
| HU-13 | Como tutor, queremos visualizar eventos de auditoría, para conocer acciones relevantes realizadas dentro del sistema. | Alta | 5 SP | Naza | To Do |
| HU-14 | Como tutor, queremos exportar evidencia de conversaciones, alertas o eventos relevantes, para contar con respaldo ante situaciones de riesgo. | Media | 5 SP | Naza | To Do |

### Criterios generales de aceptación

- El dashboard debe mostrar información clara y útil para el tutor.
- Las alertas deben clasificarse por nivel de riesgo.
- Las alertas rojas deben generar notificación al tutor.
- Las imágenes inapropiadas deben bloquearse antes del envío.
- Los eventos relevantes deben quedar registrados.
- El tutor debe poder exportar evidencia cuando sea necesario.

---

## Resumen general de estimaciones

| Milestone | Cantidad de historias | Story Points totales |
|---|---|---|
| Milestone 1 — Base del sistema y gestión de usuarios | 4 | 18 SP |
| Milestone 2 — Comunicación segura y contactos autorizados | 5 | 32 SP |
| Milestone 3 — Supervisión parental, alertas y moderación | 5 | 34 SP |
| **Total estimado** | **14 historias** | **84 SP** |

---

## Asignación general de responsables

| Responsable | Historias asignadas | Story Points asignados |
|---|---|---|
| Nico | HU-01, HU-04, HU-05, HU-07, HU-09, HU-11, HU-12 | 42 SP |
| Naza | HU-02, HU-03, HU-06, HU-08, HU-10, HU-13, HU-14 | 42 SP |

La asignación se distribuye de manera equilibrada entre los dos integrantes del equipo. Nico queda orientado a autenticación, contactos, audios, bloqueo, alertas y moderación. Naza queda orientado a tutores, adultos autorizados, chat, grupos, dashboard, auditoría y exportación de evidencia.

---

## Organización en el tablero

Las historias deberán cargarse como issues o tarjetas dentro del tablero del proyecto. Cada item deberá contener:

- ID de historia.
- Título.
- Descripción.
- Criterios de aceptación.
- Milestone asociado.
- Responsable.
- Estimación en Story Points.
- Estado dentro del flujo Kanban.

### Columnas del tablero

| Columna | Uso |
|---|---|
| Backlog | Historias identificadas pero aún no iniciadas. |
| To Do | Historias seleccionadas para trabajar. |
| In Progress | Historias en desarrollo o documentación. |
| Review | Historias terminadas que requieren revisión. |
| Testing / Validación | Historias que requieren prueba o validación final. |
| **Blocked / Riesgo** | Tareas detenidas o con dependencia crítica. |
| Done | Historias finalizadas. |

---

## Ajuste metodológico propuesto

### Situación detectada

Durante el avance del proyecto, identificamos que las funcionalidades relacionadas con **alertas de riesgo**, **moderación de imágenes** y **auditoría** presentan mayor complejidad e incertidumbre de la prevista inicialmente. Estas funcionalidades no solo requieren desarrollo técnico, sino también validación de reglas de negocio, criterios de seguridad, privacidad y trazabilidad.

Además, al tratarse de una plataforma orientada a menores, cualquier error en estas funcionalidades puede afectar directamente la confianza del sistema y la percepción de seguridad por parte de los tutores.

### Problema metodológico

La planificación inicial proponía trabajar con sprints amplios y milestones funcionales. Sin embargo, al detectar mayor riesgo técnico en el tercer milestone, consideramos que mantener la misma forma de trabajo podría generar retrasos, acumulación de tareas críticas al final del proyecto y menor capacidad de corrección.

### Ajuste en la metodología

Para responder a esta situación, proponemos ajustar la metodología Scrum + Kanban de la siguiente manera:

- Dividir las historias de mayor complejidad en tareas más pequeñas.
- Incorporar revisiones técnicas intermedias dentro del sprint.
- Priorizar antes las funcionalidades de alerta y moderación para reducir incertidumbre.
- Agregar una columna específica en el tablero llamada **Blocked / Riesgo**, para visualizar tareas detenidas o con dependencia crítica.
- Realizar una mini-retrospectiva al finalizar cada milestone, aunque no coincida exactamente con el cierre de un sprint.
- Reestimar las historias afectadas si se detecta mayor complejidad técnica.

### Justificación del ajuste

Este ajuste mantiene el enfoque ágil del proyecto, ya que permite adaptar el proceso de trabajo frente a nueva información. En lugar de sostener una planificación rígida, buscamos conservar control sobre el avance, reducir riesgos y mejorar la calidad de las funcionalidades más sensibles.

La adaptación no modifica el objetivo general del proyecto, sino que mejora la forma de organizar el trabajo para cumplirlo de manera más realista.

---

### Link Trello

Link a tablero Trello: [Acá](https://trello.com/b/AtFideBr/adm-de-proyectos-parcial-2)

---

## Registro de versiones

| Versión | Descripción | Responsable | Fecha |
|---|---|---|---|
| 0.1 | Creación del documento inicial con objetivo general SMART y OKR del proyecto. | Auger - Napoli | 14/06/2026 |
| 0.2 | Incorporación del análisis de interesados y perfiles de stakeholders. | Auger - Napoli | 14/06/2026 |
| 0.3 | Incorporación de la metodología ágil seleccionada: Scrum + Kanban. | Auger - Napoli | 14/06/2026 |
| 0.4 | Incorporación del análisis de requerimientos funcionales, no funcionales e historias de usuario iniciales. | Auger - Napoli | 14/06/2026 |
| 0.5 | Incorporación del tablero de seguimiento del proyecto. | Auger - Napoli | 15/06/2026 |
| 0.6 | Incorporación de milestones, historias por milestone, estimaciones, responsables y ajuste metodológico. | Auger - Napoli | 15/06/2026 |