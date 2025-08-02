import { describe, it, expect } from 'vitest';
import { directoryHandler } from './directoryHandler';
import { fileHandler } from './fileHandler';
import { executeCommand } from './executeCommand';
import { globSearch } from './globSearch';

describe('UNIX Tools Self-Testing', () => {
  const testDir = 'test-dir';
  const testFile = `${testDir}/hello.txt`;
  const fileContent = 'Hello, World!';

  it('should perform all UNIX tool operations in sequence', async () => {
    let output: any;

    // 1. directoryHandler: Buat direktori baru bernama test-dir.
    console.log(`\n- directoryHandler({ operation: 'create', path: '${testDir}' }):`);
    output = await directoryHandler.run({ operation: 'create', path: testDir });
    console.log(`  - Hasil: ${output.result}`);
    expect(output.result).toBe(`Direktori berhasil dibuat: ${testDir}`);

    // 2. fileHandler: Tulis file test-dir/hello.txt dengan konten "Hello, World!".
    console.log(`\n- fileHandler({ operation: 'write', path: '${testFile}', content: '${fileContent}' }):`);
    output = await fileHandler.run({ operation: 'write', path: testFile, content: fileContent });
    console.log(`  - Hasil: ${output.result}`);
    expect(output.result).toBe(`File berhasil ditulis di: ${testFile}`);

    // 3. fileHandler: Baca konten dari test-dir/hello.txt dan pastikan isinya benar.
    console.log(`\n- fileHandler({ operation: 'read', path: '${testFile}' }):`);
    output = await fileHandler.run({ operation: 'read', path: testFile });
    console.log(`  - Hasil: ${output.result}`);
    expect(output.result).toBe(fileContent);

    // 4. executeCommand: Jalankan ls -l test-dir untuk melihat detail file.
    console.log(`\n- executeCommand({ command: 'ls -l ${testDir}' }):`);
    output = await executeCommand.run({ command: `ls -l ${testDir}` });
    console.log(`  - Hasil:\n${output.result}`);
    expect(output.result).toContain(testFile.split('/').pop());
    expect(output.result).toContain(fileContent.length.toString());

    // 5. globSearch: Gunakan pola test-dir/*.txt untuk menemukan file yang baru dibuat.
    console.log(`\n- globSearch({ pattern: '${testDir}/*.txt' }):`);
    const globResult = await globSearch.run({ pattern: `${testDir}/*.txt` });
    console.log(`  - Hasil: ${JSON.stringify(globResult.result)}`);
    expect(globResult.result).toContain(testFile);

    // 6. fileHandler: Hapus file test-dir/hello.txt.
    console.log(`\n- fileHandler({ operation: 'delete', path: '${testFile}' }):`);
    output = await fileHandler.run({ operation: 'delete', path: testFile });
    console.log(`  - Hasil: ${output.result}`);
    expect(output.result).toBe(`File berhasil dihapus: ${testFile}`);

    // 7. directoryHandler: Hapus direktori test-dir.
    console.log(`\n- directoryHandler({ operation: 'delete', path: '${testDir}' }):`);
    output = await directoryHandler.run({ operation: 'delete', path: testDir });
    console.log(`  - Hasil: ${output.result}`);
    expect(output.result).toBe(`Direktori berhasil dihapus: ${testDir}`);
  });
});