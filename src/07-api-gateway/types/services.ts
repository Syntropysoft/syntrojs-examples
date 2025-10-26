/**
 * Service Types
 * 
 * Type definitions for microservices communication via NATS
 */

export interface ServiceRequest<T = any> {
  service: string;
  action: string;
  data?: T;
  correlationId?: string;
}

export interface ServiceResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  correlationId?: string;
}

export interface ServiceHandler<TRequest = any, TResponse = any> {
  (request: ServiceRequest<TRequest>): Promise<ServiceResponse<TResponse>>;
}
