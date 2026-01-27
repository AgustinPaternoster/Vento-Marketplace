import bcrypt from 'bcrypt';

export const authController = {
  
  // --- REGISTRO ---
  signup: async (request, reply) => {
    const { 
      email, 
      password, 
      name, 
      lastNames,
      lat, 
      lng 
    } = request.body;
    
    const { pg, jwt } = request.server; 

    const hashedPassword = await bcrypt.hash(password, 10);

    try {
      const { rows } = await pg.query(
        `INSERT INTO users (name, last_names, email, password, location)
         VALUES ($1, $2, $3, $4, ST_SetSRID(ST_Point($5, $6), 4326))
         RETURNING id, email, name, last_names`,
        [name, lastNames, email, hashedPassword, lng, lat]
      );
      const newUser = rows[0];
      const userResponse = {
        id: newUser.id,
        email: newUser.email,
        name: newUser.name,
        lastNames: newUser.last_names
      };

      const token = jwt.sign({ id: userResponse.id, email: userResponse.email });

      reply.setCookie('token', token, {
        path: '/',
        httpOnly: true,
        secure: true,
        sameSite: 'lax'
      });

      reply.code(201).send({ 
        message: 'Bienvenido', 
        user: userResponse 
      });

    } catch (err) {
      if (err.code === '23505') {
        return reply.code(409).send({ message: 'El email ya está registrado' });
      }
      request.log.error(err);
      return reply.code(500).send({ message: 'Error interno del servidor' });
    }
  },
  // --- INICIO DE SESIÓN ---
  signin: async (request, reply) => {
    const { email, password } = request.body;
    const { pg, jwt } = request.server;

    const { rows } = await pg.query('SELECT * FROM users WHERE email = $1', [email]);

    if (rows.length === 0) {
      return reply.code(401).send({ message: 'Credenciales inválidas' });
    }

    const user = rows[0];
    const match = await bcrypt.compare(password, user.password);

    if (!match) {
      return reply.code(401).send({ message: 'Credenciales inválidas' });
    }

    const token = jwt.sign({ id: user.id, email: user.email });

    reply.setCookie('token', token, {
      path: '/',
      httpOnly: true,
      secure: true,
      sameSite: 'lax'
    });
    return { 
      message: 'Login exitoso', 
      user: { 
        id: user.id, 
        email: user.email, 
        name: user.name,
        lastNames: user.last_names
      } 
    };
  },
  // --- CERRAR SESIÓN ---
  logout: async (_request, reply) => {
    reply.clearCookie('token', { path: '/' });
    return { message: 'Sesión cerrada' };
  },
  // --- ACTUALIZAR PERFIL ---
  updateUser: async (request, reply) => {
    const { id } = request.params;
    const { name, lastNames, lat, lng } = request.body;
    const { pg } = request.server;

    // 1. Verificar que el usuario autenticado sea el dueño del perfil
    await request.jwtVerify();
    if (request.user.id !== id) {
      return reply.code(403).send({ message: 'No tienes permiso para actualizar este perfil' });
    }

    try {
      const { rows } = await pg.query(
        `UPDATE users 
         SET name = $1, last_names = $2, location = ST_SetSRID(ST_Point($3, $4), 4326)
         WHERE id = $5
         RETURNING id, name, last_names, email`,
        [name, lastNames, lng, lat, id]
      );

      if (rows.length === 0) {
        return reply.code(404).send({ message: 'Usuario no encontrado' });
      }

      return { message: 'Perfil actualizado', user: rows[0] };
    } catch (err) {
      request.log.error(err);
      return reply.code(500).send({ message: 'Error al actualizar el usuario' });
    }
  },

  // --- ELIMINAR CUENTA ---
  deleteUser: async (request, reply) => {
    const { id } = request.params;
    const { pg } = request.server;

    await request.jwtVerify();
    if (request.user.id !== id) {
      return reply.code(403).send({ message: 'No tienes permiso para eliminar esta cuenta' });
    }

    const { rowCount } = await pg.query('DELETE FROM users WHERE id = $1', [id]);

    if (rowCount === 0) {
      return reply.code(404).send({ message: 'Usuario no encontrado' });
    }

    // Al eliminar la cuenta, limpiamos la cookie de sesión
    reply.clearCookie('token', { path: '/' });
    return { message: 'Cuenta eliminada exitosamente' };
  },
  // --- PERFIL DE USUARIO ---
  getUserProfile: async (request, reply) => {
    const { id } = request.params;
    const { pg } = request.server;
    let viewerId = null;
    
    try {
      await request.jwtVerify();
      viewerId = request.user.id;
    } catch (err) {
      viewerId = null;
    }

    const { rows } = await pg.query(
      `SELECT
        id, email, name, last_names, avatar_url,
        ST_X(location::geometry) as lng,
        ST_Y(location::geometry) as lat
       FROM users WHERE id = $1`,
      [id]
    );

    if (rows.length === 0) {
      return reply.code(404).send({ message: 'Usuario no encontrado' });
    }

    const userTarget = rows[0];
    const isOwner = viewerId === userTarget.id;
    if (!isOwner) {
        return {
            id: userTarget.id,
            name: userTarget.name,
            lastNames: userTarget.last_names,
            avatarUrl: userTarget.avatar_url,
            isPublicView: true
        };
    }
    
    return {
        id: userTarget.id,
        name: userTarget.name,
        lastNames: userTarget.last_names,
        email: userTarget.email,
        avatarUrl: userTarget.avatar_url,
        coordinates: {
            lat: userTarget.lat,
            lng: userTarget.lng
        },
        isOwnerView: true
    };
  }
};
