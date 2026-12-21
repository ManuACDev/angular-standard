import { provideRouter } from '@angular/router';
import { provideTestDoubles } from './test-doubles';

// Todos los tests arrancan con dobles de Firebase y de los servicios
export default [provideRouter([]), ...provideTestDoubles()];
