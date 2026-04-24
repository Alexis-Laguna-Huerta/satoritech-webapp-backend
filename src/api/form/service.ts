import { BaseError } from "../../shared/classes/base-error";
import { connect, getMongoId } from "../../shared/database/mongodb";
import { HttpStatusCode } from "../../shared/models/http.model";
import { encryptData, decryptData } from "../../shared/utils/encryption.util";

export async function sendWelcomeForm(encryptedName: string) {
    try {
        // Desencriptar
        const name = decryptData(encryptedName);
        console.log('Decrypted name:', name);

        // Conexión a BD
        const database = await connect();
        const dbRef = database.collection("folio");

        // Buscar y actualizar
        const folioDoc: any = await dbRef.findOneAndUpdate(
            { _id: "welcome_form" },
            { $inc: { seq: 1 } },
            { returnDocument: 'after', upsert: true }
        );

        const seq = folioDoc?.value?.seq || folioDoc?.seq || 1;

        // Rellenamos a 4 dígitos
        const folioStr = seq.toString().padStart(4, '0');

        // Encriptar
        const encryptedFolio = encryptData(folioStr);

        return { folio: encryptedFolio };
    } catch (error) {
        throw new BaseError({ error: error, methodName: "sendWelcomeForm", log: "" });
    }
}
