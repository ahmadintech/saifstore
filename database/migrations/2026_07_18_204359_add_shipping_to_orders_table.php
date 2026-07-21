<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('orders', function (Blueprint $table) {
            $table->foreignUuid('shipping_location_id')->nullable()->constrained('shipping_locations')->nullOnDelete();
            $table->decimal('shipping_fee', 10, 2)->default(0);
            $table->string('tracking_number')->nullable()->unique();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('orders', function (Blueprint $table) {
            if (DB::getDriverName() !== 'sqlite') {
                $table->dropForeign(['shipping_location_id']);
            }
            $table->dropColumn(['shipping_location_id', 'shipping_fee', 'tracking_number']);
        });
    }
};
