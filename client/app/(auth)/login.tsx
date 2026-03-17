import React, { useState } from 'react';
import { ScrollView, TouchableOpacity } from 'react-native';
import { Box } from '@/components/ui/box';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Heading } from '@/components/ui/heading';
import { Text } from '@/components/ui/text';
import { Button, ButtonText } from '@/components/ui/button';
import { Input, InputField, InputIcon, InputSlot } from '@/components/ui/input';
import { Divider } from '@/components/ui/divider';
import { Checkbox, CheckboxIndicator, CheckboxIcon } from '@/components/ui/checkbox';
import { Icon, CheckIcon } from '@/components/ui/icon';
import { 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  ArrowRight, 
  Radio,
  Apple
} from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Link, useRouter } from 'expo-router';
import { API_ENDPOINTS } from '@/constants/Config';
import { useShowToast } from '@/hooks/useShowToast';
import { loggerFetch } from '@/utils/api';
import { useAuthStore } from '@/store/authStore';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [keepSignedIn, setKeepSignedIn] = useState(true);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const showToast = useShowToast();
  const { setToken, setUser } = useAuthStore();

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const handleLogin = async () => {
    if (!email || !password) {
      showToast({ title: "Error", description: "Please fill in all fields", action: 'error' });
      return;
    }

    setLoading(true);

    try {
      const response = await loggerFetch(API_ENDPOINTS.LOGIN, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Invalid credentials");
      }

      // Success - Save to store
      await setToken(data.token);
      setUser(data.user);
      
      showToast({ title: "Welcome back!", action: 'success' });
      
      router.replace('/(screens)/now-playing');

    } catch (error) {
      const err = error as Error;
      showToast({ title: "Login Failed", description: err.message, action: 'error' });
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
            <Heading className="text-white text-3xl font-bold text-center">Welcome back</Heading>
            <Text className="text-typography-400 text-base">Sign in to continue listening</Text>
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
            <Text className="text-typography-500 text-xs uppercase tracking-wider">or continue with email</Text>
            <Divider className="flex-1 bg-[#2D2D35]" />
          </HStack>

          {/* Form Fields */}
          <VStack className="w-full" space="lg">
            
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
              <HStack className="justify-between items-center ml-1">
                <Text className="text-typography-300 text-sm font-semibold">Password</Text>
                <Link href="/(auth)/forgot" asChild>
                  <TouchableOpacity>
                    <Text className="text-red-500 text-sm font-bold">Forgot?</Text>
                  </TouchableOpacity>
                </Link>
              </HStack>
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
            </VStack>
          </VStack>

          {/* Keep Signed In */}
          <HStack className="w-full items-center" space="sm">
            <Checkbox 
              value="keep" 
              isChecked={keepSignedIn} 
              onChange={setKeepSignedIn}
              size="sm"
              aria-label="Keep me signed in"
            >
              <CheckboxIndicator className="bg-[#1C1C22] border-[#2D2D35] data-[checked=true]:bg-red-500 data-[checked=true]:border-red-500">
                <CheckboxIcon as={CheckIcon} />
              </CheckboxIndicator>
            </Checkbox>
            <Text className="text-typography-400 text-sm">Keep me signed in</Text>
          </HStack>

          {/* Sign In Button */}
          <Button 
            className="w-full h-16 bg-[#EF4444] rounded-2xl active:bg-red-600 shadow-xl shadow-red-500/30"
            onPress={handleLogin}
            isDisabled={loading}
          >
            <HStack space="md" className="items-center justify-center">
              <ButtonText className="text-white text-lg font-bold">
                {loading ? "Signing in..." : "Sign In"}
              </ButtonText>
              <ArrowRight size={22} color="white" />
            </HStack>
          </Button>

          {/* Footer */}
          <HStack className="items-center" space="xs">
            <Text className="text-typography-400">Don't have an account?</Text>
            <Link href="/(auth)/signup" asChild>
              <TouchableOpacity>
                <Text className="text-red-500 font-bold">Create one</Text>
              </TouchableOpacity>
            </Link>
          </HStack>

        </VStack>
      </ScrollView>
    </Box>
  );
}
