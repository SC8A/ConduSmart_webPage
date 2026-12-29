---
name: commits-atomicos
description: Registrar en Git cada cambio terminado y verificado de ConduSmart con un commit local atómico y un mensaje en español. Aplicar al crear o modificar funcionalidades, corregir errores, refactorizar, documentar, añadir pruebas o realizar mantenimiento.
---

# Commits atómicos

Revisa la raíz del repositorio, la rama, el estado y los cambios preparados antes de editar. Identifica el trabajo previo para preservarlo.

En cuanto una unidad de trabajo esté lista, comprueba su comportamiento con las pruebas, compilación o revisión que correspondan. Incluye las pruebas y ajustes necesarios para que ese cambio sea coherente y se pueda revertir por separado. Separa tareas independientes aunque afecten al mismo archivo.

Usa un asunto breve en español con el formato `tipo: verbo en infinitivo y cambio concreto`. Elige el prefijo según el propósito principal.

| Tipo                                          | Ejemplo                                                  |
| --------------------------------------------- | -------------------------------------------------------- |
| Funcionalidad nueva                           | `feature: agregar validación de correo en el formulario` |
| Corrección de error                           | `fix: ocultar promociones vencidas`                      |
| Documentación                                 | `docs: explicar cómo configurar Sanity`                  |
| Refactorización sin cambios de comportamiento | `refactor: extraer el formato de precios`                |
| Pruebas independientes                        | `test: cubrir el vencimiento de promociones`             |
| Mantenimiento                                 | `chore: actualizar las dependencias de Astro`            |

Selecciona archivos o fragmentos específicos. Revisa el diff exacto que se confirmará y excluye credenciales, artefactos generados y cambios ajenos. Si hay trabajo previamente preparado, conserva el índice del usuario y limita el commit a los cambios propios.

Crea el commit local, verifica su contenido con `git show --stat -1` y revisa `git status --short`. Informa el hash corto y el asunto. Si faltan permisos, falla una verificación relevante o no puedes aislar el cambio, explica qué quedó pendiente. Evita publicar en remoto o reescribir el historial salvo petición expresa.
