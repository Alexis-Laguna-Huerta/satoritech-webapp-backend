import express, { NextFunction } from "express";
import * as clientService from './service'
import { ApiResponse } from "../../shared/models/api-response.model";
import { HttpStatusCode } from "../../shared/models/http.model";
import { Client } from "./model";


export async function getClientsController(
    req: express.Request,
    res: express.Response,
    next: NextFunction
) {
    try {
        var result = await clientService.getAllClient()
        res
            .status(200)
            .send(<ApiResponse>{ status: HttpStatusCode.OK, message: "All Good!", data: result, });
    } catch (error) {
        next(error);
    }
}
export async function createClientController(
    req: express.Request,
    res: express.Response,
    next: NextFunction
) {
    try {
        const client = req.body;
        var result = await clientService.createClient(client);
        res
            .status(200)
            .send(<ApiResponse>{ status: HttpStatusCode.OK, message: "All Good!", data: result, });
    } catch (error) {
        next(error);
    }
}
export async function deleteClientController(
    req: express.Request,
    res: express.Response,
    next: NextFunction
) {
    try {
        const id = req.params.id;
        var result = await clientService.deletebyId(id);
        res.status(200).send(<ApiResponse>{ status: HttpStatusCode.OK, message: "All Good!", data: result });
    } catch (error) {
        next(error);
    }
}
export async function getByIdClientController(
    req: express.Request,
    res: express.Response,
    next: NextFunction
) {
    try {
        const id = req.params.id;
        const result = await clientService.getById(id);
            res
            .status(200).
            send(<ApiResponse>{ status: HttpStatusCode.OK, message: "All Good!", data: result });
       
    } catch (error) {
        next(error); 
    }
}
export async function updateClientController(
    req: express.Request, 
    res: express.Response, 
    next: NextFunction) {
    try {
      const clientData = req.body.clientData;
      const _id = req.body.client_id;
      
   
  
      let serviceResponse = await clientService.updateClient(clientData, _id);
      res.status(200).send({ status: HttpStatusCode.OK, message: "All Good!", data: serviceResponse });
    } catch (error) {
        next(error);
    }
  }