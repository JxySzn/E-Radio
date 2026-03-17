import React, { useState } from 'react';
import { ScrollView, TouchableOpacity } from 'react-native';
import { Box } from '@/components/ui/box';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Heading } from '@/components/ui/heading';
import { Text } from '@/components/ui/text';
import { Button, ButtonText } from '@/components/ui/button';
import { Input, InputField, InputSlot } from '@/components/ui/input';
import { ArrowLeft, ArrowRight, Mail, Lock, Eye, EyeOff } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { API_ENDPOINTS } from '@/constants/Config';
import { useShowToast } from '@/hooks/useShowToast';
import { loggerFetch } from '@/utils/api';

export default function ForgotPasswordScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const showToast = useShowToast();

  const handleBack = () => {
    router.back();
  };

  const handleSendCode = async () => {
    if (!email) {
      showToast({ title: "Error", description: "Please enter your email", action: 'error' });
      return;
    }

    setLoading(true);

    try {
      const response = await loggerFetch(API_ENDPOINTS.FORGOT_PASSWORD, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to send code");
      }

      showToast({ title: "Code Sent", description: "Check your email for the reset code", action: 'success' });

      // Success - Navigate to OTP page
      router.push({
        pathname: '/(auth)/otp',
        params: { email, purpose: 'reset' }
      });

    } catch (error) {
      const err = error as Error;
      showToast({ title: "Error", description: err.message, action: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box className="flex-1 bg-[#0B0B0F]">
      {/* Background Glow */}
      <Box className="absolute top-[-100px] left-0 right-0 h-[400px] opacity-10">
        <LinearGradient
          colors={['#EF4444', 'transparent']}
          style={{ flex: 1 }}
        />
      </Box>

      {/* Header */}
      <Box className="pt-12 px-6">
        <TouchableOpacity onPress={handleBack} className="flex-row items-center">
            <ArrowLeft size={20} color="white" />
            <Text className="text-white font-medium ml-2">Back to Sign In</Text>
        </TouchableOpacity>
      </Box>

      <ScrollView 
        keyboardShouldPersistTaps="handled" 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ flexGrow: 1 }}
      >
        <VStack className="px-8 pt-12 pb-12 items-center" space="4xl">
          
          {/* Icon Area */}
          <Box className="w-24 h-24 items-center justify-center">
            <Box className="absolute w-full h-full rounded-full bg-red-500/10" />
            <Box className="w-16 h-16 bg-[#EF4444]/10 rounded-2xl items-center justify-center border border-red-500/20">
              <Mail size={32} color="#EF4444" />
            </Box>
          </Box>

          <VStack className="items-center" space="md">
            <Heading className="text-white text-3xl font-bold text-center">Forgot Password?</Heading>
            <Text className="text-typography-400 text-base text-center leading-6">
              No worries — enter your email and we'll send you a reset code
            </Text>
          </VStack>

          {/* Form */}
          <VStack className="w-full" space="lg">
            <VStack space="xs">
              <Text className="text-typography-300 text-sm font-semibold ml-1">Email Address</Text>
              <Input className="bg-[#1C1C22] border-[#2D2D35] focus:border-red-500 h-14 rounded-xl">
                <InputSlot className="pl-4">
                  <Mail size={20} color="#6B7280" />
                </InputSlot>
                <InputField 
                  placeholder="alex@example.com" 
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  className="text-white placeholder:text-typography-600"
                />
              </Input>
            </VStack>

            {/* Info Box */}
            <Box className="bg-[#10B981]/5 border border-[#10B981]/10 p-4 rounded-2xl">
              <HStack space="md" className="items-start">
                <Box className="mt-1 w-2 h-2 rounded-full bg-[#10B981]" />
                <Text className="text-[#10B981] text-[14px] leading-5 flex-1">
                    Check your inbox and spam folder. The code expires in <Text className="font-bold">10 minutes</Text>.
                </Text>
              </HStack>
            </Box>
          </VStack>

          {/* Action Button */}
          <VStack className="w-full mt-4" space="2xl">
              <Button 
                className="w-full h-16 bg-[#EF4444] rounded-2xl active:bg-red-600 shadow-xl shadow-red-500/30"
                onPress={handleSendCode}
                isDisabled={loading}
              >
                <HStack space="md" className="items-center justify-center">
                  <ButtonText className="text-white text-lg font-bold">
                    {loading ? "Sending..." : "Send Reset Code"}
                  </ButtonText>
                  <ArrowRight size={22} color="white" />
                </HStack>
              </Button>

              {/* Step Footer */}
              <VStack className="items-center" space="sm">
                <HStack space="xs">
                  <Box className="h-1.5 w-6 bg-red-500 rounded-full" />
                  <Box className="h-1.5 w-1.5 bg-[#2D2D35] rounded-full" />
                  <Box className="h-1.5 w-1.5 bg-[#2D2D35] rounded-full" />
                </HStack>
                <Text className="text-typography-500 text-xs font-medium uppercase tracking-widest">Step 1 of 3</Text>
              </VStack>
          </VStack>

        </VStack>
      </ScrollView>
    </Box>
  );
}
