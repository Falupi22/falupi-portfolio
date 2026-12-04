# Connects the contact form to Resend on THIS computer, reusing the Resend key that the
# monthly folder-scan job already stores (encrypted for your Windows account).
# It writes .env (git-ignored) and never prints the key.
#
#   powershell -ExecutionPolicy Bypass -File scripts\setup-contact-email.ps1 [-To you@example.com]
#
# For the live site on Railway, set the same RESEND_API_KEY and CONTACT_TO as service Variables.
param(
    [string]$To = 'talfru22@gmail.com',
    [string]$KeyFile = 'C:\Libraries\Claude\folder-scan\resend-key.txt'
)
$ErrorActionPreference = 'Stop'
if (-not (Test-Path $KeyFile)) { throw "No stored Resend key at $KeyFile. Put your key in .env by hand instead (see .env.example)." }

$secure = Get-Content $KeyFile | ConvertTo-SecureString
$key = [Runtime.InteropServices.Marshal]::PtrToStringAuto([Runtime.InteropServices.Marshal]::SecureStringToBSTR($secure))

$envFile = Join-Path (Split-Path $PSScriptRoot -Parent) '.env'
@(
    '# Local only (git-ignored). On Railway set the same values as service Variables.',
    "RESEND_API_KEY=$key",
    "CONTACT_TO=$To",
    '# onboarding@resend.dev can only deliver to the email your Resend account is registered with.',
    'CONTACT_FROM=Portfolio <onboarding@resend.dev>'
) | Set-Content -Path $envFile -Encoding utf8
Remove-Variable key
Write-Host "Contact form configured: messages go to $To (written to $envFile)."
