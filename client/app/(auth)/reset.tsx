import React, { useState } from 'react';
import { ScrollView, TouchableOpacity } from 'react-native';
import { Box } from '@/components/ui/box';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Heading } from '@/components/ui/heading';
import { Text } from '@/components/ui/text';
import { Button, ButtonText } from '@/components/ui/button';
import { Input, InputField, InputSlot } from '@/components/ui/input';
import { ArrowLeft, Lock, Eye, EyeOff } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Icon } from '@/components/ui/icon';
import { API_ENDPOINTS } from '@/constants/Config';
import { useShowToast } from '@/hooks/useShowToast';
import { loggerFetch } from '@/utils/api';

export default function ResetPasswordScreen() {
  const router = useRouter();
  const { email, code } = useLocalSearchParams<{ email: string, code: string }>();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const showToast = useShowToast();

  const handleBack = () => {
    router.back();
  };

  const handleReset = async () => {
    if (password !== confirmPassword) {
      showToast({ title: "Error", description: "Passwords do not match", action: 'error' });
      return;
    }

    if (password.length < 8) {
      showToast({ title: "Error", description: "Password must be at least 8 characters", action: 'error' });
      return;
    }

    setLoading(true);

    try {
      const response = await loggerFetch(API_ENDPOINTS.RESET_PASSWORD, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, code, newPassword: password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to reset password");
      }

      showToast({ title: "Success", description: "Password reset successfully!", action: 'success' });
      router.replace('/(auth)/login');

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
            <Text className="text-white font-medium ml-2">Back</Text>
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
              <Lock size={32} color="#EF4444" />
            </Box>
          </Box>

          <VStack className="items-center" space="md">
            <Heading className="text-white text-3xl font-bold text-center">Set New Password</Heading>
            <Text className="text-typography-400 text-base text-center leading-6">
              Choose a strong password you haven't used before
            </Text>
          </VStack>

          {/* Form */}
          <VStack className="w-full" space="lg">
            {/* New Password */}
            <VStack space="xs">
              <Text className="text-typography-300 text-sm font-semibold ml-1">New Password</Text>
              <Input className="bg-[#1C1C22] border-[#2D2D35] focus:border-red-500 h-14 rounded-xl">
                <InputSlot className="pl-4">
                  <Lock size={20} color="#6B7280" />
                </InputSlot>
                <InputField 
                  placeholder="Enter new password" 
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                  className="text-white placeholder:text-typography-600"
                />
                <InputSlot className="pr-4" onPress={() => setShowPassword(!showPassword)}>
                  <Icon as={showPassword ? EyeOff : Eye} className="text-typography-500" />
                </InputSlot>
              </Input>
            </VStack>

            {/* Confirm Password */}
            <VStack space="xs">
              <Text className="text-typography-300 text-sm font-semibold ml-1">Confirm Password</Text>
              <Input className="bg-[#1C1C22] border-[#2D2D35] focus:border-red-500 h-14 rounded-xl">
                <InputSlot className="pl-4">
                  <Lock size={20} color="#6B7280" />
                </InputSlot>
                <InputField 
                  placeholder="Re-enter new password" 
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  secureTextEntry={!showConfirmPassword}
                  className="text-white placeholder:text-typography-600"
                />
                <InputSlot className="pr-4" onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
                  <Icon as={showConfirmPassword ? EyeOff : Eye} className="text-typography-500" />
                </InputSlot>
              </Input>
            </VStack>
          </VStack>

          {/* Action Button */}
          <VStack className="w-full mt-4" space="2xl">
              <Button 
                className="w-full h-16 bg-[#EF4444] rounded-2xl active:bg-red-600 shadow-xl shadow-red-500/30"
                onPress={handleReset}
                isDisabled={loading || !password || password !== confirmPassword}
              >
                <ButtonText className="text-white text-lg font-bold">
                  {loading ? "Resetting..." : "Reset Password"}
                </ButtonText>
              </Button>

              {/* Step Footer */}
              <VStack className="items-center mt-4" space="sm">
                <HStack space="xs">
                  <Box className="h-1.5 w-1.5 bg-[#2D2D35] rounded-full" />
                  <Box className="h-1.5 w-1.5 bg-[#2D2D35] rounded-full" />
                  <Box className="h-1.5 w-6 bg-red-500 rounded-full" />
                </HStack>
                <Text className="text-typography-500 text-xs font-medium uppercase tracking-widest">Step 3 of 3</Text>
              </VStack>
          </VStack>

        </VStack>
      </ScrollView>
    </Box>
  );
}
