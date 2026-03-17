import React from 'react';
import { useToast, Toast, ToastTitle, ToastDescription } from '@/components/ui/toast';
import { VStack } from '@/components/ui/vstack';

export const useShowToast = () => {
  const toast = useToast();

  const showToast = ({ 
    title, 
    description, 
    action = 'success', 
    variant = 'solid', 
    duration = 3000 
  }: { 
    title: string, 
    description?: string, 
    action?: 'error' | 'warning' | 'success' | 'info' | 'muted', 
    variant?: 'solid' | 'outline',
    duration?: number
  }) => {
    toast.show({
      placement: 'top',
      duration,
      render: ({ id }) => {
        const uniqueId = 'toast-' + id;
        return (
          <Toast nativeID={uniqueId} action={action} variant={variant} className="mt-10 mx-6 rounded-2xl shadow-2xl">
            <VStack space="xs">
              <ToastTitle className="text-white font-bold">{title}</ToastTitle>
              {description && (
                <ToastDescription className="text-white/80 text-sm">
                  {description}
                </ToastDescription>
              )}
            </VStack>
          </Toast>
        );
      },
    });
  };

  return showToast;
};
