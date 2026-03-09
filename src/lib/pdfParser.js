// Convert the file to a base64 string so we can send it directly to Gemini
export const extractTextFromPDF = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      // FileReader returns a data URL like data:application/pdf;base64,...
      const base64String = reader.result.split(',')[1];
      resolve(base64String);
    };
    reader.onerror = (error) => {
      console.error("File Reading Error:", error);
      reject(new Error("Failed to read the file."));
    };
    reader.readAsDataURL(file);
  });
};
