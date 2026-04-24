import { BaseError } from "../../shared/classes/base-error";
import { connect, getMongoId } from "../../shared/database/mongodb";
import { HttpStatusCode } from "../../shared/models/http.model";

import { Client } from "./model";

export async function getAllClient() {
    try {
        const database = await connect();
        const dbRef = database.collection("client");
        var products = await dbRef.find().sort({ $natural: -1 }).toArray();
        return products;
    } catch (error) {
        throw new BaseError({ error: error, methodName: "getAllClient", log: "Additional info"});
    }
}

export async function createClient(client: Client) {
    try {
        const database = await connect();
        const dbRef = database.collection("client");
        let clientObject: Client = {
            name: client.name,
            phone: client.phone,
            email: client.email,
            rfc: client.rfc,
            address: client.address,
            billingUse: client.billingUse,
            creationDate: new Date()
        }
        await dbRef.insert(clientObject);
        return clientObject;
    } catch (error) {
        throw new BaseError({ error: error, methodName: "reateuser", log: "Additional info"});
    }
}

export async function deletebyId(id: string) {
    try {
        const database = await connect();
        const dbRef = database.collection("client");
        const clientToDelete = await dbRef.findOne({ _id: getMongoId(id) });
        if(clientToDelete !==  null) {
            await dbRef.deleteOne({ _id: getMongoId(id) });
            return "se elimino el cliente con id " + clientToDelete?._id; 
        }else {
             throw new BaseError({httpCode: HttpStatusCode.NOT_FOUND, methodName: "deletebyId", log: "Additional info" });
        }

    } catch (error) {
        if((error instanceof BaseError)){
            throw error
        }
        throw new BaseError({ error: error,  methodName: "deletebyId", log: "Additional info" });
    }
}

export async function getById(id: string) {
    try {
        const database = await connect();
        const dbRef = database.collection("client");
        const clientByid = await dbRef.findOne({ _id: getMongoId(id) });

        if(clientByid !== null) {
            return clientByid;
        } else {
            throw new BaseError({httpCode: HttpStatusCode.NOT_FOUND, methodName: "getById", log: "Additional info" });
        }

       
    } catch (error) {
        throw new BaseError({ error: error, methodName: "getById", log: "Additional info"});
    }
}

export async function updateClient(clientData: Client, id: string) {
    try {
        if (clientData == null || clientData == undefined && id == null || id == undefined) {
        throw new BaseError({httpCode: HttpStatusCode.BAD_REQUEST,  methodName: "updateClient",  log: "Additional info"});
       }
        const database = await connect();
        const dbRef = database.collection("client");
        const response = await dbRef.update({ _id :  getMongoId(id)}, {$set: clientData} )
   return response
    } catch(error) {
        throw new BaseError({ error: error, methodName: "updateProduct", log: "Additional info"});
    }
    
}