# XPlease — Delta de pulido (v1.1)

## Sesión permanente @nikitabier
- HUD/sidebar: avatar, «Nikita Bier», @nikitabier, Premium ✓, «Head of Product», capital político / trust score.
- Sensación de sesión iniciada en X como él.

## Feedback por acción (obligatorio)
| Acción | Feedback |
|--------|----------|
| APPROVE | Sello verde + toast «Tweet aprobado – permanece visible» + badge Visible |
| REMOVE | Sello rojo + tachado + toast con razón + strike opcional |
| ESCALATE | Modal T&S / Elon / Legal + toast «Escalado a X…» + resolución fin de día |
| LIMIT | Toast shadowban 10–20% + opacidad + badge Limited |
| COMMUNITY NOTE | Textarea ≥25 chars + preview caja X + adjunto |
| WARN/STRIKE | Toast Strike X/3 + historial usuario |

## Cola robusta
- Contador «Tweets procesados: X / Cuota Y» y «Cola: X/Total».
- Cerrar turno solo si `processed >= minQuota` **o** cola agotada.
- Día 1: minQuota ≤ queueSize; nunca bloqueo a 0.
- Debug: forzar avanzar, rellenar cola, skip día.

## UI X
- SVG reply/repost/like/views/bookmark.
- Replies con hilo vertical.
- Community Notes caja característica.
- Tooltips ⓘ en herramientas y acciones.
