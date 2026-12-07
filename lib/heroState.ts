/**
 * Progress of the hero sequence, shared between the hero and the header.
 * 0 → plan, 1 → model, 2 → clay, 3 → photograph with pointers.
 * Written every frame by the hero; read every frame by the header.
 */
export const heroState = { v: 0 };
