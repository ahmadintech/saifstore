<?php

namespace App\Console\Commands;

use Illuminate\Console\Attributes\Description;
use Illuminate\Console\Attributes\Signature;
use Illuminate\Console\Command;

#[Signature('app:migrate-data')]
#[Description('Command description')]
class MigrateData extends Command
{
    /**
     * Execute the console command.
     */
    public function handle()
    {
        $tables = \DB::connection('sqlite')->select("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' AND name != 'migrations'");
        
        \DB::connection('mysql')->statement('SET FOREIGN_KEY_CHECKS=0;');
        
        foreach ($tables as $table) {
            $tableName = $table->name;
            $this->info("Migrating table: $tableName");
            
            \DB::connection('mysql')->table($tableName)->truncate();
            
            $rows = \DB::connection('sqlite')->table($tableName)->get();
            
            $chunks = $rows->chunk(500);
            foreach ($chunks as $chunk) {
                // Convert stdClass objects to arrays
                $data = $chunk->map(function ($item) {
                    return (array) $item;
                })->toArray();
                
                \DB::connection('mysql')->table($tableName)->insert($data);
            }
        }
        
        \DB::connection('mysql')->statement('SET FOREIGN_KEY_CHECKS=1;');
        
        $this->info('Data migration from SQLite to MySQL completed successfully.');
    }
}
