<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Bienvenue sur RepairMobile</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            background: #f4f4f4;
            padding: 20px;
        }
        .email-container {
            background: white;
            max-width: 600px;
            margin: auto;
            padding: 30px;
            border-radius: 10px;
            box-shadow: 0 5px 10px rgba(0,0,0,0.1);
        }
        .header {
            font-size: 24px;
            margin-bottom: 20px;
            color: #333;
        }
        .highlight {
            font-weight: bold;
            background: #eee;
            padding: 10px;
            display: inline-block;
            border-radius: 5px;
        }
        .footer {
            margin-top: 30px;
            font-size: 14px;
            color: #888;
        }
    </style>
</head>
<body>
    <div class="email-container">
        <div class="header">Bonjour {{ $user->prenom }},</div>

        <p>Votre compte a bien été créé.</p>

        <p>Voici votre mot de passe :</p>
        <p class="highlight">{{ $password }}</p>

        <p>Merci d'utiliser notre application <strong>RepairMobile</strong>.</p>

        <div class="footer">
            — L'équipe RepairMobile
        </div>
    </div>
</body>
</html>
