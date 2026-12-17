import { withBase } from './paths';

/** Imagen o vídeo del diseño cartel, en `public/cartel/`. Ejemplo: m('img/rc1.webp') */
export const m = (archivo: string) => withBase(`/cartel/${archivo}`);

/** Enlace interno. Ejemplo: r('es/#proyectos') */
export const r = (ruta: string) => withBase(`/${ruta}`);
