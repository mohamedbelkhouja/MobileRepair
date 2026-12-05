<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Schema;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $this->call(AdminUserSeeder::class);

        if (Schema::hasTable('permissions') && Schema::hasTable('roles')) {
            $permissions = [
                'view devices',
                'create devices',
                'edit devices',
                'delete devices',
                'view products',
                'create products',
                'edit products',
                'delete products',
            ];

            foreach ($permissions as $permission) {
                Permission::firstOrCreate(['name' => $permission, 'guard_name' => 'web']);
            }

            $admin = Role::firstOrCreate(['name' => 'admin', 'guard_name' => 'web']);
            $employee = Role::firstOrCreate(['name' => 'employe', 'guard_name' => 'web']);
            $client = Role::firstOrCreate(['name' => 'client', 'guard_name' => 'web']);

            $admin->syncPermissions(Permission::all());
            $employee->syncPermissions([
                'view devices',
                'create devices',
                'edit devices',
                'view products',
            ]);
            $client->syncPermissions([
                'view devices',
                'view products',
            ]);
        }
    }
}
