import { ScrollView, TouchableOpacity } from 'react-native';
import { Box } from '@/components/ui/box';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Heading } from '@/components/ui/heading';
import { Text } from '@/components/ui/text';
import { Button, ButtonText } from '@/components/ui/button';
import { ArrowRight, Radio } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Link, useRouter } from 'expo-router';

export default function OnboardingOne() {
  const router = useRouter();

  const handleNext = () => {
    router.push('/(auth)/onboarding_2');
  };

  const handleSkip = () => {
    router.push('/(auth)/login');
  };

  return (
    <Box className="flex-1 bg-[#0B0B0F]">
      {/* Skip Button */}
      <Box className="absolute top-12 right-6 z-10">
        <TouchableOpacity onPress={handleSkip}>
          <Text className="text-typography-400 font-medium">Skip</Text>
        </TouchableOpacity>
      </Box>

      <ScrollView 
        contentContainerStyle={{ flexGrow: 1 }} 
        showsVerticalScrollIndicator={false}
      >
        <VStack className="flex-1 px-8 pt-24 pb-12 items-center justify-between" space="4xl">
          
          {/* Visual Area */}
          <Box className="items-center justify-center w-full">
            <Box className="w-56 h-56 items-center justify-center">
              {/* Outer Glows */}
              <Box className="absolute w-full h-full rounded-full border border-red-500/10" />
              <Box className="absolute w-40 h-40 rounded-full border border-red-500/20" />
              <Box className="absolute w-24 h-24 rounded-full bg-red-500/20 blur-xl" />
              
              <Box className="w-20 h-20 bg-[#EF4444] rounded-full items-center justify-center shadow-2xl shadow-red-500/50">
                <Radio size={40} color="white" />
              </Box>
            </Box>
            
            {/* Pulsing Visual Effect (Static for now) */}
            <HStack space="sm" className="mt-8 items-center">
              <Box className="h-6 w-1 bg-red-400 rounded-full opacity-40" />
              <Box className="h-10 w-1 bg-red-500 rounded-full" />
              <Box className="h-6 w-1 bg-red-400 rounded-full opacity-40" />
              <Box className="h-2 w-1 bg-gray-600 rounded-full mx-1" />
              <Box className="h-6 w-1 bg-red-400 rounded-full opacity-40" />
              <Box className="h-10 w-1 bg-red-500 rounded-full" />
              <Box className="h-6 w-1 bg-red-400 rounded-full opacity-40" />
              <Box className="h-2 w-1 bg-gray-600 rounded-full mx-1" />
              <Box className="h-6 w-1 bg-red-400 rounded-full opacity-40" />
              <Box className="h-10 w-1 bg-red-500 rounded-full" />
              <Box className="h-6 w-1 bg-red-400 rounded-full opacity-40" />
            </HStack>
          </Box>

          {/* Content Area */}
          <VStack className="items-center" space="md">
            <Heading className="text-white text-4xl font-bold text-center leading-tight">
              Your World,{"\n"}Your Radio
            </Heading>
            <Text className="text-typography-400 text-lg text-center leading-6 px-4">
              Thousands of live radio stations from around the world, all in one place — free forever.
            </Text>
          </VStack>

          {/* Bottom Area */}
          <VStack className="w-full items-center" space="xl">
            {/* Pagination Dots */}
            <HStack space="xs" className="mb-4">
              <Box className="h-2 w-6 bg-red-500 rounded-full" />
              <Box className="h-2 w-2 bg-[#2D2D35] rounded-full" />
              <Box className="h-2 w-2 bg-[#2D2D35] rounded-full" />
            </HStack>

            <Button 
              className="w-full h-16 bg-[#EF4444] rounded-2xl active:bg-red-600 shadow-xl shadow-red-500/30"
              onPress={handleNext}
            >
              <HStack space="md" className="items-center justify-center">
                <ButtonText className="text-white text-lg font-bold">Get Started</ButtonText>
                <ArrowRight size={22} color="white" />
              </HStack>
            </Button>

            <HStack className="items-center" space="xs">
              <Text className="text-typography-400">Already have an account?</Text>
              <Link href="/(auth)/login" asChild>
                <TouchableOpacity>
                  <Text className="text-red-500 font-bold">Sign In</Text>
                </TouchableOpacity>
              </Link>
            </HStack>
          </VStack>

        </VStack>
      </ScrollView>
    </Box>
  );
}
