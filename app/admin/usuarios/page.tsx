import {UsuariosTable} from "@/features/admin/usuarios/UsuariosTable/UsuariosTable";
import {columns} from "@/features/admin/usuarios/UsuariosTable/UsuariosTableColumns";
import {Usuario} from "@/lib/types";

async function getUsers(): Promise<Usuario[]> {
    // Fetch data from your API here.
    const adminUser: Usuario = {
        id: 1,
        ci: "1234567-8",
        email: "john.doe@example.com",
        passwordHash: "hashedpassword",
        nombre: "John Doe",
        telefono: "099123456",
        direccion: "123 Admin St",
        rol: {id: 1, nombre: "cliente", descripcion: "Cliente de la plataforma"},
        creador: null as any,
        creadoEn: new Date(),
    };
    adminUser.creador = adminUser;

    return [
        adminUser,
        {
            id: 2,
            ci: "8765432-1",
            email: "jane.smith@example.com",
            passwordHash: "hashedpassword",
            nombre: "Jane Smith",
            telefono: "098765432",
            direccion: "456 Client Ave",
            rol: {id: 2, nombre: "administrador", descripcion: "Administrador del sistema"},
            creador: adminUser,
            creadoEn: new Date(),
        },
        // ...more users
    ]
}

export default async function AccountManagement() {
    const data = await getUsers()
    return (
        <div className="hidden h-full flex-1 flex-col space-y-8 p-8 md:flex">
            <div className="flex items-center justify-between space-y-2">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">Gestión de Cuentas</h2>
                    <p className="text-muted-foreground">
                        Administra las cuentas de usuario de la aplicación desde este panel.
                    </p>
                </div>
            </div>
            <UsuariosTable columns={columns} data={data}/>
        </div>
    )
}
