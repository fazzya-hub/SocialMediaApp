import { useEffect, useRef } from 'react';
import { Accelerometer } from 'expo-sensors';

export function useAccelerometer(onShake) {
  const isTriggered = useRef(false);

  useEffect(() => {
    Accelerometer.setUpdateInterval(150);

    const subscription = Accelerometer.addListener((data) => {
      const totalForce = Math.abs(data.x) + Math.abs(data.y) + Math.abs(data.z);
      
      if (totalForce > 2.8 && !isTriggered.current) {
        isTriggered.current = true;
        onShake();
        
        setTimeout(() => {
          isTriggered.current = false;
        }, 2000);
      }
    });

    return () => subscription.remove();
  }, [onShake]);
}