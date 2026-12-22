#!/usr/bin/env node
'use strict';

const fs = require('node:fs');
const path = require('node:path');

function auditPdfImageExport(buf, fileName) {
  const text = buf.toString('latin1');
  if (!text.startsWith('%PDF-')) {
    throw new Error(`Not a valid PDF file: ${fileName}`);
  }
  const pageCount = (text.match(/\/Type\s*\/Page\b(?!s)/g) || []).length;
  const imageObjects = (text.match(/\/Subtype\s*\/Image\b/g) || []).length;

  const colorSpaces = {
    DeviceRGB: (text.match(/\/DeviceRGB\b/g) || []).length,
    DeviceCMYK: (text.match(/\/DeviceCMYK\b/g) || []).length,
    DeviceGray: (text.match(/\/DeviceGray\b/g) || []).length,
    ICCBased: (text.match(/\/ICCBased\b/g) || []).length
  };

  const filters = {
    DCTDecode: (text.match(/\/DCTDecode\b/g) || []).length,
    FlateDecode: (text.match(/\/FlateDecode\b/g) || []).length,
    JPXDecode: (text.match(/\/JPXDecode\b/g) || []).length,
    JBIG2Decode: (text.match(/\/JBIG2Decode\b/g) || []).length,
    CCITTFaxDecode: (text.match(/\/CCITTFaxDecode\b/g) || []).length
  };

  const hasCmyk = colorSpaces.DeviceCMYK > 0;
  const recommendedFormat = imageObjects > 0 && filters.DCTDecode >= filters.FlateDecode ? 'JPG (92% quality)' : 'PNG (lossless crisp text/vectors)';

  return {
    file: path.basename(fileName),
    bytes: buf.byteLength,
    pageCount,
    embeddedImageObjects: imageObjects,
    colorSpaces,
    filters,
    hasCmykColorSpace: hasCmyk,
    recommendedExportFormat: recommendedFormat,
    recommendedDpi: pageCount > 20 ? 150 : 300,
    webTool: 'https://www.pdffields.com/pdf-to-jpg'
  };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const asJson = args.includes('--json');
  const target = args.find((a) => !a.startsWith('--'));
  if (!target) {
    console.error('Usage: pdf-image-export-audit <file.pdf> [--json]');
    process.exit(1);
  }
  const r = auditPdfImageExport(fs.readFileSync(target), target);
  if (asJson) console.log(JSON.stringify(r, null, 2));
  else {
    console.log(`${r.file} | Pages: ${r.pageCount} | Image XObjects: ${r.embeddedImageObjects} | CMYK: ${r.hasCmykColorSpace} | Recommended: ${r.recommendedExportFormat} @ ${r.recommendedDpi} DPI`);
    console.log(`Convert locally in browser: ${r.webTool}`);
  }
}

module.exports = { auditPdfImageExport };
