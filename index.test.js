const test = require('node:test');
const assert = require('node:assert/strict');
const { auditPdfImageExport } = require('./index.js');

test('counts pages, image XObjects, color spaces, and filters accurately', () => {
  const pdf = Buffer.from(
    '%PDF-1.7\n1 0 obj<</Type/Page>>endobj\n2 0 obj<</Type/Page>>endobj\n' +
    '3 0 obj<</Subtype/Image/ColorSpace/DeviceCMYK/Filter/DCTDecode>>endobj\n' +
    '4 0 obj<</Subtype/Image/ColorSpace/DeviceRGB/Filter/DCTDecode>>endobj\n%%EOF'
  );
  const r = auditPdfImageExport(pdf, 'brochure.pdf');
  assert.equal(r.pageCount, 2);
  assert.equal(r.embeddedImageObjects, 2);
  assert.equal(r.hasCmykColorSpace, true);
  assert.equal(r.filters.DCTDecode, 2);
  assert.equal(r.recommendedDpi, 300);
});
