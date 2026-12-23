# Dedikodu'nun kalıcı imza anahtarını oluşturur.
# Anahtar ve şifresi proje klasörünün DIŞINDA durur, GitHub'a gitmez.
# Çalıştırmak için: npm run imza
param(
    [string]$Klasor = (Join-Path $env:USERPROFILE '.dedikodu-imza'),
    [SecureString]$Sifre
)
$ErrorActionPreference = 'Stop'

function ConvertTo-Text([SecureString]$s) {
    $p = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($s)
    try { [Runtime.InteropServices.Marshal]::PtrToStringBSTR($p) }
    finally { [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($p) }
}

$anahtar = Join-Path $Klasor 'dedikodu.jks'
$ayar = Join-Path $Klasor 'imza.properties'
if ((Test-Path $anahtar) -or (Test-Path $ayar)) {
    Write-Host "Anahtar zaten var, dokunulmadı: $Klasor" -ForegroundColor Yellow
    exit 1
}
$keytool = if ($env:JAVA_HOME) { Join-Path $env:JAVA_HOME 'bin\keytool.exe' }
if (-not $keytool -or -not (Test-Path $keytool)) {
    Write-Host 'Java bulunamadı. VS Code''u kapatıp açtıktan sonra yeniden dene.' -ForegroundColor Red
    exit 1
}

Write-Host ''
Write-Host 'Kalıcı imza için bir şifre belirle.'
Write-Host 'En az 8 karakter olsun. Harf ve rakam kullan; Türkçe harf (ç ğ ı ö ş ü) ve boşluk kullanma.'
Write-Host 'Yazarken yalnızca yıldız görünür.'
Write-Host ''
while ($true) {
    $s1 = if ($Sifre) { $Sifre } else { Read-Host 'Şifre' -AsSecureString }
    $sifreMetni = ConvertTo-Text $s1
    $sorun = if ($sifreMetni -cnotmatch '^[A-Za-z0-9!@%*_+=.,-]{8,}$') {
        'Şifre en az 8 karakter olmalı; yalnızca harf, rakam ve ! @ % * _ + = . , - kullanılabilir.'
    } elseif (-not $Sifre -and (ConvertTo-Text (Read-Host 'Şifre (yeniden)' -AsSecureString)) -cne $sifreMetni) {
        'İki şifre aynı değil.'
    }
    if (-not $sorun) { break }
    Write-Host $sorun -ForegroundColor Red
    if ($Sifre) { exit 1 }
}

New-Item -ItemType Directory -Force $Klasor | Out-Null
# Şifre komut satırında görünmesin diye ortam değişkeniyle verilir.
$env:DEDIKODU_SIFRE = $sifreMetni
try {
    # keytool bilgi satırlarını hata kanalına yazar; başarıyı çıkış kodu söyler.
    $ErrorActionPreference = 'Continue'
    & $keytool -genkeypair -keystore $anahtar -storetype PKCS12 -alias dedikodu -keyalg RSA -keysize 4096 `
        -validity 10950 -dname 'CN=Dedikodu' -storepass:env DEDIKODU_SIFRE
    $kod = $LASTEXITCODE
} finally {
    Remove-Item Env:\DEDIKODU_SIFRE
    $ErrorActionPreference = 'Stop'
}
if ($kod -ne 0 -or -not (Test-Path $anahtar)) {
    Write-Host 'Anahtar oluşturulamadı.' -ForegroundColor Red
    exit 1
}
[IO.File]::WriteAllLines($ayar, @('anahtar=dedikodu.jks', 'takmaAd=dedikodu', "sifre=$sifreMetni"))
# Klasörü yalnızca bu kullanıcı açabilsin.
& icacls $Klasor /inheritance:r /grant:r "$($env:USERDOMAIN)\$($env:USERNAME):(OI)(CI)F" | Out-Null

Write-Host ''
Write-Host 'Kalıcı imza hazır.' -ForegroundColor Green
Write-Host "Yeri: $Klasor"
Write-Host ''
Write-Host 'ŞİMDİ YAP:'
Write-Host '  1. Bu klasörü bir USB belleğe kopyala.'
Write-Host '  2. Şifreyi şifre yöneticine kaydet.'
Write-Host 'Klasörü kimseye gönderme: içinde şifre de yazıyor.'
