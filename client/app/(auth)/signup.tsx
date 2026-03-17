import React, { useState } from 'react';
import { ScrollView, TouchableOpacity } from 'react-native';
import { Box } from '@/components/ui/box';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Heading } from '@/components/ui/heading';
import { Text } from '@/components/ui/text';
import { Button, ButtonText, ButtonIcon } from '@/components/ui/button';
import { Input, InputField, InputIcon, InputSlot } from '@/components/ui/input';
import { Divider } from '@/components/ui/divider';
import { Checkbox, CheckboxIndicator, CheckboxIcon, CheckboxLabel } from '@/components/ui/checkbox';
import { Icon, CheckIcon } from '@/components/ui/icon';
import { 
  User, 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  ArrowRight, 
  CheckCircle2, 
  Radio,
  Apple
} from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { Link, useRouter } from 'expo-router';
import { API_ENDPOINTS } from '@/constants/Config';
import { useShowToast } from '@/hooks/useShowToast';
import { loggerFetch } from '@/utils/api';

export default function SignupScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const showToast = useShowToast();

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const handleSignup = async () => {
    if (!name || !email || !password) {
      showToast({ title: "Error", description: "Please fill in all fields", action: 'error' });
      return;
    }

    if (!agreed) {
      showToast({ title: "Agreements", description: "Please agree to the terms and conditions", action: 'warning' });
      return;
    }

    setLoading(true);

    try {
      const response = await loggerFetch(API_ENDPOINTS.SIGNUP, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      // Success - Toast and move to OTP
      showToast({ title: "Account Created", description: "Please verify your email", action: 'success' });
      
      router.push({
        pathname: '/(auth)/otp',
        params: { email }
      });

    } catch (error) {
      const err = error as Error;
      showToast({ title: "Signup Failed", description: err.message, action: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box className="flex-1 bg-[#0B0B0F]">
      {/* Background Glow */}
      <Box className="absolute top-[-100px] left-0 right-0 h-[400px] opacity-20">
        <LinearGradient
          colors={['#EF4444', 'transparent']}
          style={{ flex: 1 }}
        />
      </Box>

      <ScrollView 
        keyboardShouldPersistTaps="handled" 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ flexGrow: 1, paddingBottom: 40 }}
      >
        <VStack className="px-6 pt-12 items-center" space="xl">
          
          {/* Logo Area */}
          <Box className="w-16 h-16 bg-[#EF4444] rounded-2xl items-center justify-center shadow-lg shadow-red-500/50">
            <Radio size={32} color="white" strokeWidth={2.5} />
          </Box>

          <VStack className="items-center" space="xs">
            <Heading className="text-white text-3xl font-bold">Create Account</Heading>
            <Text className="text-typography-400 text-base">Join millions of listeners today</Text>
          </VStack>

          {/* Social Logins */}
          <HStack className="w-full" space="md">
            <Button 
              className="flex-1 bg-[#1C1C22] h-14 border border-[#2D2D35] rounded-xl"
              variant="outline"
            >
              <HStack space="xs" className="items-center">
                <Text className="text-[#4285F4] font-bold text-lg">G</Text>
                <ButtonText className="text-white font-medium">Google</ButtonText>
              </HStack>
            </Button>
            <Button 
               className="flex-1 bg-[#1C1C22] h-14 border border-[#2D2D35] rounded-xl"
               variant="outline"
            >
              <HStack space="xs" className="items-center">
                <Apple size={20} color="white" fill="white" />
                <ButtonText className="text-white font-medium">Apple</ButtonText>
              </HStack>
            </Button>
          </HStack>

          {/* Separator */}
          <HStack className="w-full items-center" space="md">
            <Divider className="flex-1 bg-[#2D2D35]" />
            <Text className="text-typography-500 text-xs uppercase tracking-wider">or with email</Text>
            <Divider className="flex-1 bg-[#2D2D35]" />
          </HStack>

          {/* Form Fields */}
          <VStack className="w-full" space="lg">
            
            {/* Full Name */}
            <VStack space="xs">
              <Text className="text-typography-300 text-sm font-semibold ml-1">Full Name</Text>
              <Input className="bg-[#1C1C22] border-[#2D2D35] focus:border-red-500 h-14 rounded-xl">
                <InputSlot className="pl-4">
                  <User size={20} color="#6B7280" />
                </InputSlot>
                <InputField 
                  placeholder="Alex Johnson" 
                  value={name}
                  onChangeText={setName}
                  className="text-white placeholder:text-typography-600"
                />
              </Input>
            </VStack>

            {/* Email */}
            <VStack space="xs">
              <Text className="text-typography-300 text-sm font-semibold ml-1">Email</Text>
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

            {/* Password */}
            <VStack space="xs">
              <Text className="text-typography-300 text-sm font-semibold ml-1">Password</Text>
              <Input className="bg-[#1C1C22] border-[#2D2D35] focus:border-red-500 h-14 rounded-xl">
                <InputSlot className="pl-4">
                  <Lock size={20} color="#6B7280" />
                </InputSlot>
                <InputField 
                  placeholder="••••••••••••" 
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                  className="text-white placeholder:text-typography-600"
                />
                <InputSlot className="pr-4" onPress={togglePasswordVisibility}>
                  <Icon as={showPassword ? EyeOff : Eye} className="text-typography-500" />
                </InputSlot>
              </Input>
              
              {/* Strength Indicator */}
              <HStack className="w-full mt-2" space="xs">
                 <Box className="h-1.5 flex-1 bg-[#10B981] rounded-full" />
                 <Box className="h-1.5 flex-1 bg-[#10B981] rounded-full" />
                 <Box className="h-1.5 flex-1 bg-[#10B981] rounded-full" />
              </HStack>

              {/* Requirements Checklist */}
              <VStack className="mt-2" space="xs">
                <HStack space="xs" className="items-center">
                  <CheckCircle2 size={14} color="#10B981" />
                  <Text className="text-[#10B981] text-xs">At least 8 characters</Text>
                </HStack>
                <HStack space="xs" className="items-center">
                  <CheckCircle2 size={14} color="#10B981" />
                  <Text className="text-[#10B981] text-xs">One uppercase letter</Text>
                </HStack>
                <HStack space="xs" className="items-center">
                  <CheckCircle2 size={14} color="#10B981" />
                  <Text className="text-[#10B981] text-xs">One number</Text>
                </HStack>
              </VStack>
            </VStack>
          </VStack>

          {/* Terms and Conditions */}
          <HStack className="w-full items-start" space="sm">
            <Checkbox 
              value="terms" 
              isChecked={agreed} 
              onChange={setAgreed}
              size="sm"
              className="mt-1"
              aria-label="Accept terms"
            >
              <CheckboxIndicator className="bg-[#1C1C22] border-[#2D2D35] data-[checked=true]:bg-red-500 data-[checked=true]:border-red-500">
                <CheckboxIcon as={CheckIcon} />
              </CheckboxIndicator>
            </Checkbox>
            <Text className="text-typography-400 text-sm flex-1">
              I agree to the <Text className="text-red-500 font-semibold underline">Terms of Service</Text> and <Text className="text-red-500 font-semibold underline">Privacy Policy</Text>
            </Text>
          </HStack>

          {/* Create Account Button */}
          <Button 
            className="w-full h-16 bg-[#EF4444] rounded-2xl active:bg-red-600 shadow-xl shadow-red-500/30"
            onPress={handleSignup}
            isDisabled={loading}
          >
            <HStack space="md" className="items-center justify-center">
              <ButtonText className="text-white text-lg font-bold">
                {loading ? "Creating..." : "Create Account"}
              </ButtonText>
              <ArrowRight size={22} color="white" />
            </HStack>
          </Button>

          {/* Footer */}
          <HStack className="items-center" space="xs">
            <Text className="text-typography-400">Already have an account?</Text>
            <Link href="/(auth)/login" asChild>
              <TouchableOpacity>
                <Text className="text-red-500 font-bold">Log In</Text>
              </TouchableOpacity>
            </Link>
          </HStack>

        </VStack>
      </ScrollView>
    </Box>
  );
}
