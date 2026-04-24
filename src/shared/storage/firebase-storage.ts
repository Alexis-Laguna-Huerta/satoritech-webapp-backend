
import { storage } from "../../shared/database/firebase";
import { BaseError } from "../../shared/classes/base-error";


export async function uploadPdfToStorage(
    base64Content: string,
    folio: string
): Promise<void> {
    // Decode base64 content to binary
    const binaryContent = Buffer.from(base64Content, "base64");

    // Upload the PDF to Firebase Storage
    const file = storage().file(`invoices/${folio}/${folio}.pdf`);
    const stream = file.createWriteStream({
        metadata: {
            contentType: "application/pdf",
        },
    });

    return new Promise<void>((resolve, reject) => {
        stream
            .on("finish", () => {
                console.log("PDF uploaded to Firebase Storage");
                resolve();
            })
            .on("error", (error) => {
                console.error("Error uploading PDF to Firebase Storage:", error);
                reject(error);
            })
            .end(binaryContent);
    });
}

export async function generateDownloadUrl(
    folio: string,
    fileName: string
): Promise<string> {
    try {
        const file = storage().file(`invoices/${folio}/${fileName}`);
        const [url] = await file.getSignedUrl({
            action: "read",
            expires: Date.now() + 100 * 365 * 24 * 60 * 60 * 1000, // Set to expire in 100 years
        });
        return url;
    } catch (error) {
        console.error("Error generating download URL:", error);
        throw new BaseError({ error: error, methodName: "generateDownloadUrl"});
        
    }
}

export async function uploadXmlToStorage(
    xmlContent: string,
    folio: string
): Promise<string> {
    try {
        // Convert the XML content to a Buffer
        const xmlBuffer = Buffer.from(xmlContent, "utf-8");

        // Upload the XML content to Firebase Storage
        const file = storage().file(`invoices/${folio}/${folio}.xml`);
        await file.save(xmlBuffer, {
            metadata: {
                contentType: "application/xml",
            },
        });

        console.log(`XML content uploaded to Firebase Storage`);
        const url = await generateDownloadUrl(folio, `${folio}.xml`);
        return url;
    } catch (error) {
        console.error("Error uploading XML to Firebase Storage:", error);
        throw new BaseError({ error: error, methodName: "uploadXmlToStorage"});

    }
}
