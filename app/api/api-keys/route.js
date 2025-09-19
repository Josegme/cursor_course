import { NextResponse } from 'next/server';

// Simulamos una base de datos en memoria (en producción usarías una DB real)
let apiKeys = [
  {
    id: '1',
    name: 'Clave de Desarrollo',
    description: 'Clave para desarrollo local',
    key: 'ak_dev_1234567890abcdef',
    permissions: 'read',
    createdAt: new Date('2024-01-15').toISOString()
  },
  {
    id: '2',
    name: 'Clave de Producción',
    description: 'Clave para el entorno de producción',
    key: 'ak_prod_fedcba0987654321',
    permissions: 'admin',
    createdAt: new Date('2024-01-20').toISOString()
  }
];

// GET - Obtener todas las claves API
export async function GET() {
  try {
    return NextResponse.json(apiKeys);
  } catch (error) {
    return NextResponse.json(
      { error: 'Error al obtener las claves API' },
      { status: 500 }
    );
  }
}

// POST - Crear nueva clave API
export async function POST(request) {
  try {
    const { name, description, permissions } = await request.json();

    if (!name) {
      return NextResponse.json(
        { error: 'El nombre es requerido' },
        { status: 400 }
      );
    }

    // Generar una clave API única
    const generateApiKey = () => {
      const prefix = 'ak_';
      const randomString = Math.random().toString(36).substring(2, 15) + 
                          Math.random().toString(36).substring(2, 15);
      return prefix + randomString;
    };

    const newApiKey = {
      id: Date.now().toString(),
      name,
      description: description || '',
      key: generateApiKey(),
      permissions: permissions || 'read',
      createdAt: new Date().toISOString()
    };

    apiKeys.push(newApiKey);

    return NextResponse.json(newApiKey, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Error al crear la clave API' },
      { status: 500 }
    );
  }
}
