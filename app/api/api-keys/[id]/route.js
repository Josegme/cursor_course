import { NextResponse } from 'next/server';

// Simulamos la misma base de datos (en producción sería la misma instancia)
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

// PUT - Actualizar clave API
export async function PUT(request, { params }) {
  try {
    const { id } = params;
    const { name, description, permissions } = await request.json();

    const keyIndex = apiKeys.findIndex(key => key.id === id);
    
    if (keyIndex === -1) {
      return NextResponse.json(
        { error: 'Clave API no encontrada' },
        { status: 404 }
      );
    }

    if (!name) {
      return NextResponse.json(
        { error: 'El nombre es requerido' },
        { status: 400 }
      );
    }

    // Actualizar la clave API
    apiKeys[keyIndex] = {
      ...apiKeys[keyIndex],
      name,
      description: description || '',
      permissions: permissions || 'read'
    };

    return NextResponse.json(apiKeys[keyIndex]);
  } catch (error) {
    return NextResponse.json(
      { error: 'Error al actualizar la clave API' },
      { status: 500 }
    );
  }
}

// DELETE - Eliminar clave API
export async function DELETE(request, { params }) {
  try {
    const { id } = params;

    const keyIndex = apiKeys.findIndex(key => key.id === id);
    
    if (keyIndex === -1) {
      return NextResponse.json(
        { error: 'Clave API no encontrada' },
        { status: 404 }
      );
    }

    // Eliminar la clave API
    const deletedKey = apiKeys.splice(keyIndex, 1)[0];

    return NextResponse.json({ message: 'Clave API eliminada correctamente', deletedKey });
  } catch (error) {
    return NextResponse.json(
      { error: 'Error al eliminar la clave API' },
      { status: 500 }
    );
  }
}
