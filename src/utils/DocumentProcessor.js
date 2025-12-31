import * as pdfjsLib from 'pdfjs-dist';

// Set worker source using Vite's ?url import to ensure local bundling
import pdfWorker from 'pdfjs-dist/build/pdf.worker.min.js?url';
pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker;

export const extractTextFromPdf = async (file) => {
    try {
        const arrayBuffer = await file.arrayBuffer();
        const loadingTask = pdfjsLib.getDocument(arrayBuffer);
        const pdf = await loadingTask.promise;

        let fullText = '';

        for (let i = 1; i <= pdf.numPages; i++) {
            const page = await pdf.getPage(i);
            const textContent = await page.getTextContent();
            const pageText = textContent.items.map(item => item.str).join(' ');
            fullText += pageText + ' ';
        }

        const trimmedText = fullText.trim();
        if (trimmedText.length < 50) { // arbitrary threshold for "mostly empty"
            throw new Error("Uploaded PDF is scanned or unreadable. Please upload a text-based PDF.");
        }

        return trimmedText;
    } catch (error) {
        console.error("Error extracting text from PDF:", error);
        throw error; // Re-throw the specific error
    }
};
