# NOCTURNE — espejo planar en tiempo real

## Qué hace
viewer/mirror.js crea un espejo mediante Reflector de Three.js r164. Captura la escena y muestra una reflexión planar de muebles y objetos; no es solamente un material metálico.

## Integración
Este módulo pertenece al visor/renderizador, no al kernel geométrico CAD.

```js
import * as THREE from "three";
import { createNocturneMirror } from "./mirror.js";
const mirror = createNocturneMirror(THREE, { width: 500, height: 800, mobile: true });
mirror.position.set(0, 900, 280);
scene.add(mirror);
```

PlaneGeometry mira hacia +Z por defecto. Rota el objeto para orientar la cara reflectante hacia la cámara y el espacio que se desea reflejar.

## Calidad recomendada
- Android: 512 × 512.
- Móvil potente/tablet: 1024 × 1024.
- Escritorio: hasta 2048 × 2048.
- Evitar muchos espejos activos; cada espejo añade un pase de renderizado.
- No colocar el espejo exactamente coplanar con otra superficie.

## Limitaciones
- Es reflexión planar en tiempo real, no ray tracing.
- Solo refleja lo que capta la cámara reflejada.
- Los espejos enfrentados pueden ser costosos.
- El repositorio actual contiene el registro web del motor CAD v2, no la interfaz final del modelador; por eso se añade como componente de visor listo para integrar y no se altera la página de seguimiento.

## PBR de superficie
Metalness 1.0 y roughness aproximada 0.02–0.04. Los mapas PBR no generan por sí mismos la imagen reflejada: esa imagen la proporciona Reflector.