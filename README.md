# pdf-image-export-audit

Zero-dependency Node.js CLI to inspect PDF page geometry, embedded `/Subtype /Image` XObjects, color spaces (`/DeviceRGB`, `/DeviceCMYK`, `/DeviceGray`), and stream filters (`/DCTDecode`, `/FlateDecode`, `/JPXDecode`, `/JBIG2Decode`) locally before exporting PDF pages to JPG or PNG.

## Usage

```bash
node index.js document.pdf [--json]
```

## Browser-Local PDF to JPG & PNG Converter

Convert PDF pages to high-DPI JPG or PNG images locally in your browser with zero file uploads:
https://www.pdffields.com/pdf-to-jpg

## License

MIT
