<?php

namespace App\Exports;

use App\Models\Ticket;
use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\WithHeadings;

class TicketsExport implements FromCollection, WithHeadings
{
    public function collection()
    {
        return Ticket::select('id','name','email','phone','device','problem','created_at')->get();
    }

    public function headings(): array
    {
        return ['ID','Nom','Email','Téléphone','Appareil','Problème','Créé le'];
    }
}
