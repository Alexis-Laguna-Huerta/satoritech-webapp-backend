import { BaseError } from "../../shared/classes/base-error";
import { connect, getMongoId } from "../../shared/database/mongodb";
import { HttpStatusCode } from "../../shared/models/http.model";
import { encryptData, decryptData } from "../../shared/utils/encryption.util";

export async function sendWelcomeForm(encryptedName: string) {
    try {
        // Desencriptamos el nombre
        const name = decryptData(encryptedName);
        console.log('Decrypted name:', name);

        // Nos conectamos a la BD y usamos la colección "folio"
        const database = await connect();
        const dbRef = database.collection("folio");

        // Buscamos y actualizamos el folio atómicamente
        const folioDoc: any = await dbRef.findOneAndUpdate(
            { _id: "welcome_form" },
            { $inc: { seq: 1 } },
            { returnDocument: 'after', upsert: true }
        );

        // Dependiendo de la versión del driver de MongoDB, el documento viene en .value o directamente
        const seq = folioDoc?.value?.seq || folioDoc?.seq || 1;

        // Rellenamos a 4 dígitos (ej: 0001)
        const folioStr = seq.toString().padStart(4, '0');

        // Encriptamos el folio
        const encryptedFolio = encryptData(folioStr);

        return { folio: encryptedFolio };
    } catch (error) {
        throw new BaseError({ error: error, methodName: "sendWelcomeForm", log: "" });
    }
}
