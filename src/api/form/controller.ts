import express, { NextFunction } from "express";
import * as formService from './service'
import { ApiResponse } from "../../shared/models/api-response.model";
import { HttpStatusCode } from "../../shared/models/http.model";


export async function sendWelcomeFormController(
    req: express.Request,
    res: express.Response,
    next: NextFunction
) {
    try {
        var result = await formService.sendWelcomeForm(req.body.name);
        res
            .status(200)
            .send(<ApiResponse>{ status: HttpStatusCode.OK, message: "All Good!", data: result, });
    } catch (error) {
        next(error);
    }
}
