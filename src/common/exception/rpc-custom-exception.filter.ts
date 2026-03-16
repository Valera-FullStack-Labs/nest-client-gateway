
import { Catch, RpcExceptionFilter, ArgumentsHost, ExceptionFilter } from '@nestjs/common';
import { Observable, throwError } from 'rxjs';
import { RpcException } from '@nestjs/microservices';


interface RpcErrorObject {
    statusCode: number | string;
    message: string;
}


@Catch(RpcException)
export class RpcCustomExceptionFilter implements ExceptionFilter {
    catch(exception: RpcException, host: ArgumentsHost){
        
        const ctx = host.switchToHttp();
        const response = ctx.getResponse();

        const rpcError = exception.getError();

        if(rpcError.toString().toLowerCase().includes('empty response')){
            return response.status(500).json({
                statusCode: 500,
                message: rpcError.toString().substring(0, rpcError.toString().indexOf('(') - 1),
            });
        }



        if(typeof rpcError === 'object' && 
            rpcError !== null && 'statusCode' in rpcError && 
            'message' in rpcError){
            const errorObj = rpcError as RpcErrorObject;
            const status = isNaN(Number(errorObj.statusCode)) ? 400 : Number(errorObj.statusCode);
            return response.status(status).json(errorObj);
        }

        response.status(400).json({
            statusCode: 400,
            message: rpcError,
        });
    }
}