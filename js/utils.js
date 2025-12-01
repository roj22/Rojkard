// Utility Functions

// Debounce function to limit render calls
const debounce = (func, wait) => {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
};

// Generate QR Code
const generateQRCode = (elementId, text) => {
    const el = document.getElementById(elementId);
    if (!el) return;
    el.innerHTML = ''; // Clear previous
    if (!text) return;

    new QRCode(el, {
        text: text,
        width: 128,
        height: 128,
        colorDark: "#000000",
        colorLight: "#ffffff",
        correctLevel: QRCode.CorrectLevel.H
    });
};

// Export to Image
const exportToImage = async (elementId, fileName) => {
    const element = document.getElementById(elementId);
    if (!element) return;

    try {
        const canvas = await html2canvas(element, {
            scale: 3, // High resolution
            useCORS: true,
            backgroundColor: null
        });

        const link = document.createElement('a');
        link.download = `${fileName}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
    } catch (err) {
        console.error('Export failed:', err);
        alert('Could not export image. Please try again.');
    }
};

// Mock Background Removal (Since we don't have a backend API key)
// In a real app, this would call remove.bg API
const removeBackgroundMock = (file) => {
    return new Promise((resolve) => {
        // Simulate processing delay
        setTimeout(() => {
            // Just return the original file for now, as we can't do client-side AI removal easily without heavy libraries
            // Ideally we would use @imgly/background-removal-data but it's too large for this snippet
            resolve(URL.createObjectURL(file));
        }, 1500);
    });
};
