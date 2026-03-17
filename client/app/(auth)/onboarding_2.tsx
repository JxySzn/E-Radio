import { ScrollView, TouchableOpacity } from 'react-native';
import { Box } from '@/components/ui/box';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Heading } from '@/components/ui/heading';
import { Text } from '@/components/ui/text';
import { Button, ButtonText } from '@/components/ui/button';
import { Globe, ArrowRight, ArrowLeft, Radio, Mic, Music, Headphones, LucideIcon } from 'lucide-react-native';
import { useRouter } from 'expo-router';

const FeatureCard = ({ icon: IconComponent, title, desc, color }: { icon: LucideIcon, title: string, desc: string, color: string }) => (
  <Box className="flex-1 bg-[#1C1C22] p-6 rounded-3xl border border-[#2D2D35] min-h-[160px]">
    <Box className={`w-10 h-10 rounded-xl items-center justify-center mb-4`} style={{ backgroundColor: `${color}15` }}>
      <IconComponent size={20} color={color} />
    </Box>
    <VStack space="xs">
      <Text className="text-white font-bold text-lg">{title}</Text>
      <Text className="text-typography-500 text-sm leading-5">{desc}</Text>
    </VStack>
  </Box>
);

export default function OnboardingTwo() {
  const router = useRouter();

  const handleNext = () => {
    router.push('/(auth)/onboarding_3');
  };

  const handleBack = () => {
    router.back();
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
        <VStack className="flex-1 px-8 pt-24 pb-12 items-center" space="4xl">
          
          {/* Visual Area */}
          <Box className="items-center justify-center w-full">
            <Box className="w-48 h-48 items-center justify-center">
              {/* Outer Glows */}
              <Box className="absolute w-full h-full rounded-full border border-blue-500/10" />
              <Box className="absolute w-32 h-32 rounded-full border border-blue-500/20" />
              <Box className="absolute w-24 h-24 rounded-full bg-blue-500/10 blur-xl" />
              
              <Box className="w-20 h-20 bg-[#1e293b] rounded-full items-center justify-center border border-[#1e293b] shadow-2xl shadow-blue-500/20">
                <Globe size={40} color="#60A5FA" />
              </Box>

              {/* Orbiting Dots */}
              <Box className="absolute top-[10%] left-[20%] w-2 h-2 rounded-full bg-red-400" />
              <Box className="absolute bottom-[10%] right-[20%] w-2 h-2 rounded-full bg-purple-400" />
              <Box className="absolute top-[50%] right-[-5%] w-2 h-2 rounded-full bg-yellow-400" />
              <Box className="absolute top-[50%] left-[-5%] w-2 h-2 rounded-full bg-blue-400" />
            </Box>
          </Box>

          {/* Content Area */}
          <VStack className="items-center" space="md">
            <Heading className="text-white text-4xl font-bold text-center leading-tight">
              Discover What's{"\n"}Out There
            </Heading>
            <Text className="text-typography-400 text-lg text-center leading-6 px-4">
              Explore stations by genre, location, or mood. There's always something new to find.
            </Text>
          </VStack>

          {/* Feature Grid */}
          <VStack space="md" className="w-full">
            <HStack space="md" className="w-full">
              <FeatureCard 
                icon={Radio} 
                title="50,000+ Stations" 
                desc="Every genre covered, from Jazz to Metal."
                color="#EF4444"
              />
              <FeatureCard 
                icon={Music} 
                title="HD Audio" 
                desc="Crystal-clear streaming up to 320kbps."
                color="#10B981"
              />
            </HStack>
            <HStack space="md" className="w-full">
              <FeatureCard 
                icon={Mic} 
                title="Live Shows" 
                desc="Catch live broadcasts as they happen."
                color="#F59E0B"
              />
              <FeatureCard 
                icon={Headphones} 
                title="Sleep Timer" 
                desc="Drift off with auto-off scheduling."
                color="#8B5CF6"
              />
            </HStack>
          </VStack>

          {/* Bottom Area */}
          <VStack className="w-full items-center mt-auto" space="xl">
            {/* Pagination Dots */}
            <HStack space="xs" className="mb-4">
              <Box className="h-2 w-2 bg-[#2D2D35] rounded-full" />
              <Box className="h-2 w-6 bg-red-500 rounded-full" />
              <Box className="h-2 w-2 bg-[#2D2D35] rounded-full" />
            </HStack>

            <HStack space="md" className="w-full items-center">
              <TouchableOpacity 
                className="w-16 h-16 bg-[#1C1C22] border border-[#2D2D35] rounded-2xl items-center justify-center active:bg-gray-800"
                onPress={handleBack}
              >
                <ArrowLeft size={24} color="white" />
              </TouchableOpacity>
              <Button 
                className="flex-1 h-16 bg-[#EF4444] rounded-2xl active:bg-red-600 shadow-xl shadow-red-500/30"
                onPress={handleNext}
              >
                <HStack space="md" className="items-center justify-center">
                  <ButtonText className="text-white text-lg font-bold">Continue</ButtonText>
                  <ArrowRight size={22} color="white" />
                </HStack>
              </Button>
            </HStack>
          </VStack>

        </VStack>
      </ScrollView>
    </Box>
  );
}
