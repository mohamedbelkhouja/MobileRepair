<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
public function up()
{
    Schema::create('devices', function (Blueprint $table) {
        $table->id();
        $table->string('type'); // e.g. Phone, Laptop
        $table->string('name'); // Model or brand
        $table->text('description')->nullable();
        $table->decimal('cost', 10, 2)->nullable();
        $table->boolean('under_warranty')->default(false);
        $table->enum('status', ['in_progress', 'fixable', 'unfixable'])->default('in_progress');
        
        $table->string('image')->nullable(); // stores image path

        $table->foreignId('client_id')->constrained('users')->onDelete('cascade'); // Device owner
        $table->foreignId('posted_by')->constrained('users')->onDelete('cascade'); // Worker/admin who added
        $table->foreignId('updated_by')->nullable()->constrained('users')->onDelete('set null'); // Last updater

        $table->timestamps();
    });
}


    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('devices');
    }
};
