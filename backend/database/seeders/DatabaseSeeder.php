<?php

use Spatie\Permission\Models\Role;
use Spatie\Permission\Models\Permission;

// Permissions pour devices et products
Permission::create(['name' => 'view devices']);
Permission::create(['name' => 'create devices']);
Permission::create(['name' => 'edit devices']);
Permission::create(['name' => 'delete devices']);

Permission::create(['name' => 'view products']);
Permission::create(['name' => 'create products']);
Permission::create(['name' => 'edit products']);
Permission::create(['name' => 'delete products']);

// Rôles
$admin = Role::create(['name' => 'admin']);
$employee = Role::create(['name' => 'employe']);
$client = Role::create(['name' => 'client']);

// Donner toutes les permissions à l'admin
$admin->givePermissionTo(Permission::all());

// Employé : accès limité
$employee->givePermissionTo([
    'view devices',
    'create devices',
    'edit devices',
    'view products',
]);

// Client : juste voir
$client->givePermissionTo([
    'view devices',
    'view products',
]);
