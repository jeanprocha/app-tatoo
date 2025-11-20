import { useEffect } from 'react';
import { BackHandler } from 'react-native';

export function useBackHandler(onBack: () => void | boolean) {
  useEffect(() => {
    const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
      const result = onBack();
      // Se retornar true, previne o comportamento padrão
      // Se retornar false ou undefined, permite o comportamento padrão
      return result === true;
    });

    return () => backHandler.remove();
  }, [onBack]);
}

