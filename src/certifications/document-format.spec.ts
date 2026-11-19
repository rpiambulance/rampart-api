import { isPdf } from './document-format';

describe('isPdf', () => {
  it('takes a file that starts as a PDF', () => {
    expect(isPdf(Buffer.from('%PDF-1.7\n%âãÏÓ\n1 0 obj'))).toBe(true);
  });

  it('takes one whose header sits a little way in, as readers do', () => {
    expect(isPdf(Buffer.from(`${' '.repeat(100)}%PDF-1.4\n`))).toBe(true);
  });

  it('refuses a photo, whatever it is called', () => {
    const jpeg = Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0x00, 0x10, 0x4a, 0x46]);
    expect(isPdf(jpeg)).toBe(false);
  });

  it('refuses a header buried past where a reader would look', () => {
    expect(isPdf(Buffer.from(`${' '.repeat(2000)}%PDF-1.4\n`))).toBe(false);
  });

  it('refuses an empty file', () => {
    expect(isPdf(Buffer.alloc(0))).toBe(false);
  });
});
