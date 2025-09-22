<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Str;
use App\Models\Ticket;
use Barryvdh\DomPDF\Facade\Pdf; 

class TicketController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name'    => 'required|string|max:255',
            'email'   => 'required|email',
            'phone'   => 'required|string|max:20',
            'device'  => 'required|string|max:255',
            'problem' => 'required|string',
        ]);

        $ticketNumber = strtoupper(Str::random(8));

        $ticket = Ticket::create([
            'name'          => $validated['name'],
            'email'         => $validated['email'],
            'phone'         => $validated['phone'],
            'device'        => $validated['device'],
            'problem'       => $validated['problem'],
            'ticket_number' => $ticketNumber,
        ]);

        $folder = storage_path('app/public/tickets');
        if (!file_exists($folder)) {
            mkdir($folder, 0755, true);
        }

        $filePath = $folder . '/' . $ticket->ticket_number . '.pdf';

        try {
            $pdf = Pdf::loadView('tickets.pdf', compact('ticket')); 
            $pdf->save($filePath);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Erreur lors de la génération du PDF',
                'error'   => $e->getMessage()
            ], 500);
        }

        return response()->json([
            'message'       => 'Ticket créé avec succès',
            'ticket_number' => $ticket->ticket_number,
            'pdf_url'       => asset('storage/tickets/' . $ticket->ticket_number . '.pdf')
        ]);
    }
}
