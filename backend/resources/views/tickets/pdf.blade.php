<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <style>
        body { 
            font-family: DejaVu Sans, sans-serif; 
            background-color: #f9f9f9;
            margin: 0;
            padding: 30px;
        }
        .ticket {
            background: #fff;
            border: 1px solid #ddd;
            border-radius: 12px;
            padding: 25px 30px;
            width: 100%;
            max-width: 600px;
            margin: 0 auto;
            box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        }
        h2 {
            text-align: center;
            color: #212EA0;
            margin-bottom: 20px;
            font-size: 24px;
        }
        .ticket p {
            margin: 10px 0;
            font-size: 15px;
            color: #333;
        }
        .ticket strong {
            color: #212EA0;
            display: inline-block;
            width: 130px;
        }
        .footer {
            margin-top: 25px;
            text-align: center;
            font-size: 13px;
            color: #777;
            border-top: 1px dashed #ccc;
            padding-top: 10px;
        }
    </style>
</head>
<body>
    <div class="ticket">
        <h2>🎟 Ticket de Support</h2>
        <p><strong>Numéro :</strong> {{ $ticket->ticket_number }}</p>
        <p><strong>Nom :</strong> {{ $ticket->name }}</p>
        <p><strong>Email :</strong> {{ $ticket->email }}</p>
        <p><strong>Téléphone :</strong> {{ $ticket->phone }}</p> 
        <p><strong>Appareil :</strong> {{ $ticket->device }}</p>
        <p><strong>Problème :</strong> {{ $ticket->problem }}</p>
        <p><strong>Date :</strong> {{ $ticket->created_at->format('d/m/Y H:i') }}</p>

        <div class="footer">
            Ce ticket a été généré automatiquement – Service Support
        </div>
    </div>
</body>
</html>
