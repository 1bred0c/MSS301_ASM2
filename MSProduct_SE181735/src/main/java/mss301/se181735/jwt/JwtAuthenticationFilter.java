package mss301.se181735.jwt;

import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import org.springframework.web.method.HandlerMethod;
import org.springframework.web.servlet.HandlerInterceptor;

import java.util.HashMap;
import java.util.Map;

@Component
@RequiredArgsConstructor
public class JwtAuthenticationFilter implements HandlerInterceptor {

    private final JwtUtil jwtUtil;
    public static final String AUTH_USER_ATTRIBUTE = "authUser";
    @Override
    public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler) throws Exception {
        if ("OPTIONS".equalsIgnoreCase(request.getMethod())) {
            return true;
        }

        if (!(handler instanceof HandlerMethod)) {
            return true;
        }

        HandlerMethod handlerMethod = (HandlerMethod) handler;
        RequireAuth requireAuth = handlerMethod.getMethodAnnotation(RequireAuth.class);

        if (requireAuth == null) {
            return true;
        }

        String authHeader = request.getHeader("Authorization");
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            sendErrorResponse(response, 401, "Missing or invalid Authorization header");
            return false;
        }

        String token = authHeader.substring(7);

        if (!jwtUtil.validateToken(token)) {
            sendErrorResponse(response, 401, "Invalid or expired token");
            return false;
        }

        String email = jwtUtil.extractUsername(token);
        String role = jwtUtil.extractRole(token); // Already handles ROLE_ prefix removal

        AuthUser authUser = new AuthUser(email, role);

        String[] requiredRoles = requireAuth.roles();
        if (requiredRoles.length > 0) {
            boolean hasPermission = false;
            for (String requiredRole : requiredRoles) {
                if (requiredRole.equalsIgnoreCase(role)) {
                    hasPermission = true;
                    break;
                }
            }
            if (!hasPermission) {
                sendErrorResponse(response, 403, "Access denied. Required roles: " + String.join(", ", requiredRoles));
                return false;
            }
        }

        request.setAttribute(AUTH_USER_ATTRIBUTE, authUser);
        return true;
    }

    private void sendErrorResponse(HttpServletResponse response, int status, String message) throws Exception {
        response.setStatus(status);
        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");

        Map<String, Object> errorBody = new HashMap<>();
        errorBody.put("error", message);
        errorBody.put("status", status);
        errorBody.put("timestamp", System.currentTimeMillis());

        ObjectMapper mapper = new ObjectMapper();
        response.getWriter().write(mapper.writeValueAsString(errorBody));
    }
}
