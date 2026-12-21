import { Provider } from '@angular/core';
import { MockedObject } from 'vitest';

export function createSpyObj<T>(methods: (keyof T & string)[]): MockedObject<T> {
  return Object.fromEntries(methods.map(method => [method, vi.fn()])) as unknown as MockedObject<T>;
}

// Añadir aquí un doble por cada servicio que llame a Firebase
export function provideTestDoubles(): Provider[] {
  return [];
}
