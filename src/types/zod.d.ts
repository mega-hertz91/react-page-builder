import 'zod';

import { FormFieldType } from './';

// Расширяем встроенный интерфейс Zod v4
declare module 'zod' {
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  interface GlobalMeta extends FormFieldType {}
}
