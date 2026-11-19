/**
 * Whether an upload is a PDF, judged by what is in it rather than what it
 * says it is.
 *
 * Certification files are PDFs and nothing else: a scan from a scanner or a
 * phone's document scanner comes out as one, flattened, cropped and legible,
 * where a photo of a card on a desk does not. The browser's content type is
 * only the picker's guess from the file name, so the bytes decide. The PDF
 * header may sit a little way in — readers allow up to the first kilobyte —
 * and is looked for there.
 */
export function isPdf(buffer: Buffer): boolean {
  return buffer.subarray(0, 1024).includes('%PDF-');
}

export const PDF_ONLY_MESSAGE =
  'Certification files must be PDFs. Scan the document with a scanner or ' +
  "your phone's scan feature, which saves a PDF, rather than attaching a photo.";
