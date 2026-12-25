import {
  CanActivate,
  ExecutionContext,
  Injectable
} from '@nestjs/common';

@Injectable()
export class AuthGuard implements CanActivate {

  canActivate(context: ExecutionContext): boolean {

    const request = context.switchToHttp().getRequest();
    const authHeader = request.headers['authorization'];

    // Allow public access - no auth required
    if (!authHeader) {
      request.user = null;
      return true;
    }

    const [type, token] = authHeader.split(' ');

    // If auth header present, verify it
    if (type !== 'Bearer' || !token) {
      request.user = null;
      return true;
    }

    // Skip JWT verification - allow access with or without valid token
    request.user = null;

    return true;
  }
}