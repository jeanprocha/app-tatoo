# 📝 Notas Importantes para Desenvolvimento

## ⚠️ Build Nativo vs Expo Go

### Situação Atual
- ✅ **Expo Go**: Funciona perfeitamente para desenvolvimento
- ⚠️ **Build Nativo**: Pode ter problemas com dependências nativas

### Quando Precisar de Build Nativo

Você precisará fazer build nativo quando:
1. **Adicionar bibliotecas que não funcionam no Expo Go:**
   - Algumas bibliotecas específicas de hardware
   - Bibliotecas que modificam código nativo
   - Bibliotecas que não são suportadas pelo Expo Go

2. **Preparar para produção:**
   - Criar APK/IPA para distribuição
   - Publicar nas lojas (Play Store / App Store)

3. **Usar funcionalidades avançadas:**
   - Push notifications customizadas
   - Background tasks
   - Integrações específicas de plataforma

### Soluções Recomendadas

#### Para Desenvolvimento (Agora)
✅ **Usar Expo Go** - Mais rápido e sem problemas de build

#### Para Build Nativo (Futuro)
1. **EAS Build (Recomendado)**
   ```bash
   npm install -g eas-cli
   eas build:configure
   eas build --platform android
   ```
   - Gerencia builds na nuvem
   - Mais confiável
   - Melhor para CI/CD

2. **Prebuild Local**
   ```bash
   npx expo prebuild --clean
   ```
   - Gera pastas android/ e ios/
   - Permite customização nativa
   - Mais complexo de manter

### Dependências que Precisam de Atenção

#### ⚠️ Podem Causar Problemas em Build Nativo:
- `@react-navigation/native` e dependências
- `react-native-screens`
- `react-native-safe-area-context`
- Qualquer biblioteca com código nativo customizado

#### ✅ Funcionam Bem no Expo Go:
- Bibliotecas do Expo (expo-location, expo-image-picker, etc.)
- Bibliotecas JavaScript puras
- Bibliotecas que usam apenas APIs do Expo

### Checklist Antes de Adicionar Nova Dependência

Antes de instalar uma nova biblioteca:

1. ✅ Verificar se é uma biblioteca do Expo (preferir essas)
2. ✅ Verificar se funciona no Expo Go
3. ✅ Ler a documentação sobre requisitos nativos
4. ✅ Testar no Expo Go primeiro
5. ⚠️ Se precisar de código nativo, planejar build nativo

### Estratégia Recomendada

1. **Fase de Desenvolvimento (Agora)**
   - Usar Expo Go
   - Preferir bibliotecas do Expo
   - Navegação simples (sem React Navigation por enquanto)

2. **Fase de Testes Avançados**
   - Considerar EAS Build para testar funcionalidades nativas
   - Testar em dispositivos reais

3. **Fase de Produção**
   - Usar EAS Build para gerar APK/IPA
   - Configurar CI/CD se necessário

### Quando Reintroduzir React Navigation

Você pode reintroduzir React Navigation quando:
- ✅ Estiver usando EAS Build
- ✅ Ou quando fizer prebuild e resolver os problemas de configuração
- ✅ Ou quando o Expo SDK atualizar e resolver os conflitos

### Comandos Úteis

```bash
# Verificar dependências
npm list

# Limpar cache
npx expo start -c

# Prebuild (gerar pastas nativas)
npx expo prebuild --clean

# Verificar configuração do Expo
npx expo config

# Instalar EAS CLI
npm install -g eas-cli
```

### Recursos

- [Expo Documentation](https://docs.expo.dev/)
- [EAS Build Documentation](https://docs.expo.dev/build/introduction/)
- [React Navigation](https://reactnavigation.org/)
- [Expo Go Limitations](https://docs.expo.dev/get-started/expo-go/)

---

**Última atualização:** 2024  
**Status:** Desenvolvimento com Expo Go ✅

