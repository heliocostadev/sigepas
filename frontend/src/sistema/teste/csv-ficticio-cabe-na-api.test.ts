import { readFileSync } from 'node:fs';
import { join } from 'node:path';

// O arquivo fictício que a tela Importar CSV oferece precisa caber no corpo que a API aceita. O NestJS usa o leitor
// JSON do Express, com o limite padrão de 100 KB (102.400 bytes). Em 04/12/2026, um arquivo de 103,6 KB foi recusado
// no site com o código 413.
const LIMITE_DO_CORPO_DA_API_EM_BYTES = 100 * 1024;

describe('arquivo CSV fictício da demonstração', () => {
  it('cabe no corpo que a API aceita, do jeito que a tela envia', () => {
    const csv = readFileSync(join(__dirname, '../../../public/sistema/exemplos/olostech-ficticio.csv'), 'utf8');
    const corpo = JSON.stringify({ argumentos: [csv] });
    expect(new TextEncoder().encode(corpo).length).toBeLessThan(LIMITE_DO_CORPO_DA_API_EM_BYTES);
  });
});
