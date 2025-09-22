<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::table('users', function (Blueprint $table) {
            // Rendre les colonnes NULLABLE
            $table->string('nom')->nullable()->change();
            $table->string('prenom')->nullable()->change();
            $table->string('telephone')->nullable()->change();
            $table->string('adresse')->nullable()->change();
            $table->text('description')->nullable()->change();
            // Pour 'role', garder la valeur par défaut client
            $table->enum('role', ['client', 'employe', 'admin'])->default('client')->change();
        });
    }

    public function down()
    {
        Schema::table('users', function (Blueprint $table) {
            // Optionnel: revenir à non-nullable si besoin
            $table->string('nom')->nullable(false)->change();
            $table->string('prenom')->nullable(false)->change();
            $table->string('telephone')->nullable(false)->change();
            $table->string('adresse')->nullable(false)->change();
            $table->text('description')->nullable(false)->change();
            $table->enum('role', ['client', 'employe', 'admin'])->default('client')->change();
        });
    }
};
