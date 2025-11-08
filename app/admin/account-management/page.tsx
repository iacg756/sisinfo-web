import {UserTable, columns} from "../../../components/admin/user-table"

async function getUsers(): Promise<any[]> {
    // Fetch data from your API here.
    return [
        {
            id: "728ed52f",
            name: "John Doe",
            email: "john.doe@example.com",
            role: "cliente",
        },
        {
            id: "489e1d42",
            name: "Jane Smith",
            email: "jane.smith@example.com",
            role: "administrador",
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
            <UserTable columns={columns} data={data}/>
        </div>
    )
}
