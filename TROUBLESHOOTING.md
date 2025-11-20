# 🔧 Troubleshooting - Erro Android Build

## Erro: `java.lang.String cannot be cast to java.lang.Boolean`

Este erro geralmente ocorre quando há problemas com o build nativo do Android.

## Soluções (tente nesta ordem):

### 1. Limpar cache do Expo
```bash
npx expo start -c
```

### 2. Limpar node_modules e reinstalar
```bash
# Windows PowerShell
Remove-Item -Recurse -Force node_modules
npm install
```

### 3. Se estiver usando Expo Go (recomendado para desenvolvimento)
```bash
# Não precisa fazer build nativo, apenas:
npx expo start
# Depois escaneie o QR code com o app Expo Go
```

### 4. Se precisar fazer build nativo (Development Build)
```bash
# Limpar cache do Expo
npx expo start -c

# Se houver pasta android/, remova:
# Remove-Item -Recurse -Force android
# Remove-Item -Recurse -Force ios

# Fazer prebuild novamente
npx expo prebuild --clean
```

### 5. Limpar cache do Gradle (se tiver pasta android/)
```bash
cd android
./gradlew clean
cd ..
```

### 6. Verificar versão do Node.js
```bash
node --version
# Deve ser >= 18.0.0
```

## Recomendação para desenvolvimento inicial:

**Use Expo Go** - Não precisa fazer build nativo:
1. Instale o app "Expo Go" no seu celular Android/iOS
2. Execute: `npm start`
3. Escaneie o QR code com o Expo Go

Isso evita problemas de build nativo durante o desenvolvimento.

