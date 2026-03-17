import React, { useState } from 'react';
import { ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { Box } from '@/components/ui/box';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Heading } from '@/components/ui/heading';
import { Text } from '@/components/ui/text';
import { Button, ButtonText } from '@/components/ui/button';
import { ArrowLeft, ArrowRight, Mailbox } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { API_ENDPOINTS } from '@/constants/Config';
import { useShowToast } from '@/hooks/useShowToast';
import { loggerFetch } from '@/utils/api';
import { useAuthStore } from '@/store/authStore';

export default function OTPVerificationScreen() {
  const router = useRouter();
  const { email, purpose } = useLocalSearchParams<{ email: string, purpose: string }>();
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const showToast = useShowToast();
  const { setToken, setUser } = useAuthStore();

  const handleBack = () => {
    router.back();
  };

  const handleVerify = async () => {
    const code = otp.join('');
    if (code.length < 6) {
      showToast({ title: "Error", description: "Please enter the complete 6-digit code", action: 'error' });
      return;
    }

    setLoading(true);

    try {
      const response = await loggerFetch(API_ENDPOINTS.VERIFY_OTP, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, code }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Verification failed");
      }

      showToast({ title: "Verified", description: "Email verified successfully!", action: 'success' });

      if (purpose === 'reset') {
        router.push({
          pathname: '/(auth)/reset',
          params: { email, code }
        });
      } else {
        // Automatically log in for normal signup verification
        await setToken(data.token);
        setUser(data.user);
        router.replace('/(screens)/now-playing');
      }

    } catch (error) {
      const err = error as Error;
      showToast({ title: "Verification Failed", description: err.message, action: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const handleOtpChange = (value: string, index: number) => {
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    // Focus next input automatically (omitted for brevity in this mock)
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
            <Text className="text-white font-medium ml-2">Change Email</Text>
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
              {/* Mailbox-style icon mockup */}
              <Box className="w-10 h-10 border-2 border-red-500/50 rounded-lg items-center justify-center">
                <Box className="w-6 h-1 bg-red-500/80 mb-1" />
                <Box className="w-4 h-1 bg-red-500/50" />
              </Box>
            </Box>
          </Box>

          <VStack className="items-center" space="md">
            <Heading className="text-white text-3xl font-bold text-center">Check Your Email</Heading>
            <Text className="text-typography-400 text-base text-center leading-6">
              We sent a 6-digit code to{"\n"}
              <Text className="text-white font-bold">{email || 'your email'}</Text>
            </Text>
          </VStack>

          {/* OTP Input Fields */}
          <VStack space="lg" className="w-full items-center">
            <HStack space="sm" className="w-full justify-between">
              {otp.map((digit, index) => (
                <Box key={index} className="flex-1 max-w-[50px] aspect-square bg-[#1C1C22] border border-[#2D2D35] rounded-2xl items-center justify-center relative">
                  <TextInput
                    value={digit}
                    onChangeText={(val) => handleOtpChange(val.slice(-1), index)}
                    keyboardType="number-pad"
                    maxLength={1}
                    className="text-white text-2xl font-bold w-full text-center"
                    selectionColor="#EF4444"
                  />
                  {/* Underline indicator for filled vs empty */}
                  <Box 
                    className={`absolute bottom-[-8px] left-0 right-0 h-1 rounded-full ${digit ? 'bg-[#EF4444]' : 'bg-transparent'}`} 
                  />
                </Box>
              ))}
            </HStack>

            {/* Resend Logic */}
            <TouchableOpacity className="mt-4">
              <Text className="text-typography-400 font-medium">
                Didn't receive code? <Text className="text-red-500 font-bold">Resend in 47s</Text>
              </Text>
            </TouchableOpacity>
          </VStack>

          {/* Action Button */}
          <VStack className="w-full mt-4" space="2xl">
              <Button 
                className="w-full h-16 bg-[#EF4444] rounded-2xl active:bg-red-600 shadow-xl shadow-red-500/30"
                onPress={handleVerify}
                isDisabled={loading}
              >
                <HStack space="md" className="items-center justify-center">
                  <ButtonText className="text-white text-lg font-bold">
                    {loading ? "Verifying..." : "Verify Code"}
                  </ButtonText>
                  <ArrowRight size={22} color="white" />
                </HStack>
              </Button>

              {/* Troubleshooting Card */}
              <Box className="bg-[#1C1C22] p-6 rounded-3xl border border-[#2D2D35]">
                <Text className="text-typography-500 text-sm text-center font-medium leading-5">
                   Didn't receive the email? Check your <Text className="text-white">spam folder</Text> or try a different email address.
                </Text>
              </Box>

              {/* Step Footer */}
              <VStack className="items-center mt-4" space="sm">
                <HStack space="xs">
                  <Box className="h-1.5 w-1.5 bg-[#2D2D35] rounded-full" />
                  <Box className="h-1.5 w-6 bg-red-500 rounded-full" />
                  <Box className="h-1.5 w-1.5 bg-[#2D2D35] rounded-full" />
                </HStack>
                <Text className="text-typography-500 text-xs font-medium uppercase tracking-widest">Step 2 of 3</Text>
              </VStack>
          </VStack>

        </VStack>
      </ScrollView>
    </Box>
  );
}
