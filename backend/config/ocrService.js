const Tesseract = require('tesseract.js');
const pdfParse = require('pdf-parse');
const fs = require('fs').promises;
const path = require('path');

exports.extractTextFromImage = async (imagePath) => {
  try {
    const { data: { text } } = await Tesseract.recognize(imagePath, 'eng');
    return text;
  } catch (error) {
    console.error('OCR Error:', error);
    return '';
  }
};

exports.extractTextFromPDF = async (pdfPath) => {
  try {
    const dataBuffer = await fs.readFile(pdfPath);
    const data = await pdfParse(dataBuffer);
    return data.text;
  } catch (error) {
    console.error('PDF Parse Error:', error);
    return '';
  }
};

exports.processDocument = async (filePath) => {
  const ext = path.extname(filePath).toLowerCase();
  
  if (['.jpg', '.jpeg', '.png'].includes(ext)) {
    return await exports.extractTextFromImage(filePath);
  } else if (ext === '.pdf') {
    return await exports.extractTextFromPDF(filePath);
  }
  
  return '';
};
