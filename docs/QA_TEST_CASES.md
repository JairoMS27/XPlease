# XPlease v1.1 — QA exhaustivo

## Cola y turno (crítico)

| ID | Caso | Esperado |
|----|------|----------|
| Q1 | Nuevo turno día 1 | queue ≥ 1, minQuota ≤ queueSize |
| Q2 | 0 tweets procesados | Cerrar turno **disabled** |
| Q3 | processed ≥ minQuota | Cerrar turno **enabled** |
| Q4 | Cola agotada | empty state + cerrar si processed ≥ minQuota o queueSize |
| Q5 | Nunca cola vacía al startShift | buildDayQueue failsafe |
| Q6 | Debug desbloquear cuota | forceUnlockQuota habilita cierre |
| Q7 | Debug forzar cerrar | endShift(true) |

## Feedback de acciones

| ID | Acción | Esperado |
|----|--------|----------|
| A1 | APPROVE | sello + toast visible + badge Visible + activity log |
| A2 | REMOVE sin motivo | modal, no avanza |
| A3 | REMOVE con motivo | tachado + strike + toast razón |
| A4 | ESCALATE | modal 3 destinos + toast + resolución en informe |
| A5 | LIMIT | badge Limited + opacidad |
| A6 | NOTE &lt;25 chars | rechazo |
| A7 | NOTE ≥25 | preview + adjunto + toast |
| A8 | WARN | toast Strike X/3 |

## Sesión Nikita

| ID | Check |
|----|-------|
| S1 | session-bar con Nikita Bier / @nikitabier / Head of Product |
| S2 | Trust score = cap_total |
| S3 | Avatar placeholder o avatar_nikita.jpg |

## Tooltips ⓘ

Cada tool y stamp tiene `data-info` y abre modal con texto de `Player.INFO_TEXTS`.

## Anti-leak

groundTruth solo con debug toggle GT.

## Simulación Node (última)

```
brief >0 · q=12 · min=12 · canEnd start=false
tras 12 decisiones · canEnd=true · activity log >0
nikita Nikita Bier nikitabier
OK polish
```
