<!-- Creado: 2026-04-23 17:46:01 -0400 | Ultima modificacion: 2026-04-23 17:54:49 -0400 -->
---
name: new-comp
description: Crea componentes React o Next.js con cronometro integrado: inicia el subagente `new-comp-timer` apenas comienza la tarea, confirma el objetivo con el usuario, escribe el componente con un comentario inicial grande que explique su objetivo y cierra con dificultad y duracion exacta. Se usa cuando el usuario pide crear un componente React, Next.js o una pieza de UI reutilizable.
---

# New Comp

## Instrucciones

1. Apenas se invoque este skill, lanza inmediatamente el subagente `new-comp-timer` en modo `start` para iniciar el cronometro desde el primer segundo. Guarda `started_at_local` y `started_at_unix` para el cierre.
2. Entiende claramente el objetivo del componente y avisa al usuario que hara este componente antes de escribir codigo.
3. Escribe el codigo en React o Next.js y asegurate de que el componente tenga al inicio un comentario grande, en un parrafo, explicando su objetivo.
4. Cuando la tarea termine, vuelve a invocar el subagente `new-comp-timer` en modo `stop` usando el `started_at_unix` guardado para calcular la duracion exacta.
5. En la respuesta final, informa al usuario si la tarea fue `Facil`, `Medio` o `Dificil`, explica brevemente por que y reporta el tiempo total en minutos y segundos usando el mensaje calculado por el subagente.
