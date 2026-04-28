# Migración a PostgreSQL - Instrucciones

## ✅ Cambios Realizados

1. **Instalación de pg**: Se instaló el paquete `pg` (node-postgres)
2. **Configuración de conexión**: `db/connection.js` ahora usa PostgreSQL
3. **Archivo .env**: Configurado con credenciales de PostgreSQL
4. **Modelos actualizados**: Todos los modelos usan sintaxis de PostgreSQL (`$1, $2, etc.`)
5. **Controladores actualizados**: Todos los controladores usan `db.query()` en lugar de `db.execute()` o `db.query()` con `?`
6. **Esquema SQL**: Creado en `db/schema.sql` con sintaxis correcta de PostgreSQL

## 🔧 Configuración Requerida

### 1. Asegúrate de que PostgreSQL esté corriendo

En Windows, verifica que el servicio de PostgreSQL esté iniciado:
```powershell
Get-Service postgresql*
```

### 2. Crear la base de datos

Entra a PostgreSQL y crea la base de datos `gimnasio`:

```sql
CREATE DATABASE gimnasio;
```

O usa el comando:
```powershell
cd C:\IngenieriaSoftwareII\IngSoftwareGym\Backend
$env:PGPASSWORD="admin123"
psql -h localhost -U postgres -c "CREATE DATABASE gimnasio;"
```

### 3. Ejecutar el esquema SQL

```powershell
cd C:\IngenieriaSoftwareII\IngSoftwareGym\Backend
$env:PGPASSWORD="admin123"
psql -h localhost -U postgres -d gimnasio -f db/schema.sql
```

### 4. Verificar la conexión

```powershell
cd C:\IngenieriaSoftwareII\IngSoftwareGym\Backend
node test-db.js
```

## 📝 Archivos Modificados

- `Backend/package.json` - Agregado `pg`
- `Backend/.env` - Nueva configuración
- `Backend/db/connection.js` - Nueva conexión PostgreSQL
- `Backend/db/schema.sql` - Esquema de base de datos
- `Backend/models/usuarios.model.js` - Sintaxis PostgreSQL
- `Backend/models/clases.model.js` - Sintaxis PostgreSQL
- `Backend/models/horarios.model.js` - Sintaxis PostgreSQL
- `Backend/models/reservas.model.js` - Sintaxis PostgreSQL
- `Backend/models/roles.model.js` - Sintaxis PostgreSQL
- `Backend/models/asistencias.model.js` - Sintaxis PostgreSQL
- `Backend/models/cliente.model.js` - Sintaxis PostgreSQL
- `Backend/controllers/*.js` - Todos los controladores actualizados

## 🎯 Credenciales por Defecto

- **Usuario**: admin
- **Contraseña**: admin123
- **Rol**: Administrador

## 🚀 Ejecutar el Proyecto

### Backend:
```powershell
cd C:\IngenieriaSoftwareII\IngSoftwareGym\Backend
npm install
npm run dev
```

### Frontend:
```powershell
cd C:\IngenieriaSoftwareII\IngSoftwareGym\Frontend
npm install
npm run dev
```

## ✅ Diferencias de Sintaxis

| SQLite/MySQL | PostgreSQL (pg) |
|--------------|-----------------|
| `?` (parámetros) | `$1, $2, etc.` |
| `db.get()`, `db.all()` | `db.query()` |
| `this.lastID` | `result.rows[0].id` |
| `this.changes` | `result.rowCount` |
| `AUTOINCREMENT` | `SERIAL` |
| `CURDATE()` | `CURRENT_DATE` |
| `DATE_SUB()` | `CURRENT_DATE - INTERVAL 'n days'` |
| `CONCAT(a, b)` | `CONCAT(a, ' ', b)` |
| `IF(cond, a, b)` | `CASE WHEN cond THEN a ELSE b END` |

## ⚠️ Notas Importantes

1. El frontend NO necesita cambios - se comunica via API REST
2. La base de datos debe estar corriendo antes de iniciar el backend
3. Asegúrate de que las credenciales en `.env` coincidan con tu instalación de PostgreSQL
4. El usuario de PostgreSQL debe tener permisos para crear la base de datos o debes crearla manualmente

## 🧪 Probar la Migración

1. Inicia PostgreSQL
2. Crea la base de datos `gimnasio`
3. Ejecuta el esquema SQL
4. Inicia el backend: `cd Backend && npm run dev`
5. Inicia el frontend: `cd Frontend && npm run dev`
6. Intenta hacer login con: admin / admin123
