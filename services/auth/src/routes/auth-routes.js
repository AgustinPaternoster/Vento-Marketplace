import { authController } from '../controllers/auth-controller.js';
import { signupSchema, signinSchema, userResponseSchema, updateUserSchema, deleteUserSchema, meResponseSchema, forgotPasswordSchema, forgotPasswordResponseSchema, resetPasswordSchema, resetPasswordResponseSchema } from '../schemas/auth-schemas.js';

async function authRoutes(fastify) {
  
  // Registro
fastify.post('/signup', { 
    schema: { 
      ...signupSchema, 
      response: { 201: userResponseSchema } 
    },
    handler: authController.signup 
  });

  // Login
  fastify.post('/signin', { 
    schema: signinSchema,
    handler: authController.signin
  });

  // Logout
  fastify.post('/logout', {
    handler: authController.logout
  });

  // Forgot Password
  fastify.post('/forgot-password', {
    schema: {
      body: forgotPasswordSchema.body,
      response: {
        200: forgotPasswordResponseSchema
      }
    },
    handler: authController.requestPasswordReset
  });

  // Reset Password
  fastify.post('/reset-password', {
    schema: {
      body: resetPasswordSchema.body,
      response: {
        200: resetPasswordResponseSchema
      }
    },
    handler: authController.resetPassword
  });

  // Current session
  fastify.get('/me', {
    schema: {
      response: { 200: meResponseSchema }
    },
    handler: authController.getMe
  });

  // Perfil (Protegido)
  fastify.get('/user/:id', {
    schema: {
        params: {
            type: 'object',
            properties: {
                id: { type: 'string', format: 'uuid' } // Validamos que el ID de la URL sea un UUID
            }
        }
    },
    handler: authController.getUserProfile
  });
  // Actualizar usuario
  fastify.put('/user/:id', {
    schema: updateUserSchema,
    handler: authController.updateUser
  });

  // Eliminar usuario
  fastify.delete('/user/:id', {
    schema: deleteUserSchema,
    handler: authController.deleteUser
  });
}

export default authRoutes;